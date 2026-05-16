/** Modelo por defecto con cuota en tier gratuito (2.0-flash suele tener límite 0). */
export const DEFAULT_GEMINI_MODEL = "gemini-2.5-flash";

export function getGeminiModelId(): string {
  return process.env.GEMINI_MODEL?.trim() || DEFAULT_GEMINI_MODEL;
}
