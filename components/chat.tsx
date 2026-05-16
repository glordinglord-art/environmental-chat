"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useMemo, useRef, useState } from "react";

import { getChatErrorMessage } from "@/lib/chat-errors";
import {
  type ChatLanguage,
  getChatCopy,
} from "@/lib/chat-i18n";

function getMessageText(parts: { type: string; text?: string }[]): string {
  return parts
    .filter((part) => part.type === "text")
    .map((part) => part.text ?? "")
    .join("");
}

function LanguageToggle({
  language,
  onChange,
  label,
}: {
  language: ChatLanguage;
  onChange: (language: ChatLanguage) => void;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex shrink-0 rounded-lg border border-emerald-200 bg-emerald-50/80 p-0.5 dark:border-emerald-800 dark:bg-emerald-950/50"
    >
      {(["en", "es"] as const).map((code) => {
        const active = language === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => onChange(code)}
            aria-pressed={active}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition-colors ${
              active
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-emerald-800 hover:bg-emerald-100 dark:text-emerald-200 dark:hover:bg-emerald-900/60"
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}

export function Chat() {
  const [language, setLanguage] = useState<ChatLanguage>("en");
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const languageRef = useRef<ChatLanguage>(language);
  languageRef.current = language;
  const copy = getChatCopy(language);

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        prepareSendMessagesRequest: ({ messages, body }) => ({
          body: {
            ...body,
            messages,
            language: languageRef.current,
          },
        }),
      }),
    [],
  );

  const { messages, status, sendMessage, error, clearError } = useChat({
    transport,
  });

  const isBusy = status === "submitted" || status === "streaming";
  const showSuggestions = messages.length === 0;

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  function submitText(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isBusy) return;
    clearError();
    sendMessage({ text: trimmed });
    setInput("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    submitText(input);
  }

  return (
    <div className="flex h-dvh flex-col bg-emerald-50/40 dark:bg-zinc-950">
      <header className="shrink-0 border-b border-emerald-200/80 bg-white/90 px-4 py-4 backdrop-blur dark:border-emerald-900/50 dark:bg-zinc-900/90">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <div
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-lg text-white"
            aria-hidden
          >
            🌿
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-lg font-semibold text-emerald-950 dark:text-emerald-50">
              {copy.title}
            </h1>
            <p className="text-sm text-emerald-800/80 dark:text-emerald-200/70">
              {copy.subtitle}
            </p>
          </div>
          <LanguageToggle
            language={language}
            onChange={setLanguage}
            label={copy.languageLabel}
          />
        </div>
      </header>

      <main className="min-h-0 flex-1 overflow-y-auto px-4 py-6">
        <div className="mx-auto flex max-w-3xl flex-col gap-4">
          {showSuggestions && (
            <div className="rounded-2xl border border-emerald-200/80 bg-white p-5 shadow-sm dark:border-emerald-900/50 dark:bg-zinc-900">
              <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">
                {copy.welcome}
              </p>
              <div className="flex flex-wrap gap-2">
                {copy.suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => submitText(suggestion)}
                    disabled={isBusy}
                    className="rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-sm text-emerald-900 transition-colors hover:bg-emerald-100 disabled:opacity-50 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-100 dark:hover:bg-emerald-900/50"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((message) => {
            const isUser = message.role === "user";
            const text = getMessageText(message.parts);

            return (
              <div
                key={message.id}
                className={`flex ${isUser ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    isUser
                      ? "bg-emerald-600 text-white"
                      : "border border-emerald-200/80 bg-white text-zinc-800 shadow-sm dark:border-emerald-900/50 dark:bg-zinc-900 dark:text-zinc-100"
                  }`}
                >
                  {text || (isUser ? "" : "…")}
                </div>
              </div>
            );
          })}

          {isBusy && messages.at(-1)?.role === "user" && (
            <div className="flex justify-start">
              <div className="rounded-2xl border border-emerald-200/80 bg-white px-4 py-3 text-sm text-zinc-500 dark:border-emerald-900/50 dark:bg-zinc-900">
                {copy.typing}
              </div>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200"
            >
              {getChatErrorMessage(error.message, language)}
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </main>

      <footer className="shrink-0 border-t border-emerald-200/80 bg-white/90 px-4 py-4 backdrop-blur dark:border-emerald-900/50 dark:bg-zinc-900/90">
        <form
          onSubmit={handleSubmit}
          className="mx-auto flex max-w-3xl gap-2"
        >
          <label htmlFor="chat-input" className="sr-only">
            {copy.inputLabel}
          </label>
          <input
            id="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={copy.inputPlaceholder}
            disabled={isBusy}
            className="min-w-0 flex-1 rounded-xl border border-emerald-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none ring-emerald-500/30 placeholder:text-zinc-400 focus:ring-2 disabled:opacity-60 dark:border-emerald-800 dark:bg-zinc-950 dark:text-zinc-100"
          />
          <button
            type="submit"
            disabled={isBusy || !input.trim()}
            className="shrink-0 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {copy.send}
          </button>
        </form>
      </footer>
    </div>
  );
}
