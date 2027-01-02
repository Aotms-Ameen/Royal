import type { RequestHandler } from "express";
import createLimiter, { type Options } from "express-rate-limit";
import { clientKey, edgeKey } from "../lib/clientIp";
import { ApiError } from "../lib/errors";

/**
 * Each limit is counted twice: per visitor, and (20x looser) per connecting
 * proxy. The first keeps one visitor from using up everybody's allowance; the
 * second still stops a script that forges its visitor address. See clientIp.ts.
 */
function rateLimit(options: Partial<Options> & { windowMs: number; limit: number }): RequestHandler {
  const common: Partial<Options> = {
    standardHeaders: "draft-7",
    legacyHeaders: false,
    handler: () => {
      throw ApiError.tooMany("Too many attempts. Please wait a few minutes and try again.");
    },
  };
  const perVisitor = createLimiter({ ...common, ...options, keyGenerator: clientKey });
  const perEdge = createLimiter({
    ...common,
    ...options,
    standardHeaders: false,
    limit: options.limit * 20,
    keyGenerator: edgeKey,
  });
  return (req, res, next) => {
    void perEdge(req, res, (error?: unknown) => {
      if (error) next(error);
      else void perVisitor(req, res, next);
    });
  };
}

/** Sign-in: 10 attempts per 15 minutes per IP. */
export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
});

/** Sign-up: 5 new accounts per hour per IP — plenty for a real shop, hostile to scripts. */
export const signupLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
});

/** OAuth round-trips: enough for a retry, not for enumeration. */
export const oauthLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
});

/**
 * Public enquiry form: a real customer may submit twice while deciding, so the
 * ceiling is generous enough for a family sharing one connection and still far
 * below what a spam script needs.
 */
export const enquiryLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 8,
});

/**
 * Checkout: a shopper places one booking, maybe retries once. Capping at ten
 * leaves room for a family on one connection without inviting order spam.
 */
export const orderLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 10,
});

/**
 * Booking lookup by reference. Generous enough for a customer refreshing the
 * confirmation page, tight enough that guessing a `HZ-XXXXX` code is not worth
 * the effort.
 */
export const orderLookupLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 60,
});

/**
 * Coupon previews. A shopper may try two or three codes; the cap keeps the
 * endpoint from being used to brute-force the code space.
 */
export const couponLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 20,
});

/**
 * JARVIS voice assistant: a natural conversation sends a handful of turns per
 * minute, so 80 turns per 5 minutes per IP leaves room for real conversations
 * while keeping scripted abuse out.
 */
export const assistantLimiter = rateLimit({
  windowMs: 5 * 60 * 1000,
  limit: 80,
});

/** Spoken replies use a paid monthly allowance, so they get a tighter limit. */
export const speechLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 40,
});
