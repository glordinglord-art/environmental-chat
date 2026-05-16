import type { ChatLanguage } from "@/lib/chat-i18n";

const ERROR_COPY = {
  en: {
    apiKey:
      "Could not connect to Gemini. Check GOOGLE_GENERATIVE_AI_API_KEY in your .env file and restart the server (npm run dev).",
    quota:
      "Gemini quota exceeded for this model on the free plan. Wait a few minutes or set GEMINI_MODEL=gemini-2.5-flash-lite in .env and restart. More info: https://ai.google.dev/gemini-api/docs/rate-limits",
    prefix: "Error",
  },
  es: {
    apiKey:
      "No se pudo conectar con Gemini. Revisa GOOGLE_GENERATIVE_AI_API_KEY en tu .env y reinicia el servidor (npm run dev).",
    quota:
      "Cuota de Gemini agotada para este modelo en el plan gratuito. Espera unos minutos o define GEMINI_MODEL=gemini-2.5-flash-lite en .env y reinicia el servidor. Más info: https://ai.google.dev/gemini-api/docs/rate-limits",
    prefix: "Error",
  },
} as const;

export function getChatErrorMessage(
  message: string,
  language: ChatLanguage,
): string {
  const copy = ERROR_COPY[language];
  const lower = message.toLowerCase();

  if (lower.includes("api key") || lower.includes("google_generative")) {
    return copy.apiKey;
  }

  if (
    lower.includes("quota") ||
    lower.includes("resource_exhausted") ||
    lower.includes("rate limit") ||
    lower.includes("429")
  ) {
    return copy.quota;
  }

  return `${copy.prefix}: ${message}`;
}
