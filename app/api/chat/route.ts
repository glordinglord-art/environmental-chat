import { google } from "@ai-sdk/google";
import { convertToModelMessages, streamText, UIMessage } from "ai";

import type { ChatLanguage } from "@/lib/chat-i18n";
import { getGeminiModelId } from "@/lib/gemini-model";
import { getSystemPrompt } from "@/lib/system-prompt";

export const maxDuration = 30;

function parseLanguage(value: unknown): ChatLanguage {
  return value === "es" ? "es" : "en";
}

export async function POST(req: Request) {
  const {
    messages,
    language: languageInput,
  }: { messages: UIMessage[]; language?: unknown } = await req.json();

  const language = parseLanguage(languageInput);

  const result = streamText({
    model: google(getGeminiModelId()),
    system: getSystemPrompt(language),
    messages: await convertToModelMessages(messages),
  });

  return result.toUIMessageStreamResponse();
}
