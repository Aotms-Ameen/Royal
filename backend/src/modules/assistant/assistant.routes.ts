import { Router } from "express";
import { assistantLimiter, speechLimiter } from "../../middleware/rateLimit";
import { validate } from "../../middleware/validate";
import {
  assistantChatSchema,
  assistantSpeakSchema,
  assistantVoiceSchema,
  type AssistantChatInput,
  type AssistantSpeakInput,
  type AssistantVoiceInput,
} from "./assistant.schema";
import { synthesizeCartesiaSpeech, WELCOME_TEXT } from "./assistant.cartesia";
import { getAssistantStatus, handleAssistantChat, handleAssistantVoice } from "./assistant.service";

/**
 * Public Naari endpoints. No session is required: the assistant only reads
 * published catalogue data, is rate-limited per IP, and every query runs
 * server-side so the database and any LLM credentials stay private.
 */
export const assistantRouter = Router();

assistantRouter.get("/status", async (_req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.json(await getAssistantStatus());
});

assistantRouter.post("/chat", assistantLimiter, validate(assistantChatSchema), async (req, res) => {
  const input = req.body as AssistantChatInput;
  const response = await handleAssistantChat(input);

  res.setHeader("Cache-Control", "no-store");
  res.json(response);
});

assistantRouter.post("/voice", assistantLimiter, validate(assistantVoiceSchema), async (req, res) => {
  const input = req.body as AssistantVoiceInput;
  const response = await handleAssistantVoice(input);

  res.setHeader("Cache-Control", "no-store");
  res.json(response);
});

assistantRouter.get("/welcome.wav", speechLimiter, async (_req, res) => {
  const clip = await synthesizeCartesiaSpeech(WELCOME_TEXT, "te");
  if (!clip) {
    res.status(503).end();
    return;
  }
  res.setHeader("Cache-Control","public, max-age=86400");
  res.type(clip.mimeType).send(clip.audio);
});

assistantRouter.post("/speak", speechLimiter, validate(assistantSpeakSchema), async (req, res) => {
  const input = req.body as AssistantSpeakInput;
  const speech = await synthesizeCartesiaSpeech(input.text, input.language);

  if (!speech) {
    res.status(503).json({
      error: {
        code: "TTS_UNAVAILABLE",
        message: "Cloud voice synthesis is currently unavailable.",
      },
    });
    return;
  }

  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", speech.mimeType);
  res.send(speech.audio);
});
