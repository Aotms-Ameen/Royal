import { Router } from "express";
import { assistantLimiter } from "../../middleware/rateLimit";
import { validate } from "../../middleware/validate";
import {
  assistantChatSchema,
  assistantVoiceSchema,
  type AssistantChatInput,
  type AssistantVoiceInput,
} from "./assistant.schema";
import { getAssistantStatus, handleAssistantChat, handleAssistantVoice } from "./assistant.service";

/**
 * Public JARVIS endpoints. No session is required: the assistant only reads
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
