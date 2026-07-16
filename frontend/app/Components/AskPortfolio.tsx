"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Loader2,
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
      <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
        <motion.a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          initial={prefersReducedMotion ? false : { scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: prefersReducedMotion ? 0 : 0.1, duration: 0.35 }}
          whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.01 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          aria-label={`My WhatsApp: ${CONTACT_INFO.phone}`}
          className="group relative inline-flex h-14 flex-row-reverse items-center overflow-hidden rounded-full border border-[rgba(37,211,102,.34)] bg-[rgba(6,8,11,.92)] p-1.5 text-white shadow-[0_18px_55px_rgba(37,211,102,.18)] backdrop-blur-xl transition-[border-color,box-shadow] duration-500 hover:border-[rgba(37,211,102,.72)] hover:shadow-[0_20px_65px_rgba(37,211,102,.34)]"
        >
          <span className="relative grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white shadow-[0_0_20px_rgba(37,211,102,.38)]">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-5"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </span>
          <span className="mono-type max-w-0 overflow-hidden whitespace-nowrap text-[10px] font-black uppercase tracking-[0.15em] text-[#25D366] opacity-0 transition-all duration-500 group-hover:max-w-[10rem] group-hover:pl-3 group-hover:pr-2 group-hover:opacity-100 group-focus-visible:max-w-[10rem] group-focus-visible:pl-3 group-focus-visible:pr-2 group-focus-visible:opacity-100">
            My WhatsApp
          </span>
        </motion.a>

        <motion.button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen(true)}
          initial={prefersReducedMotion ? false : { scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.01 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-controls="portfolio-assistant-dialog"
          aria-label="Ask to My AI"
          className="group relative inline-flex h-14 flex-row-reverse items-center overflow-hidden rounded-full border border-[rgba(200,255,90,.3)] bg-[rgba(6,8,11,.92)] p-1.5 text-[var(--white)] shadow-[0_18px_55px_rgba(200,255,90,.14)] backdrop-blur-xl transition-[border-color,box-shadow] duration-500 hover:border-[rgba(200,255,90,.68)] hover:shadow-[0_20px_65px_rgba(200,255,90,.26)]"
        >
          <span className="relative grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[var(--acid)] to-[var(--cyan)] text-[var(--ink)] shadow-[0_0_20px_rgba(200,255,90,.3)]">
            <Bot aria-hidden="true" className="size-5" />
            <span className="absolute -right-0.5 -top-0.5 flex size-3">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-65" />
              <span className="relative inline-flex size-full rounded-full border-2 border-[var(--ink)] bg-emerald-500" />
            </span>
          </span>
          <span className="mono-type max-w-0 overflow-hidden whitespace-nowrap text-[10px] font-black uppercase tracking-[0.15em] text-[var(--acid)] opacity-0 transition-all duration-500 group-hover:max-w-[10rem] group-hover:pl-3 group-hover:pr-2 group-hover:opacity-100 group-focus-visible:max-w-[10rem] group-focus-visible:pl-3 group-focus-visible:pr-2 group-focus-visible:opacity-100">
            Ask to My AI
          </span>
        </motion.button>
      </div>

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
