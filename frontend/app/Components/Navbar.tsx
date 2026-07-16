"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CONTACT_INFO, NAV_LINKS } from "../Data/data";

const DEFAULT_SECTION = "#about";
const SECTION_ACCENTS: Record<string, string> = {
  "#about": "#c8ff5a",
  "#projects": "#63e6ff",
  "#skills": "#a78bfa",
  "#background": "#f7b267",
  "#contact": "#ff8fab",
};

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState(DEFAULT_SECTION);
  const [scrollProgress, setScrollProgress] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const navbarRef = useRef<HTMLElement>(null);
  const navbarBarRef = useRef<HTMLDivElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const activeLinkRef = useRef(DEFAULT_SECTION);
  const isClickingRef = useRef(false);
  const scrollTargetRef = useRef<string | null>(null);
  const releaseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const compactScrollFrameRef = useRef<number | null>(null);

  const activeAccent = SECTION_ACCENTS[activeLink] ?? SECTION_ACCENTS[DEFAULT_SECTION];

  useEffect(() => {
    let frame = 0;

    const updateScrollState = () => {
      frame = 0;
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      setIsScrolled(window.scrollY > 24);
      setScrollProgress(totalHeight > 0 ? window.scrollY / totalHeight : 0);

      const navbarHeight = navbarBarRef.current?.getBoundingClientRect().height ?? 64;
      const focusLine = navbarHeight + Math.min(window.innerHeight * 0.28, 260);
      const sections = NAV_LINKS.map((link) => ({
        hash: link.href,
        element: document.getElementById(link.href.slice(1)),
      })).filter(
        (section): section is { hash: string; element: HTMLElement } =>
          Boolean(section.element),
      );

      if (!sections.length) return;

      if (isClickingRef.current && scrollTargetRef.current) {
        const target = sections.find(
          (section) => section.hash === scrollTargetRef.current,
        );
        const targetRect = target?.element.getBoundingClientRect();
        const targetReached =
          Boolean(targetRect && targetRect.top <= focusLine && targetRect.bottom > focusLine) ||
          (scrollTargetRef.current === DEFAULT_SECTION && window.scrollY < 32) ||
          (scrollTargetRef.current === NAV_LINKS.at(-1)?.href &&
            window.innerHeight + window.scrollY >=
              document.documentElement.scrollHeight - 4);

        if (!targetReached) return;
        isClickingRef.current = false;
        scrollTargetRef.current = null;
        if (releaseTimerRef.current) {
          clearTimeout(releaseTimerRef.current);
          releaseTimerRef.current = null;
        }
      }

      let nextHash = sections[0].hash;

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        nextHash = sections.at(-1)?.hash ?? nextHash;
      } else {
        for (const section of sections) {
          const bounds = section.element.getBoundingClientRect();
          if (bounds.top <= focusLine) nextHash = section.hash;
          if (bounds.top <= focusLine && bounds.bottom > focusLine) break;
        }
      }

      if (nextHash === activeLinkRef.current) return;

      activeLinkRef.current = nextHash;
      setActiveLink(nextHash);
      window.history.replaceState(null, "", nextHash);
    };

    const queueScrollUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScrollState);
    };

    frame = window.requestAnimationFrame(updateScrollState);
    window.addEventListener("scroll", queueScrollUpdate, { passive: true });
    window.addEventListener("resize", queueScrollUpdate);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queueScrollUpdate);
      window.removeEventListener("resize", queueScrollUpdate);
    };
  }, []);

  useEffect(() => {
    const setHashAsActive = () => {
      const hash = window.location.hash || DEFAULT_SECTION;
      if (!NAV_LINKS.some((link) => link.href === hash)) return;

      activeLinkRef.current = hash;
      window.requestAnimationFrame(() => setActiveLink(hash));
    };

    setHashAsActive();
    window.addEventListener("hashchange", setHashAsActive);

    return () => window.removeEventListener("hashchange", setHashAsActive);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const focusFrame = window.requestAnimationFrame(() => {
      mobileMenuRef.current
        ?.querySelector<HTMLElement>("a[href], button:not([disabled])")
        ?.focus();
    });

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileMenuOpen(false);
      mobileToggleRef.current?.focus();
    };

    document.addEventListener("keydown", handleEscape);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [mobileMenuOpen]);

  useEffect(
    () => () => {
      if (releaseTimerRef.current) clearTimeout(releaseTimerRef.current);
      if (compactScrollFrameRef.current) {
        window.cancelAnimationFrame(compactScrollFrameRef.current);
      }
    },
    [],
  );

  const scrollToSection = (href: string, targetId?: string) => {
    const target = document.getElementById(targetId ?? href.slice(1));
    if (!target) return;

    if (releaseTimerRef.current) clearTimeout(releaseTimerRef.current);

    isClickingRef.current = true;
    scrollTargetRef.current = href;
    activeLinkRef.current = href;
    setActiveLink(href);
    setMobileMenuOpen(false);

    const performScroll = () => {
      const navbarHeight =
        navbarBarRef.current?.getBoundingClientRect().height ?? 64;
      const top =
        target.getBoundingClientRect().top +
        window.scrollY -
        navbarHeight -
        24;

      window.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    };

    const isCompactViewport = window.matchMedia("(max-width: 1279px)").matches;

    if (isCompactViewport) {
      if (compactScrollFrameRef.current) {
        window.cancelAnimationFrame(compactScrollFrameRef.current);
      }
      compactScrollFrameRef.current = window.requestAnimationFrame(() => {
        compactScrollFrameRef.current = window.requestAnimationFrame(() => {
          compactScrollFrameRef.current = null;
          performScroll();
        });
      });
    } else {
      performScroll();
    }

    window.history.pushState(null, "", href);

    releaseTimerRef.current = setTimeout(() => {
      isClickingRef.current = false;
      scrollTargetRef.current = null;
      window.dispatchEvent(new Event("scroll"));
    }, prefersReducedMotion ? 80 : 1600);
  };

  const handleNavigation = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    scrollToSection(href);
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left transition-colors duration-500"
        style={{
          transform: `scaleX(${scrollProgress})`,
          backgroundColor: activeAccent,
          boxShadow: `0 0 18px ${activeAccent}99`,
        }}
      />

      <motion.nav
        ref={navbarRef}
        aria-label="Primary navigation"
        initial={prefersReducedMotion ? false : { opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed inset-x-0 top-3 z-[70] px-3 sm:top-4 sm:px-5"
      >
        <div
          className={cn(
            "site-container pointer-events-auto relative rounded-[1.25rem] border px-3 transition-[background-color,border-color,box-shadow] duration-500 sm:px-4",
            "bg-[rgba(6,8,11,.78)] backdrop-blur-2xl",
            isScrolled
              ? "border-white/14 shadow-[0_22px_70px_rgba(0,0,0,.42)]"
              : "border-white/9 shadow-[0_14px_48px_rgba(0,0,0,.24)]",
          )}
        >
          <div ref={navbarBarRef} className="flex h-16 items-center justify-between gap-3">
            <a
              href="#about"
              onClick={(event) => handleNavigation(event, "#about")}
              className="group flex min-w-0 items-center gap-3 rounded-xl"
              aria-label="Abuzar Ali, back to introduction"
            >
              <span
                className="relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-xl text-[var(--ink)] shadow-[0_0_30px_rgba(200,255,90,.2)] transition-colors duration-500"
                style={{ backgroundColor: activeAccent }}
              >
                <Sparkles aria-hidden="true" className="size-4" />
                <span className="absolute inset-x-0 bottom-0 h-px bg-black/20" />
              </span>
              <span className="min-w-0">
                <span className="display-type block truncate text-base leading-none text-[var(--white)] sm:text-lg">
                  Abuzar Ali
                </span>
                <span className="mono-type mt-1 block truncate text-[8px] font-bold uppercase tracking-[0.2em] text-[var(--muted)] sm:text-[9px]">
                  Full-stack engineer
                </span>
              </span>
            </a>

            <div className="hidden items-center gap-1 rounded-full border border-white/8 bg-white/[.035] p-1 xl:flex">
              {NAV_LINKS.map((link) => {
                const isActive = activeLink === link.href;
                const linkAccent = SECTION_ACCENTS[link.href] ?? activeAccent;

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(event) => handleNavigation(event, link.href)}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "group relative isolate overflow-hidden rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors",
                      isActive
                        ? "text-[var(--ink)]"
                        : "text-[var(--muted)] hover:text-[var(--ink)]",
                    )}
                    style={isActive ? { color: "#06080b" } : undefined}
                  >
                    {!isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        style={{ backgroundColor: linkAccent }}
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="active-navigation-pill"
                        className="absolute inset-0 -z-10 rounded-full transition-colors duration-500"
                        style={{ backgroundColor: activeAccent }}
                        transition={{ type: "spring", stiffness: 430, damping: 34 }}
                      />
                    )}
                    {link.name}
                  </a>
                );
              })}
            </div>

            <div className="hidden items-center gap-2 xl:flex">
              <a
                href={CONTACT_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Abuzar's GitHub profile"
                className="grid size-9 place-items-center rounded-full border border-white/10 text-[var(--muted)] transition hover:border-white/20 hover:bg-white/[.06] hover:text-[var(--white)]"
              >
                <Github aria-hidden="true" className="size-4" />
              </a>
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Abuzar's LinkedIn profile"
                className="grid size-9 place-items-center rounded-full border border-white/10 text-[var(--muted)] transition hover:border-white/20 hover:bg-white/[.06] hover:text-[var(--white)]"
              >
                <Linkedin aria-hidden="true" className="size-4" />
              </a>
              <a
                href="#contact"
                onClick={(event) => handleNavigation(event, "#contact")}
                className="ml-1 inline-flex h-10 items-center gap-2 rounded-full px-4 text-[11px] font-black uppercase tracking-[0.08em] text-black transition hover:-translate-y-0.5"
                style={{
                  backgroundColor: activeAccent,
                  color: "#000000",
                  boxShadow: `0 12px 34px ${activeAccent}22`,
                }}
              >
                Start a project
                <ArrowUpRight aria-hidden="true" className="size-3.5 text-black" />
              </a>
            </div>

            <div className="flex shrink-0 items-center gap-2 xl:hidden">
              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection("#contact", "contact-form");
                }}
                aria-label="Start a project and go to the contact form"
                aria-current={activeLink === "#contact" ? "location" : undefined}
                className="inline-flex h-10 min-w-10 items-center justify-center gap-2 rounded-xl px-3 text-[10px] font-black uppercase tracking-[0.06em] text-black transition-transform active:scale-95 sm:rounded-full sm:px-4"
                style={{ backgroundColor: activeAccent, color: "#000000" }}
              >
                <span className="hidden sm:inline">Start a project</span>
                <ArrowUpRight aria-hidden="true" className="size-3.5 text-black" />
              </a>

              <button
                ref={mobileToggleRef}
                type="button"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-site-menu"
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                onClick={() => setMobileMenuOpen((open) => !open)}
                className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[.04] text-[var(--white)] transition hover:bg-white/[.08]"
              >
                {mobileMenuOpen ? (
                  <X aria-hidden="true" className="size-5" />
                ) : (
                  <Menu aria-hidden="true" className="size-5" />
                )}
              </button>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {mobileMenuOpen && (
              <motion.div
                id="mobile-site-menu"
                ref={mobileMenuRef}
                initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden xl:hidden"
              >
                <div className="border-t border-white/8 pb-3 pt-3">
                  <div className="grid gap-1">
                    {NAV_LINKS.map((link, index) => {
                      const isActive = activeLink === link.href;
                      const linkAccent = SECTION_ACCENTS[link.href] ?? activeAccent;

                      return (
                        <a
                          key={link.name}
                          href={link.href}
                          onClick={(event) => handleNavigation(event, link.href)}
                          aria-current={isActive ? "location" : undefined}
                          className={cn(
                            "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-bold transition-colors duration-300",
                            isActive
                              ? "text-[var(--ink)]"
                              : "text-[var(--muted)] hover:bg-white/[.05] hover:text-[var(--white)]",
                          )}
                          style={
                            isActive
                              ? { backgroundColor: linkAccent, color: "#06080b" }
                              : undefined
                          }
                        >
                          <span>{link.name}</span>
                          <span className="mono-type text-[10px] opacity-60">
                            0{index + 1}
                          </span>
                        </a>
                      );
                    })}
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-white/8 px-1 pt-3">
                    <div className="flex items-center gap-2">
                      <a
                        href={CONTACT_INFO.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open Abuzar's GitHub profile"
                        className="grid size-10 place-items-center rounded-xl border border-white/10 text-[var(--muted)]"
                      >
                        <Github aria-hidden="true" className="size-4" />
                      </a>
                      <a
                        href={CONTACT_INFO.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open Abuzar's LinkedIn profile"
                        className="grid size-10 place-items-center rounded-xl border border-white/10 text-[var(--muted)]"
                      >
                        <Linkedin aria-hidden="true" className="size-4" />
                      </a>
                    </div>
                    <a
                      href="#contact"
                      onClick={(event) => {
                        event.preventDefault();
                        scrollToSection("#contact", "contact-form");
                      }}
                      className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-[11px] font-black uppercase tracking-[0.08em] text-[var(--ink)] transition-colors duration-500"
                      style={{ backgroundColor: activeAccent, color: "#000000" }}
                    >
                      Start a project
                      <ArrowUpRight aria-hidden="true" className="size-3.5 text-black" />
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>
    </>
  );
}
