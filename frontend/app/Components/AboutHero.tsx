"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Braces,
  Code2,
  MapPin,
  Sparkles,
} from "lucide-react";
import profilePic from "./../../public/Images/my_profile.png";
import { QUICK_STATS, roles } from "../Data/data";

const wordReveal = {
  hidden: { y: "115%", rotate: 2 },
  visible: (delay: number) => ({
    y: 0,
    rotate: 0,
    transition: { delay, duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export default function AboutHero() {
  const heroRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 130]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.78], [1, reduceMotion ? 1 : 0]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -80]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 1.06]);

  useEffect(() => {
    const interval = window.setInterval(
      () => setRoleIndex((current) => (current + 1) % roles.length),
      2800,
    );
    return () => window.clearInterval(interval);
  }, []);

  const ActiveRoleIcon = roles[roleIndex].icon;

  return (
    <section
      ref={heroRef}
      id="about"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[var(--ink)] pb-12 pt-28 sm:pt-32 lg:pb-16"
    >
      <div className="grid-field absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="orb absolute -left-32 top-[8%] h-80 w-80 rounded-full bg-[var(--violet)]/18 blur-[110px] sm:h-[28rem] sm:w-[28rem]"
        aria-hidden="true"
      />
      <div
        className="orb absolute -right-28 top-[18%] h-96 w-96 rounded-full bg-[var(--cyan)]/15 blur-[130px] [animation-delay:1.2s] sm:h-[36rem] sm:w-[36rem]"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[var(--ink)] to-transparent"
        aria-hidden="true"
      />

      <div className="site-container relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.12fr_.88fr] lg:gap-12 xl:gap-20">
          <motion.div style={{ y: copyY, opacity: copyOpacity }} className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7 }}
              className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-3"
            >
              <span className="eyebrow text-[var(--acid)]">Abuzar Ali</span>
              <span className="hidden h-1 w-1 rounded-full bg-white/25 sm:block" />
              <span className="mono-type flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.16em] text-white/48">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Available for select projects
              </span>
            </motion.div>

            <h1 className="display-type text-balance text-[clamp(4.25rem,11vw,9.5rem)] leading-[.79] text-[var(--white)]">
              <span className="block overflow-hidden pb-[.08em]">
                <motion.span custom={0.12} variants={wordReveal} initial="hidden" animate="visible" className="block">
                  I build
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[.09em]">
                <motion.span custom={0.2} variants={wordReveal} initial="hidden" animate="visible" className="text-gradient block">
                  digital
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[.1em]">
                <motion.span custom={0.28} variants={wordReveal} initial="hidden" animate="visible" className="block">
                  products.
                </motion.span>
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.7 }}
              className="mt-8 grid gap-8 border-t border-white/10 pt-7 sm:grid-cols-[1fr_auto] sm:items-end"
            >
              <div>
                <p className="text-pretty max-w-xl text-base leading-7 text-white/58 sm:text-lg">
                  Full stack engineer turning complex ideas into fast, intuitive products—
                  from expressive React interfaces to reliable Django systems and practical AI.
                </p>
                <div className="mt-5 flex h-8 items-center gap-3 text-sm font-bold text-white/86">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/[.04] text-[var(--cyan)]">
                    <ActiveRoleIcon className="h-3.5 w-3.5" />
                  </span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={roles[roleIndex].title}
                      initial={{ y: 9, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -9, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                    >
                      {roles[roleIndex].title}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 sm:justify-end">
                <a href="#projects" className="cta-primary">
                  Explore work <ArrowDown className="h-4 w-4" />
                </a>
                <a href="#contact" className="cta-secondary" aria-label="Start a project with Abuzar">
                  Start a project <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, clipPath: "inset(18% 8% 18% 8% round 2rem)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 2rem)" }}
            transition={{ delay: 0.25, duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-[31rem] lg:ml-auto"
          >
            <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-[var(--cyan)]/20 via-transparent to-[var(--acid)]/15 blur-2xl" aria-hidden="true" />

            <motion.div
              style={{ y: portraitY }}
              className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/12 bg-[#0e2530] shadow-[0_35px_110px_rgba(0,0,0,.48)]"
            >
              <motion.div style={{ scale: portraitScale }} className="absolute inset-0">
                <Image
                  src={profilePic}
                  alt="Portrait of Abuzar Ali"
                  fill
                  priority
                  sizes="(max-width: 1024px) 88vw, 38vw"
                  className="object-cover object-center saturate-[.86] contrast-[1.04]"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#06080b] via-transparent to-[#63e6ff]/[.06]" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <div className="glass-panel flex items-end justify-between gap-5 rounded-2xl p-4 sm:p-5">
                  <div>
                    <p className="mono-type mb-1 text-[9px] font-bold uppercase tracking-[.2em] text-[var(--acid)]">Current focus</p>
                    <p className="text-lg font-black tracking-tight text-white">AI-native web products</p>
                  </div>
                  <Code2 className="h-5 w-5 shrink-0 text-[var(--cyan)]" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="glass-panel float-slow absolute -right-3 top-8 flex items-center gap-3 rounded-2xl px-4 py-3 sm:-right-8"
            >
              <MapPin className="h-4 w-4 text-[var(--acid)]" />
              <div>
                <p className="mono-type text-[8px] uppercase tracking-[.18em] text-white/42">Based in</p>
                <p className="text-xs font-bold text-white">Lahore, Pakistan</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.12, duration: 0.6 }}
              className="glass-panel absolute -left-3 bottom-[28%] flex items-center gap-2 rounded-full px-4 py-2.5 sm:-left-10"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--cyan)]" />
              <span className="mono-type text-[9px] font-bold uppercase tracking-[.12em] text-white/78">Code × Design</span>
            </motion.div>

            <div className="spin-slow absolute -bottom-7 -right-4 grid h-20 w-20 place-items-center rounded-full border border-dashed border-white/20 bg-[var(--ink)] sm:-right-9 sm:h-24 sm:w-24">
              <Braces className="h-6 w-6 text-[var(--acid)]" />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
          className="mt-16 grid grid-cols-3 border-y border-white/10 lg:mt-20 lg:max-w-3xl"
        >
          {QUICK_STATS.map((stat, index) => (
            <div key={stat.label} className={`py-5 ${index > 0 ? "border-l border-white/10 pl-5 sm:pl-8" : "pr-4"}`}>
              <p className="display-type text-2xl tracking-[-.04em] text-white sm:text-3xl">{stat.value}</p>
              <p className="mono-type mt-1 text-[8px] font-bold uppercase tracking-[.14em] text-white/38 sm:text-[9px]">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
