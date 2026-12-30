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

export const assistantVoiceSchema = z
  .object({
    audioBase64: z
      .string()
      .trim()
      .min(100, "No audio captured.")
      .max(6_000_000, "Audio clip is too large — keep it under 15 seconds."),
    mimeType: z
      .string()
      .trim()
      .min(5)
      .max(80)
      .default("audio/webm"),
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

export const assistantSpeakSchema = z
  .object({
    text: z
      .string()
      .trim()
      .min(1, "Text is required.")
      .max(600, "Text is too long for speech."),
    language: z.enum(["auto", "en", "te"]).default("en"),
  })
  .strict();

export type AssistantChatInput = z.infer<typeof assistantChatSchema>;
export type AssistantVoiceInput = z.infer<typeof assistantVoiceSchema>;
export type AssistantSpeakInput = z.infer<typeof assistantSpeakSchema>;

export type AssistantLanguage = "en" | "te";
