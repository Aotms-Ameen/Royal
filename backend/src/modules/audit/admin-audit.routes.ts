import { Router } from "express";
import { z } from "zod";
import { prisma } from "../../lib/prisma";
import { ownerOnly } from "../../middleware/auth";
import { validate, validatedQuery } from "../../middleware/validate";

export const adminAuditRouter = Router();

const auditQuerySchema = z.object({
  q: z.string().trim().max(100).optional(),
  action: z.string().trim().max(80).optional(),
  page: z.coerce.number().int().min(1).default(1),
  perPage: z.coerce.number().int().min(1).max(100).default(40),
});

/**
 * Read-only security & operations trail for the store owner (ADMIN).
 */
adminAuditRouter.get(
  "/",
  ownerOnly,
  validate(auditQuerySchema, "query"),
  async (req, res) => {
    const { q, action, page, perPage } = validatedQuery<z.infer<typeof auditQuerySchema>>(req);

    const where: Record<string, unknown> = {};
    if (action) {
      where.action = { contains: action, mode: "insensitive" };
    } else if (q) {
      where.OR = [
        { action: { contains: q, mode: "insensitive" } },
        { ip: { contains: q, mode: "insensitive" } },
      ];
    }

    const skip = (page - 1) * perPage;
    const [logs, total] = await Promise.all([
      prisma.auditLog.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: perPage,
        include: {
          user: {
            select: { id: true, name: true, email: true, role: true },
          },
        },
      }),
      prisma.auditLog.count({ where }),
    ]);

    res.json({
      logs: logs.map((row) => ({
        id: row.id,
        action: row.action,
        ip: row.ip,
        userAgent: row.userAgent,
        meta: row.meta,
        createdAt: row.createdAt.toISOString(),
        user: row.user
          ? {
              id: row.user.id,
              name: row.user.name,
              email: row.user.email,
              role: row.user.role,
            }
          : null,
      })),
      total,
      page,
      perPage,
      pages: Math.max(1, Math.ceil(total / perPage)),
    });
  },
);
