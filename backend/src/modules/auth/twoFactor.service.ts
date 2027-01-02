import { randomBytes } from "node:crypto";
import QRCode from "qrcode";
import type { User } from "@prisma/client";
import { temporaryJwtSecret } from "../../config/env";
import { audit, type AuditMeta } from "../../lib/audit";
import { ApiError } from "../../lib/errors";
import { verifyPassword } from "../../lib/password";
import { prisma } from "../../lib/prisma";
import { base32, hashRecovery, matchTotp, newRecoveryCodes, open, seal } from "../../lib/totp";
import { clearLoginAttempts, countLoginAttempt } from "./loginThrottle";

export const twoFactorOn = (user: Pick<User, "totpSecret" | "totpEnabledAt">): boolean =>
  Boolean(user.totpSecret && user.totpEnabledAt);

/** Accepts an app code or a recovery code. Each one works exactly once. */
export async function consumeSecondFactor(user: User, code: string): Promise<boolean> {
  if (!user.totpSecret) return false;
  const clean = code.trim().replace(/\s/g, "");

  const step = matchTotp(open(user.totpSecret), clean);
  if (step !== null) {
    const used = await prisma.user.updateMany({
      where: {
        id: user.id,
        OR: [{ totpLastStep: null }, { totpLastStep: { isSet: false } }, { totpLastStep: { lt: step } }],
      },
      data: { totpLastStep: step },
    });
    return used.count === 1;
  }

  const hash = hashRecovery(clean);
  if (!user.recoveryCodes.includes(hash)) return false;
  const used = await prisma.user.updateMany({
    where: { id: user.id, recoveryCodes: { has: hash } },
    data: { recoveryCodes: { set: user.recoveryCodes.filter((item) => item !== hash) } },
  });
  return used.count === 1;
}

async function staffUser(userId: string): Promise<User> {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user || !user.isActive) throw ApiError.unauthorized();
  if (user.role === "CUSTOMER") throw ApiError.forbidden();
  return user;
}

async function confirmPassword(user: User, password: string): Promise<void> {
  await countLoginAttempt(user.email);
  if (!(await verifyPassword(password, user.passwordHash))) {
    throw ApiError.badRequest("PASSWORD_INCORRECT", "That password is not correct.");
  }
}

export async function twoFactorStatus(userId: string) {
  const user = await staffUser(userId);
  return { enabled: twoFactorOn(user), recoveryCodesLeft: user.recoveryCodes.length };
}

export async function startTwoFactor(userId: string, password: string) {
  // The secret is encrypted with JWT_SECRET; a temporary key would lock the
  // owner out at the next restart.
  if (temporaryJwtSecret) {
    throw new ApiError(503, "SERVER_KEY_MISSING", "2-step verification needs JWT_SECRET to be set on the server first.");
  }

  const user = await staffUser(userId);
  if (twoFactorOn(user)) throw ApiError.conflict("ALREADY_ON", "2-step verification is already on.");
  await confirmPassword(user, password);
  await clearLoginAttempts(user.email);

  const secret = randomBytes(20);
  await prisma.user.update({
    where: { id: user.id },
    data: { totpSecret: seal(secret), totpEnabledAt: null, totpLastStep: null },
  });

  const key = base32(secret);
  const label = encodeURIComponent(`RaceX:${user.email}`);
  const uri = `otpauth://totp/${label}?secret=${key}&issuer=RaceX`;
  return { key, qr: await QRCode.toDataURL(uri, { margin: 1, width: 220 }) };
}

export async function finishTwoFactor(userId: string, code: string, meta: AuditMeta) {
  const user = await staffUser(userId);
  if (twoFactorOn(user) || !user.totpSecret) {
    throw ApiError.conflict("NOT_STARTED", "Start the 2-step setup again.");
  }
  await countLoginAttempt(user.email);
  const step = matchTotp(open(user.totpSecret), code.trim());
  if (step === null) {
    throw ApiError.badRequest("CODE_INCORRECT", "That code is not correct. Check your phone's time and try again.");
  }

  const codes = newRecoveryCodes();
  const updated = await prisma.user.update({
    where: { id: user.id },
    data: {
      totpEnabledAt: new Date(),
      totpLastStep: step,
      recoveryCodes: { set: codes.map(hashRecovery) },
      // Anyone already signed in elsewhere must now pass the second step.
      tokenVersion: { increment: 1 },
    },
  });
  await clearLoginAttempts(user.email);
  await audit("auth.2fa.enabled", meta, { userId: user.id });
  return { user: updated, recoveryCodes: codes };
}

export async function stopTwoFactor(
  userId: string,
  input: { password: string; code: string },
  meta: AuditMeta,
): Promise<User> {
  const user = await staffUser(userId);
  if (!twoFactorOn(user)) throw ApiError.conflict("ALREADY_OFF", "2-step verification is already off.");
  await confirmPassword(user, input.password);
  if (!(await consumeSecondFactor(user, input.code))) {
    await audit("auth.2fa.disable_failed", meta, { userId: user.id });
    throw ApiError.badRequest("CODE_INCORRECT", "That code is not correct.");
  }
  await clearLoginAttempts(user.email);
  const updated = await prisma.user.update({
    where: { id: user.id },
    data: {
      totpSecret: null,
      totpEnabledAt: null,
      totpLastStep: null,
      recoveryCodes: { set: [] },
      tokenVersion: { increment: 1 },
    },
  });
  await audit("auth.2fa.disabled", meta, { userId: user.id });
  return updated;
}
