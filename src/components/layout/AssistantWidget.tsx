"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Bot,
  CornerDownLeft,
  Loader2,
  Send,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";

type Message = {
  id: string;
  role: "assistant" | "user";
  content: string;
  sources?: string[];
};

const suggestions = [
  "Who is Abdussamad?",
  "What technologies does he work with?",
  "What projects has he built?",
  "What is he currently learning?",
  "Does he have experience with AI?",
  "How can I contact him?",
];

const initialMessage: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "I answer from the verified portfolio content — profile, projects, research, learning, and contact details. I won't invent experience or qualifications.",
  sources: ["Verified content only"],
};

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("open-assistant", onOpen);
    return () => window.removeEventListener("open-assistant", onOpen);
  }, []);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 180);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "end",
    });
  }, [messages, loading, reduceMotion]);

  const send = async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });
      const data = (await response.json()) as {
        answer?: string;
        sources?: string[];
        error?: string;
      };

      if (!response.ok || !data.answer) {
        throw new Error(data.error || "The assistant could not respond.");
      }

      setMessages((current) => [
        ...current,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: data.answer!,
          sources: data.sources,
        },
      ]);
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    void send(input);
  };

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed bottom-20 right-4 z-[110] flex h-[560px] max-h-[72vh] w-[calc(100vw-2rem)] max-w-[390px] flex-col overflow-hidden rounded-2xl border border-line bg-surface/95 shadow-card backdrop-blur-2xl sm:bottom-24 sm:right-6"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label="Portfolio assistant"
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-accent/30 bg-accent/10">
                  <Bot className="h-4 w-4 text-accent" />
                  <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-emerald" />
                </span>
                <div>
                  <p className="text-sm font-medium">Portfolio intelligence</p>
                  <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
                    Verified content only
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-muted transition hover:bg-background/70 hover:text-foreground focus-ring"
                aria-label="Close assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className="flex-1 overflow-y-auto px-4 py-4"
              role="log"
              aria-live="polite"
            >
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex gap-2.5",
                      message.role === "user" ? "justify-end" : "justify-start",
                    )}
                  >
                    {message.role === "assistant" ? (
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line bg-background/60">
                        <Sparkles className="h-3.5 w-3.5 text-accent" />
                      </span>
                    ) : null}
                    <div
                      className={cn(
                        "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-6",
                        message.role === "user"
                          ? "rounded-br-md bg-accent text-white"
                          : "rounded-bl-md border border-line bg-background/60 text-muted",
                      )}
                    >
                      <p>{message.content}</p>
                      {message.sources && message.sources.length > 0 ? (
                        <p className="mt-2 border-t border-line/70 pt-2 font-mono text-[8px] uppercase tracking-[0.14em] text-muted/70">
                          {message.sources.join(" · ")}
                        </p>
                      ) : null}
                    </div>
                    {message.role === "user" ? (
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-line bg-background/60">
                        <User className="h-3.5 w-3.5 text-muted" />
                      </span>
                    ) : null}
                  </div>
                ))}

                {loading ? (
                  <div className="flex items-center gap-2 text-muted">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-background/60">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-accent" />
                    </span>
                    <span className="text-xs">Checking verified content...</span>
                  </div>
                ) : null}

                {error ? (
                  <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                    {error}
                  </p>
                ) : null}

                {messages.length === 1 && !loading ? (
                  <div className="pt-2">
                    <p className="mb-2 font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
                      Suggested questions
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {suggestions.map((suggestion) => (
                        <button
                          key={suggestion}
                          type="button"
                          onClick={() => void send(suggestion)}
                          className="rounded-full border border-line bg-background/50 px-3 py-1.5 text-left text-[11px] text-muted transition hover:border-accent/50 hover:text-foreground"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}

                <div ref={bottomRef} />
              </div>
            </div>

            <form
              onSubmit={onSubmit}
              className="border-t border-line p-3"
            >
              <div className="flex items-center gap-2 rounded-xl border border-line bg-background/60 px-3 py-2 focus-within:border-accent/60">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ask about the portfolio..."
                  className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted/60"
                  aria-label="Question for the portfolio assistant"
                />
                <button
                  type="submit"
                  disabled={loading || input.trim().length < 2}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-white transition disabled:opacity-40"
                  aria-label="Send question"
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </button>
              </div>
              <p className="mt-2 flex items-center gap-1 px-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted/60">
                <CornerDownLeft className="h-2.5 w-2.5" /> Enter to send · answers
                never invent credentials
              </p>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {!open ? (
        <motion.button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-5 right-4 z-[100] flex items-center gap-2 rounded-full border border-line bg-surface/85 px-4 py-3 text-xs font-medium shadow-card backdrop-blur-xl transition hover:border-accent/60 sm:bottom-6 sm:right-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.4 }}
          aria-label="Open portfolio assistant"
        >
          <Sparkles className="h-4 w-4 text-accent" />
          <span className="hidden sm:inline">Ask the portfolio</span>
          <span className="sm:hidden">Ask</span>
        </motion.button>
      ) : null}
    </>
  );
}