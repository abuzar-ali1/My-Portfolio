"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowUpRight,
  Image as ImageIcon,
  X,
} from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { TIMELINE } from "../Data/data";
import { cn } from "@/lib/utils";

type Evidence = {
  src: StaticImageData;
  alt: string;
  title: string;
};

const typeStyles = {
  education: {
    accent: "var(--acid)",
    label: "text-[var(--acid)] border-[rgba(200,255,90,.24)] bg-[rgba(200,255,90,.08)]",
    icon: "bg-[var(--acid)] text-[var(--ink)]",
  },
  certification: {
    accent: "var(--cyan)",
    label: "text-[var(--cyan)] border-[rgba(99,230,255,.24)] bg-[rgba(99,230,255,.08)]",
    icon: "bg-[var(--cyan)] text-[var(--ink)]",
  },
  achievement: {
    accent: "var(--violet)",
    label: "text-[var(--violet)] border-[rgba(167,139,250,.28)] bg-[rgba(167,139,250,.09)]",
    icon: "bg-[var(--violet)] text-[var(--ink)]",
  },
} as const;

export default function Background() {
  const [selectedEvidence, setSelectedEvidence] = useState<Evidence | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.78", "end 0.32"],
  });
  const timelineProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    mass: 0.35,
  });

  const closeLightbox = useCallback(() => setSelectedEvidence(null), []);

  useEffect(() => {
    if (!selectedEvidence) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [closeLightbox, selectedEvidence]);

  return (
    <section
      id="background"
      aria-labelledby="background-title"
      className="relative isolate overflow-hidden bg-[var(--ink)] py-24 sm:py-32"
    >
      <div className="grid-field pointer-events-none absolute inset-0 -z-20 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-40 top-48 -z-10 h-96 w-96 rounded-full bg-[rgba(99,230,255,.08)] blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 bottom-32 -z-10 h-[30rem] w-[30rem] rounded-full bg-[rgba(167,139,250,.08)] blur-[130px]"
        aria-hidden="true"
      />

      <div className="site-container">
        <motion.header
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 grid gap-8 border-b border-white/10 pb-12 lg:mb-24 lg:grid-cols-[1fr_22rem] lg:items-end"
        >
          <div>
            <p className="eyebrow mb-6 text-[var(--cyan)]">04 / field notes</p>
            <h2
              id="background-title"
              className="display-type max-w-4xl text-balance text-[clamp(3.15rem,8vw,7.25rem)] leading-[.84] text-[var(--white)]"
            >
              Built through
              <span className="text-gradient block">practice.</span>
            </h2>
          </div>
          <p className="text-pretty text-base leading-7 text-[var(--muted)] sm:text-lg">
            A running log of the education, recognition, and hands-on milestones
            shaping how I think and build.
          </p>
        </motion.header>

        <div ref={timelineRef} className="relative">
          <div
            className="absolute bottom-0 left-[1.2rem] top-0 w-px bg-white/10 md:left-1/2"
            aria-hidden="true"
          />
          <motion.div
            className="absolute bottom-0 left-[1.2rem] top-0 w-px origin-top bg-gradient-to-b from-[var(--acid)] via-[var(--cyan)] to-[var(--violet)] md:left-1/2"
            style={{ scaleY: shouldReduceMotion ? 1 : timelineProgress }}
            aria-hidden="true"
          />

          <div className="space-y-10 md:space-y-16">
            {TIMELINE.map((item, index) => {
              const itemType = item.type as keyof typeof typeStyles;
              const style = typeStyles[itemType];
              const isLeft = index % 2 === 0;

              return (
                <motion.article
                  key={`${item.year}-${item.title}`}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 42, x: isLeft ? -18 : 18 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, x: 0 }}
                  viewport={{ once: true, amount: 0.28 }}
                  transition={{ duration: 0.65, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="relative grid md:grid-cols-2"
                >
                  <div
                    className={cn(
                      "ml-14 md:ml-0",
                      isLeft ? "md:pr-14 lg:pr-20" : "md:col-start-2 md:pl-14 lg:pl-20",
                    )}
                  >
                    <div className="glass-panel group relative overflow-hidden rounded-[1.75rem] p-6 transition-transform duration-500 hover:-translate-y-1 sm:p-8 lg:p-10">
                      <div
                        className="absolute inset-x-0 top-0 h-px opacity-80"
                        style={{ background: `linear-gradient(90deg, ${style.accent}, transparent 72%)` }}
                        aria-hidden="true"
                      />

                      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                        <span className={cn("mono-type rounded-full border px-3 py-1.5 text-[.62rem] font-bold uppercase tracking-[.18em]", style.label)}>
                          {item.type}
                        </span>
                        <span className="mono-type text-xs font-bold tracking-[.16em] text-white/50">
                          {item.year}
                        </span>
                      </div>

                      <h3 className="display-type text-balance text-2xl leading-tight text-[var(--white)] sm:text-3xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm font-semibold text-[var(--cyan)]/80">
                        {item.institution}
                      </p>

                      {item.description && (
                        <p className="mt-5 text-pretty text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
                          {item.description}
                        </p>
                      )}

                      {item.status && (
                        <p className="mono-type mt-5 inline-flex items-center gap-2 text-[.68rem] font-bold uppercase tracking-[.14em] text-[var(--acid)]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--acid)] shadow-[0_0_16px_var(--acid)]" aria-hidden="true" />
                          {item.status}
                        </p>
                      )}

                      {item.tags && (
                        <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${item.title} topics`}>
                          {item.tags.map((tag) => (
                            <li
                              key={tag}
                              className="mono-type rounded-full border border-white/10 bg-white/[.035] px-3 py-1.5 text-[.62rem] font-bold uppercase tracking-[.12em] text-white/60"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      )}

                      {item.type === "achievement" && item.images && (
                        <div className="mt-8 border-t border-white/10 pt-6">
                          <p className="mono-type mb-4 flex items-center gap-2 text-[.65rem] font-bold uppercase tracking-[.18em] text-white/50">
                            <ImageIcon className="h-3.5 w-3.5 text-[var(--violet)]" aria-hidden="true" />
                            Evidence archive
                          </p>
                          <div className="hide-scrollbar flex gap-3 overflow-x-auto pb-2">
                            {item.images.map((image: StaticImageData, imageIndex: number) => {
                              const imageAlt = `${item.title} evidence ${imageIndex + 1}`;
                              return (
                                <button
                                  key={image.src}
                                  type="button"
                                  onClick={() => setSelectedEvidence({ src: image, alt: imageAlt, title: item.title })}
                                  className="group/image relative h-24 w-36 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white/5"
                                  aria-label={`Open ${imageAlt}`}
                                >
                                  <Image
                                    src={image}
                                    alt={imageAlt}
                                    fill
                                    sizes="144px"
                                    className="object-cover opacity-70 grayscale transition duration-500 group-hover/image:scale-105 group-hover/image:opacity-100 group-hover/image:grayscale-0"
                                  />
                                  <span className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" aria-hidden="true" />
                                  <span className="mono-type absolute bottom-2 left-2 text-[.58rem] font-bold uppercase tracking-[.15em] text-white">
                                    Frame {String(imageIndex + 1).padStart(2, "0")}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div
                    className={cn(
                      "absolute left-[1.2rem] top-8 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-[5px] border-[var(--ink)] shadow-[0_0_0_1px_rgba(255,255,255,.12)] md:left-1/2",
                      style.icon,
                    )}
                    aria-hidden="true"
                  >
                    <item.icon className="h-4 w-4" />
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 flex flex-col gap-5 border-t border-white/10 pt-10 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-xl text-sm leading-6 text-[var(--muted)] sm:text-base">
            The milestones are useful context. The shipped work is the proof.
          </p>
          <a href="#projects" className="cta-primary self-start sm:self-auto">
            Review selected work
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedEvidence && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="evidence-lightbox-title"
            aria-describedby="evidence-lightbox-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-[rgba(6,8,11,.92)] p-3 backdrop-blur-xl sm:p-6"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeLightbox();
            }}
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel flex h-[78dvh] max-h-[48rem] w-full max-w-5xl flex-col overflow-hidden rounded-[1.5rem] sm:rounded-[2rem]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7 sm:py-5">
                <div>
                  <p className="eyebrow mb-2 text-[var(--violet)]">Archive frame</p>
                  <h3 id="evidence-lightbox-title" className="text-lg font-bold text-[var(--white)] sm:text-xl">
                    {selectedEvidence.title}
                  </h3>
                  <p id="evidence-lightbox-description" className="mt-1 text-sm text-[var(--muted)]">
                    Enlarged documentary image. Press Escape to close.
                  </p>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[.06] text-white transition hover:border-[var(--acid)] hover:text-[var(--acid)]"
                  aria-label="Close evidence viewer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <div className="relative flex-1 bg-black/25">
                <Image
                  src={selectedEvidence.src}
                  alt={selectedEvidence.alt}
                  fill
                  sizes="(max-width: 768px) calc(100vw - 1.5rem), 1024px"
                  className="object-contain p-3 sm:p-6"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
