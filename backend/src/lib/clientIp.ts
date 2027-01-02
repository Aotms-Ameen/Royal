import { isIP } from "node:net";
import type { Request } from "express";
import { env, isHosted } from "../config/env";

const behindProxy = env.TRUST_PROXY || isHosted;

function firstIp(value: string | undefined): string | null {
  const ip = value?.split(",")[0]?.trim() ?? "";
  return isIP(ip) ? ip : null;
}

/** One home IPv6 connection owns a whole /64, so count it as one visitor. */
function group(ip: string): string {
  if (isIP(ip) !== 6 || ip.startsWith("::ffff:")) return ip;
  const head = ip.split("::")[0] ?? "";
  return `${head.split(":").slice(0, 4).join(":")}::/64`;
}

/**
 * The visitor's address. Requests arrive visitor -> Vercel -> Cloudflare ->
 * Render, so `req.ip` is only the last proxy and is the same for everybody.
 *
 * A caller who skips Vercel can forge these headers, which is why every limit
 * is also counted against `edgeIp`, and logins are counted per account.
 */
export function clientIp(req: Request): string {
  if (!behindProxy) return req.ip ?? "unknown";
  return (
    firstIp(req.get("x-vercel-forwarded-for")) ??
    firstIp(req.get("x-forwarded-for")) ??
    req.ip ??
    "unknown"
  );
}

/** Whoever connected to our host, as seen by Cloudflare. The caller cannot set it. */
export function edgeIp(req: Request): string {
  if (!behindProxy) return req.ip ?? "unknown";
  return firstIp(req.get("cf-connecting-ip")) ?? req.ip ?? "unknown";
}

export const clientKey = (req: Request): string => `c:${group(clientIp(req))}`;
export const edgeKey = (req: Request): string => `e:${group(edgeIp(req))}`;
