import { createHash } from "node:crypto";
import { Prisma } from "@prisma/client";
import { ApiError } from "../../lib/errors";
import { prisma } from "../../lib/prisma";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 10;

/** Emails are hashed: this table must not become a list of who was targeted. */
const idFor = (email: string) => createHash("sha256").update(`login:${email}`).digest("hex");

/**
 * Counts an attempt BEFORE the password is checked, so a burst of parallel
 * guesses cannot slip past. Applies to unknown emails too, otherwise being
 * locked would reveal that an account exists.
 */
export async function countLoginAttempt(email: string): Promise<void> {
  const id = idFor(email);
  const now = new Date();
  await prisma.loginThrottle.deleteMany({ where: { expiresAt: { lt: now } } });

  const bump = () =>
    prisma.loginThrottle.upsert({
      where: { id },
      create: { id, count: 1, expiresAt: new Date(now.getTime() + WINDOW_MS) },
      update: { count: { increment: 1 } },
    });

  let row;
  for (let attempt = 0; ; attempt += 1) {
    try {
      row = await bump();
      break;
    } catch (error) {
      // Two first attempts at once, or a write conflict: try again, then give up
      // closed rather than allowing an uncounted guess.
      const retry =
        error instanceof Prisma.PrismaClientKnownRequestError &&
        (error.code === "P2002" || error.code === "P2034");
      if (!retry || attempt >= 5) throw error;
    }
  }

  if (row.count > MAX_ATTEMPTS) {
    throw ApiError.tooMany("Too many attempts for this account. Please wait 15 minutes and try again.");
  }
}

export async function clearLoginAttempts(email: string): Promise<void> {
  await prisma.loginThrottle.deleteMany({ where: { id: idFor(email) } });
}
