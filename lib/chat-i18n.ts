export type ChatLanguage = "en" | "es";

export const CHAT_COPY = {
  en: {
    title: "Environmental Advisor",
    subtitle: "Tips on environmental management and care",
    welcome:
      "Hi! I'm your environmental management advisor. Ask me about recycling, saving resources, carbon footprint, or best practices at home and work.",
    suggestions: [
      "How do I sort waste at home?",
      "Tips to save water",
      "Carbon footprint basics",
      "Best practices at the office",
    ],
    typing: "Writing…",
    inputLabel: "Type your message",
    inputPlaceholder: "Ask about environmental management…",
    send: "Send",
    languageLabel: "Language",
  },
  es: {
    title: "Asesor Ambiental",
    subtitle: "Consejos sobre gestión y cuidado del medio ambiente",
    welcome:
      "Hola. Soy tu asesor en gestión ambiental. Pregúntame sobre reciclaje, ahorro de recursos, huella de carbono o buenas prácticas en casa y en el trabajo.",
    suggestions: [
      "¿Cómo separar residuos en casa?",
      "Tips para ahorrar agua",
      "Huella de carbono básica",
      "Buenas prácticas en la oficina",
    ],
    typing: "Escribiendo…",
    inputLabel: "Escribe tu mensaje",
    inputPlaceholder: "Pregunta sobre gestión ambiental…",
    send: "Enviar",
    languageLabel: "Idioma",
  },
} as const;

export function getChatCopy(language: ChatLanguage) {
  return CHAT_COPY[language];
}
