import { z } from "zod";

/** A spoken or typed turn sent from the storefront JARVIS widget. */
export const assistantChatSchema = z
  .object({
    message: z
      .string()
      .trim()
      .min(1, "Say or type something first.")
      .max(500, "Keep the question under 500 characters."),
    sessionId: z
      .string()
      .trim()
      .min(6, "sessionId is too short.")
      .max(80, "sessionId is too long.")
      .regex(/^[A-Za-z0-9_-]+$/, "sessionId may only contain letters, digits, - and _.")
      .optional(),
    language: z.enum(["auto", "en", "te"]).default("auto"),
  })
  .strict();

export type AssistantChatInput = z.infer<typeof assistantChatSchema>;

export type AssistantLanguage = "en" | "te";
