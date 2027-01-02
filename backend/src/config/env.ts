import "dotenv/config";
import { randomBytes } from "node:crypto";
import { z } from "zod";

/**
 * Every environment value is parsed once, at boot, and the process refuses to
 * start if anything is missing or malformed. That turns a class of runtime
 * `undefined is not a function` failures into one readable message.
 */
const booleanish = z
  .string()
  .transform((value) => value.trim().toLowerCase() === "true");

/** Published in .env.example, so treat it as known to everyone. */
export const SAMPLE_ADMIN_PASSWORD = "ChangeMe123!";

const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(4000),

  CORS_ORIGINS: z
    .string()
    .default("http://localhost:3000")
    .transform((value) =>
      value
        .split(",")
        .map((origin) => origin.trim().replace(/\/+$/, ""))
        .filter(Boolean),
    ),
  FRONTEND_URL: z.string().url().default("http://localhost:3000"),
  COOKIE_SAMESITE: z.enum(["lax", "none", "strict"]).optional(),

  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  DIRECT_URL: z.string().default(""),

  JWT_SECRET: z
    .string()
    .min(32, "JWT_SECRET must be at least 32 characters — generate a random one"),
  JWT_EXPIRES_IN: z.string().default("8h"),

  SEED_ADMIN_EMAIL: z.string().email().default("admin@racex.local"),
  SEED_ADMIN_PASSWORD: z.string().min(8).default(SAMPLE_ADMIN_PASSWORD),

  GOOGLE_CLIENT_ID: z.string().default(""),
  GOOGLE_CLIENT_SECRET: z.string().default(""),
  GOOGLE_REDIRECT_URI: z
    .string()
    .default("http://localhost:4000/api/v1/auth/google/callback"),

  CLOUDINARY_CLOUD_NAME: z.string().default(""),
  CLOUDINARY_API_KEY: z.string().default(""),
  CLOUDINARY_API_SECRET: z.string().default(""),
  CLOUDINARY_FOLDER: z.string().default("racex"),

  SUPABASE_URL: z
    .string()
    .default("")
    .refine(
      (value) => value === "" || z.string().url().safeParse(value).success,
      "SUPABASE_URL must be an https URL, e.g. https://<project>.supabase.co",
    ),
  SUPABASE_SERVICE_ROLE_KEY: z.string().default(""),
  SUPABASE_STORAGE_BUCKET: z.string().default("racex-media"),
  SUPABASE_STORAGE_PREFIX: z.string().default(""),

  UPLOAD_MAX_BYTES: z.coerce.number().int().positive().default(5 * 1024 * 1024),
  UPLOAD_MAX_EDGE: z.coerce.number().int().positive().default(1600),
  UPLOAD_QUALITY: z.coerce.number().int().min(40).max(100).default(82),

  RAZORPAY_KEY_ID: z.string().default(""),
  RAZORPAY_KEY_SECRET: z.string().default(""),
  RAZORPAY_WEBHOOK_SECRET: z.string().default(""),

  // Optional local LLM for the JARVIS assistant (Ollama). Leave OLLAMA_MODEL
  // blank to run on the built-in engine only — no paid APIs required.
  OLLAMA_BASE_URL: z
    .string()
    .default("http://127.0.0.1:11434")
    .refine(
      (value) => z.string().url().safeParse(value).success,
      "OLLAMA_BASE_URL must be a valid URL, e.g. http://127.0.0.1:11434",
    ),
  OLLAMA_MODEL: z.string().default(""),

  // Optional cloud LLM for the JARVIS assistant (Google Gemini).
  GEMINI_API_KEY: z.string().default(""),
  GEMINI_MODEL: z.string().default("gemini-3.5-flash-lite"),
  GEMINI_TTS_MODEL: z.string().default("gemini-3.8-flash-lite-tts"),
  GEMINI_TTS_VOICE: z.string().default("Despina"),

  TRUST_PROXY: booleanish.default("false"),
});

/**
 * `.env` files are full of lines like `GOOGLE_CLIENT_ID=`, and dotenv turns
 * those into empty strings. Zod's `.default()` only fires when a key is
 * `undefined`, so a blank value would otherwise defeat every default and fail
 * validation for variables the operator deliberately left alone. Treat blank
 * as absent.
 */
const rawEnv = Object.fromEntries(
  Object.entries(process.env).filter(([, value]) => value === undefined || value.trim() !== ""),
);

const parsed = schema.safeParse(rawEnv);

if (!parsed.success) {
  const lines = parsed.error.issues.map(
    (issue) => `  • ${issue.path.join(".") || "env"}: ${issue.message}`,
  );

  // stderr, not the logger: this happens before the logger exists.
  console.error(
    ["", "Invalid environment configuration:", ...lines, "", "Copy backend/.env.example to backend/.env and fill it in.", ""].join(
      "\n",
    ),
  );
  process.exit(1);
}

export const env = parsed.data;

/**
 * Without a configured JWT_SECRET, a hosted server makes a private key for this
 * run. People are then signed out at every restart, and 2-step setup is
 * unavailable until JWT_SECRET is set.
 */
export const temporaryJwtSecret =
  (env.NODE_ENV === "production" || process.env.RENDER === "true") &&
  env.JWT_SECRET.startsWith("replace-me");

if (temporaryJwtSecret) env.JWT_SECRET = randomBytes(48).toString("base64url");

/** The shop's own addresses always work, even if CORS_ORIGINS is not updated. */
const SHOP_ORIGINS = ["https://www.racexroyalaccessories.store", "https://racexroyalaccessories.store"];

export const allowedOrigins = Array.from(
  new Set([
    ...SHOP_ORIGINS,
    ...env.CORS_ORIGINS,
    env.FRONTEND_URL.trim().replace(/\/+$/, ""),
  ].filter(Boolean)),
);

export const isProd = env.NODE_ENV === "production";

/**
 * True on a real server. Render sets RENDER=true itself, so the protections
 * that depend on this stay on even if NODE_ENV was never configured.
 */
export const isHosted = isProd || process.env.RENDER === "true";

/** Google sign-in is offered only when both halves of the credential exist. */
export const googleEnabled = Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET);

export const cloudinaryEnabled = Boolean(
  env.CLOUDINARY_CLOUD_NAME && env.CLOUDINARY_API_KEY && env.CLOUDINARY_API_SECRET,
);

export const supabaseStorageEnabled = Boolean(env.SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY);

/**
 * Storage is configured separately from the database on purpose. Accounts and
 * orders work with the DB alone; only uploads need Cloudinary (preferred) or
 * Supabase Storage credentials. Refusing to boot over missing keys would make
 * the API unusable for everything else, so uploads answer 503 instead.
 */
export const storageEnabled = cloudinaryEnabled || supabaseStorageEnabled;
