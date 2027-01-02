import type { Request } from "express";
import type { AuditMeta } from "./audit";
import { clientIp } from "./clientIp";

/** IP + user agent for an audit row, resolved the same way everywhere. */
export function metaOf(req: Request): AuditMeta {
  return { ip: clientIp(req), userAgent: req.get("user-agent")?.slice(0, 300) };
}
