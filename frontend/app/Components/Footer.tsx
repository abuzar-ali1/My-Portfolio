"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Twitter,
} from "lucide-react";
import { CONTACT_INFO, NAV_LINKS } from "../Data/data";

const SOCIAL_LINKS = [
  { label: "GitHub", href: CONTACT_INFO.github, icon: Github },
  { label: "LinkedIn", href: CONTACT_INFO.linkedin, icon: Linkedin },
  { label: "X / Twitter", href: CONTACT_INFO.twitter, icon: Twitter },
];

export default function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const currentYear = new Date().getUTCFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[var(--ink)] text-[var(--white)]">
      <div
        aria-hidden="true"
        className="absolute -right-32 top-0 size-[30rem] rounded-full bg-[var(--cyan)]/[.055] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="absolute -left-20 bottom-0 size-[22rem] rounded-full bg-[var(--acid)]/[.045] blur-[110px]"
      />

      <div className="site-container relative py-16 sm:py-20 lg:py-24">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1.4fr_.6fr] lg:items-end lg:gap-20 lg:pb-20"
        >
          <div>
            <span className="eyebrow text-[var(--acid)]">Open to thoughtful work</span>
            <h2 className="display-type mt-6 max-w-4xl text-balance text-[clamp(2.7rem,7vw,6.9rem)] leading-[.88] text-[var(--white)]">
              Have an idea worth
              <span className="text-gradient block">making memorable?</span>
            </h2>
          </div>

          <div className="lg:pb-2">
            <p className="max-w-md text-pretty text-sm leading-7 text-[var(--muted)] sm:text-base">
              I design and engineer fast, expressive web products across React,
              Next.js, Django, and applied AI.
            </p>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="cta-primary mt-7"
            >
              <Mail aria-hidden="true" className="size-4" />
              Start a conversation
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </motion.div>

        <div className="grid gap-12 py-12 sm:grid-cols-2 lg:grid-cols-[1.1fr_.9fr_.9fr] lg:gap-16 lg:py-16">
          <div>
            <a
              href="#about"
              className="inline-flex items-center gap-3 rounded-xl"
              aria-label="Abuzar Ali, back to introduction"
            >
              <span className="grid size-10 place-items-center rounded-xl bg-[var(--acid)] text-[var(--ink)]">
                <Sparkles aria-hidden="true" className="size-4" />
              </span>
              <span>
                <span className="display-type block text-xl leading-none">
                  Abuzar Ali
                </span>
                <span className="mono-type mt-1.5 block text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--muted)]">
                  Lahore · available worldwide
                </span>
              </span>
            </a>
            <p className="mt-6 max-w-sm text-sm leading-7 text-[var(--muted)]">
              Full-stack engineer turning complex systems into clear,
              high-performance digital experiences.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="mono-type mb-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--muted)]">
              Explore
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-1">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-white/75 transition-colors hover:text-[var(--acid)]"
                  >
                    <span className="h-px w-0 bg-[var(--acid)] transition-all duration-300 group-hover:w-4" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mono-type mb-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--muted)]">
              Find me
            </p>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="text-sm font-semibold text-white/75 transition-colors hover:text-[var(--acid)]"
            >
              {CONTACT_INFO.email}
            </a>
            <div className="mt-6 flex items-center gap-2">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open Abuzar's ${label} profile`}
                  className="grid size-10 place-items-center rounded-full border border-white/10 text-[var(--muted)] transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[.06] hover:text-[var(--white)]"
                >
                  <Icon aria-hidden="true" className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-white/10 pt-7 text-[10px] font-bold uppercase tracking-[0.17em] text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p className="mono-type">
            © {currentYear} Abuzar Ali. Designed and built with intention.
          </p>
          <div className="flex items-center justify-between gap-6 sm:justify-end">
            <p className="mono-type">Next.js · Django · PostgreSQL</p>
            <a
              href="#about"
              aria-label="Back to the top of the page"
              className="grid size-10 place-items-center rounded-full border border-white/12 text-[var(--white)] transition hover:-translate-y-1 hover:border-[var(--acid)] hover:text-[var(--acid)]"
            >
              <ArrowUp aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
