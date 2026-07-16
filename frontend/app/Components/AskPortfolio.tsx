"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Loader2,
  MessageCircle,
  PhoneCall,
  Send,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CONTACT_INFO } from "../Data/data";

const SUGGESTIONS = [
  "Which project best shows your skills?",
  "How strong are you with Django?",
  "Why should I hire you?",
  "Are you open to remote work?",
];

interface Message {
  role: "user" | "ai";
  content: string;
}

interface PortfolioResponse {
  answer?: unknown;
  error?: unknown;
}

const FOCUSABLE_ELEMENTS = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

const WHATSAPP_URL = `https://wa.me/${CONTACT_INFO.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
  "Hi Abuzar, I visited your portfolio and would like to connect with you.",
)}`;

export default function AskPortfolio() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const messagesViewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = messagesViewportRef.current;
    if (!viewport) return;

    viewport.scrollTo({
      top: viewport.scrollHeight,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, [messages, loading, prefersReducedMotion]);

  useEffect(() => {
    if (!isOpen) return;

    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusFrame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleDialogKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_ELEMENTS),
      ).filter((element) => element.getAttribute("aria-hidden") !== "true");

      if (!focusable.length) {
        event.preventDefault();
        dialogRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleDialogKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleDialogKeyDown);
      trigger?.focus();
    };
  }, [isOpen]);

  const askAi = async (query: string) => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", content: trimmedQuery },
    ]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_DJANGO_API_URL}/api/ask_portfolio/`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: trimmedQuery }),
        },
      );
      const data = (await response.json()) as PortfolioResponse;

      if (!response.ok || data.error || typeof data.answer !== "string") {
        throw new Error("Portfolio assistant request failed");
      }

      setMessages((previous) => [
        ...previous,
        { role: "ai", content: data.answer as string },
      ]);
    } catch {
      setMessages((previous) => [
        ...previous,
        {
          role: "ai",
          content:
            "I could not reach the portfolio service just now. You can still contact me directly from the contact section.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void askAi(input);
  };

  return (
    <>
      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        initial={prefersReducedMotion ? false : { scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: prefersReducedMotion ? 0 : 0.12, duration: 0.35 }}
        whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.02 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
        aria-label={`Chat with Abuzar on WhatsApp at ${CONTACT_INFO.phone}`}
        title="Chat on WhatsApp"
        className="group fixed bottom-[5.25rem] right-4 z-[59] inline-flex h-14 items-center gap-2.5 rounded-full border border-white/25 bg-[#25D366] px-2.5 text-white shadow-[0_20px_60px_rgba(37,211,102,.32)] transition-shadow hover:shadow-[0_24px_72px_rgba(37,211,102,.48)] sm:bottom-[6.5rem] sm:right-6 sm:px-3"
      >
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/20 [animation-duration:2.8s]" aria-hidden="true" />
        <span className="relative grid size-9 shrink-0 place-items-center rounded-full bg-white/16 ring-1 ring-white/30">
          <MessageCircle aria-hidden="true" className="size-5 text-white" strokeWidth={2.4} />
          <PhoneCall aria-hidden="true" className="absolute size-2.5 text-white" strokeWidth={3} />
        </span>
        <span className="hidden pr-3 text-left sm:block">
          <span className="mono-type block text-[8px] font-black uppercase tracking-[0.18em] text-white/70">
            WhatsApp
          </span>
          <span className="mt-0.5 block text-xs font-black text-white">
            Chat directly
          </span>
        </span>
      </motion.a>

      <motion.button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        initial={prefersReducedMotion ? false : { scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={prefersReducedMotion ? undefined : { y: -3 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls="portfolio-assistant-dialog"
        aria-label="Open Abuzar's portfolio assistant"
        className="group fixed bottom-4 right-4 z-[60] inline-flex h-14 items-center gap-3 rounded-full border border-white/12 bg-[rgba(6,8,11,.88)] px-2.5 text-[var(--white)] shadow-[0_20px_70px_rgba(0,0,0,.42)] backdrop-blur-xl sm:bottom-6 sm:right-6 sm:h-16 sm:px-3"
      >
        <span className="relative grid size-9 shrink-0 place-items-center rounded-full bg-[var(--acid)] text-[var(--ink)] sm:size-10">
          <Bot aria-hidden="true" className="size-4 sm:size-5" />
          <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-[var(--ink)] bg-[var(--cyan)]" />
        </span>
        <span className="hidden pr-3 text-left sm:block">
          <span className="mono-type block text-[8px] font-bold uppercase tracking-[0.18em] text-[var(--acid)]">
            Portfolio AI
          </span>
          <span className="mt-0.5 block text-xs font-bold text-[var(--white)]">
            Ask about my work
          </span>
        </span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[rgba(3,5,8,.88)] p-2 backdrop-blur-xl sm:p-5"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setIsOpen(false);
            }}
          >
            <motion.div
              id="portfolio-assistant-dialog"
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="portfolio-assistant-title"
              aria-describedby="portfolio-assistant-description"
              tabIndex={-1}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, scale: 0.96, y: 24 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 12 }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="relative flex h-[calc(100dvh-1rem)] max-h-[780px] w-full max-w-4xl flex-col overflow-hidden rounded-[1.5rem] border border-white/12 bg-[var(--ink-soft)] shadow-[0_40px_140px_rgba(0,0,0,.66)] outline-none sm:h-[min(84dvh,780px)] sm:rounded-[2rem]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-28 -top-32 size-80 rounded-full bg-[rgba(99,230,255,.09)] blur-[90px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-40 -left-20 size-80 rounded-full bg-[rgba(200,255,90,.055)] blur-[100px]"
              />

              <header className="relative z-10 flex shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-black/10 px-4 py-4 sm:px-6 sm:py-5">
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--acid)] text-[var(--ink)] shadow-[0_0_35px_rgba(200,255,90,.16)] sm:size-11">
                    <Sparkles aria-hidden="true" className="size-4 sm:size-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2
                        id="portfolio-assistant-title"
                        className="display-type truncate text-lg leading-none text-[var(--white)] sm:text-xl"
                      >
                        Abuzar&apos;s AI Twin
                      </h2>
                      <span className="hidden rounded-full border border-[rgba(200,255,90,.18)] bg-[rgba(200,255,90,.07)] px-2 py-1 text-[8px] font-black uppercase tracking-[0.16em] text-[var(--acid)] sm:inline-flex">
                        Beta
                      </span>
                    </div>
                    <p
                      id="portfolio-assistant-description"
                      className="mono-type mt-1.5 flex items-center gap-2 truncate text-[8px] font-bold uppercase tracking-[0.16em] text-[var(--muted)] sm:text-[9px]"
                    >
                      <span className="size-1.5 shrink-0 rounded-full bg-[var(--cyan)] shadow-[0_0_10px_var(--cyan)]" />
                      {loading ? "Reading the portfolio" : "Portfolio context online"}
                    </p>
                  </div>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close portfolio assistant"
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[.035] text-[var(--muted)] transition hover:border-white/20 hover:bg-white/[.08] hover:text-[var(--white)]"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              </header>

              <div
                ref={messagesViewportRef}
                role="log"
                aria-live="polite"
                aria-relevant="additions text"
                aria-busy={loading}
                className="hide-scrollbar relative z-10 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-7 sm:py-7"
              >
                {messages.length === 0 ? (
                  <div className="flex min-h-full flex-col justify-center py-6">
                    <span className="eyebrow text-[var(--cyan)]">
                      Portfolio intelligence
                    </span>
                    <h3 className="display-type mt-5 max-w-2xl text-balance text-4xl leading-[.95] text-[var(--white)] sm:text-5xl">
                      Ask the questions a résumé
                      <span className="text-gradient block">cannot answer.</span>
                    </h3>
                    <p className="mt-5 max-w-xl text-pretty text-sm leading-7 text-[var(--muted)] sm:text-base">
                      Explore my strongest projects, technical decisions,
                      experience, and availability. Responses stay grounded in
                      this portfolio.
                    </p>

                    <div className="mt-8 grid gap-2 sm:grid-cols-2">
                      {SUGGESTIONS.map((suggestion, index) => (
                        <button
                          key={suggestion}
                          type="button"
                          onClick={() => void askAi(suggestion)}
                          className="group flex min-h-12 items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[.025] px-4 py-3 text-left text-xs font-semibold text-white/75 transition hover:border-[rgba(200,255,90,.28)] hover:bg-white/[.055] hover:text-[var(--white)] sm:text-sm"
                        >
                          <span>{suggestion}</span>
                          <span className="mono-type text-[9px] text-[var(--muted)] transition-colors group-hover:text-[var(--acid)]">
                            0{index + 1}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {messages.map((message, index) => (
                      <motion.div
                        key={`${message.role}-${index}`}
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, y: 10 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        className={cn(
                          "flex max-w-[94%] items-start gap-3 sm:max-w-[82%]",
                          message.role === "user"
                            ? "ml-auto flex-row-reverse"
                            : "mr-auto",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "grid size-8 shrink-0 place-items-center rounded-xl sm:size-9",
                            message.role === "user"
                              ? "bg-[var(--acid)] text-[var(--ink)]"
                              : "border border-white/10 bg-[var(--panel)] text-[var(--cyan)]",
                          )}
                        >
                          {message.role === "user" ? (
                            <User className="size-3.5" />
                          ) : (
                            <Bot className="size-3.5" />
                          )}
                        </span>
                        <div
                          className={cn(
                            "whitespace-pre-wrap rounded-2xl px-4 py-3 text-[13px] font-medium leading-6 sm:px-5 sm:py-4 sm:text-sm",
                            message.role === "user"
                              ? "rounded-tr-sm bg-[var(--acid)] text-[var(--ink)]"
                              : "rounded-tl-sm border border-white/10 bg-white/[.045] text-white/80",
                          )}
                        >
                          <span className="sr-only">
                            {message.role === "user" ? "You said: " : "Assistant said: "}
                          </span>
                          {message.content}
                        </div>
                      </motion.div>
                    ))}

                    {loading && (
                      <div
                        role="status"
                        className="flex items-start gap-3 text-[var(--muted)]"
                      >
                        <span className="grid size-9 place-items-center rounded-xl border border-white/10 bg-[var(--panel)] text-[var(--cyan)]">
                          <Bot aria-hidden="true" className="size-3.5" />
                        </span>
                        <span className="flex h-11 items-center gap-2 rounded-2xl rounded-tl-sm border border-white/10 bg-white/[.045] px-4">
                          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
                          <span className="mono-type text-[9px] font-bold uppercase tracking-[0.15em]">
                            Thinking
                          </span>
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <form
                onSubmit={handleSubmit}
                className="relative z-10 shrink-0 border-t border-white/10 bg-black/15 p-3 sm:p-5"
              >
                <label htmlFor="portfolio-question" className="sr-only">
                  Ask a question about Abuzar&apos;s portfolio
                </label>
                <div className="relative rounded-2xl border border-white/12 bg-white/[.045] p-1.5 transition focus-within:border-[rgba(200,255,90,.42)] focus-within:shadow-[0_0_0_4px_rgba(200,255,90,.05)]">
                  <input
                    id="portfolio-question"
                    type="text"
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    maxLength={500}
                    autoComplete="off"
                    aria-describedby="portfolio-question-note"
                    placeholder="Ask about skills, projects, or availability..."
                    className="h-12 w-full bg-transparent pl-3 pr-14 text-sm font-medium text-[var(--white)] outline-none placeholder:text-[var(--muted)]/70 sm:pl-4"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || loading}
                    aria-label="Send question"
                    className="absolute right-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-xl bg-[var(--acid)] text-[var(--ink)] transition hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    {loading ? (
                      <Loader2 aria-hidden="true" className="size-4 animate-spin" />
                    ) : (
                      <Send aria-hidden="true" className="size-4" />
                    )}
                  </button>
                </div>
                <div
                  id="portfolio-question-note"
                  className="mono-type mt-2 flex items-center justify-between gap-4 px-1 text-[8px] font-bold uppercase tracking-[0.13em] text-[var(--muted)] sm:text-[9px]"
                >
                  <span>Portfolio questions only · 500 character limit</span>
                  <span className="hidden items-center gap-1.5 text-[var(--acid)] sm:flex">
                    Press enter
                    <ArrowUpRight aria-hidden="true" className="size-3" />
                  </span>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
