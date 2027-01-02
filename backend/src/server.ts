import { env, SAMPLE_ADMIN_PASSWORD, temporaryJwtSecret } from "./config/env";
import { createApp } from "./app";
import { prisma } from "./lib/prisma";
import { logger } from "./lib/logger";
import { verifyPassword } from "./lib/password";

/** Say so loudly if a staff account still uses the published sample password. */
async function warnAboutSamplePassword(): Promise<void> {
  if (temporaryJwtSecret) {
    logger.error("SECURITY: JWT_SECRET is not configured. Using a temporary key for this run.");
  }
  const staff = await prisma.user.findMany({
    where: { role: { in: ["ADMIN", "STAFF"] }, isActive: true },
    select: { id: true, passwordHash: true },
  });
  for (const user of staff) {
    if (await verifyPassword(SAMPLE_ADMIN_PASSWORD, user.passwordHash)) {
      logger.error("SECURITY: a staff account still uses the published sample password. Change it now.", { userId: user.id });
    }
  }
}

const app = createApp();

const server = app.listen(env.PORT, () => {
  logger.info("racex api listening", {
    port: env.PORT,
    env: env.NODE_ENV,
    corsOrigins: env.CORS_ORIGINS,
    health: `http://localhost:${env.PORT}/api/v1/health`,
  });
});

/**
 * Shut down in the right order: stop accepting connections, then release the
 * database pool. Skipping this leaks Supabase connections on every restart
 * during development, which the pooler eventually starts refusing.
 */
async function shutdown(signal: string): Promise<void> {
  logger.info("shutting down", { signal });

  server.close(async () => {
    await prisma.$disconnect().catch(() => undefined);
    process.exit(0);
  });

  // Do not hang forever if a request refuses to finish.
  setTimeout(() => process.exit(1), 10_000).unref();
}

void warnAboutSamplePassword().catch(() => undefined);

process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));

process.on("unhandledRejection", (reason) => {
  logger.error("unhandled promise rejection", {
    reason: reason instanceof Error ? reason.message : String(reason),
    stack: reason instanceof Error ? reason.stack : undefined,
  });
});

process.on("uncaughtException", (error) => {
  logger.error("uncaught exception — exiting", { message: error.message, stack: error.stack });
  process.exit(1);
});
