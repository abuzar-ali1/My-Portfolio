"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Layout,
} from "lucide-react";
import { PROJECTS } from "../Data/data";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const ACCENTS = ["var(--acid)", "var(--cyan)", "var(--violet)"];

export default function ProjectGrid() {
  const reduceMotion = useReducedMotion();
  const showcase = PROJECTS.slice(0, 3);
  const archive = PROJECTS.slice(3);
  const revealInitial = reduceMotion ? false : { opacity: 0, y: 42 };
  const revealTarget = reduceMotion ? undefined : { opacity: 1, y: 0 };

  return (
    <section
      id="projects"
      className="relative isolate overflow-clip bg-[var(--ink)] py-24 text-[var(--white)] sm:py-32 lg:py-40"
    >
      <div aria-hidden="true" className="grid-field absolute inset-0 -z-20 opacity-50" />
      <div
        aria-hidden="true"
        className="absolute -left-48 top-56 -z-10 h-[28rem] w-[28rem] rounded-full bg-[var(--cyan)] opacity-[0.07] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-52 top-[42rem] -z-10 h-[32rem] w-[32rem] rounded-full bg-[var(--acid)] opacity-[0.06] blur-[130px]"
      />

      <div className="site-container">
        <motion.header
          initial={revealInitial}
          whileInView={revealTarget}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="mb-16 grid gap-10 border-b border-white/10 pb-12 lg:mb-24 lg:grid-cols-[1fr_24rem] lg:items-end"
        >
          <div>
            <span className="eyebrow mb-7 text-[var(--acid)]">
              02 / Selected work
            </span>
            <h2 className="display-type max-w-5xl text-balance text-[clamp(3.6rem,8.7vw,8.5rem)] leading-[0.84]">
              Systems built to
              <span className="text-gradient block">do real work.</span>
            </h2>
          </div>

          <div className="lg:pb-2">
            <p className="text-pretty text-base leading-7 text-[var(--muted)] sm:text-lg">
              Full-stack products spanning AI intelligence, developer tools,
              commerce, and real-time data—designed from interface to API.
            </p>
            <div className="mono-type mt-7 flex items-center gap-3 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white/55">
              <span className="h-2 w-2 rounded-full bg-[var(--acid)] shadow-[0_0_18px_var(--acid)]" />
              {PROJECTS.length} live builds / open source
            </div>
          </div>
        </motion.header>

        <div className="space-y-8 lg:space-y-12">
          {showcase.map((project, index) => {
            const accent = ACCENTS[index % ACCENTS.length];
            const imageFirst = index % 2 === 1;

            return (
              <motion.article
                key={project.id}
                initial={revealInitial}
                whileInView={revealTarget}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.8, ease: EASE }}
                style={
                  {
                    top: `${96 + index * 18}px`,
                    "--accent": accent,
                  } as React.CSSProperties
                }
                className="project-glow group relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-[var(--ink-soft)] shadow-[0_34px_100px_rgba(0,0,0,0.42)] lg:sticky lg:min-h-[40rem]"
              >
                <div className="grid h-full lg:min-h-[40rem] lg:grid-cols-[0.86fr_1.14fr]">
                  <div
                    className={`flex flex-col justify-between p-7 sm:p-10 lg:p-12 ${
                      imageFirst ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div>
                      <div className="mb-12 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span
                            className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--ink)]"
                            style={{ backgroundColor: accent }}
                          >
                            <project.icon aria-hidden="true" className="h-5 w-5" />
                          </span>
                          <span className="mono-type text-[0.65rem] font-bold uppercase tracking-[0.18em] text-white/45">
                            Case study
                          </span>
                        </div>
                        <span
                          className="display-type text-5xl leading-none opacity-80"
                          style={{ color: accent }}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className="display-type max-w-xl text-balance text-4xl leading-[0.96] text-white sm:text-5xl">
                        {project.title}
                      </h3>
                      <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-[var(--muted)] sm:text-lg">
                        {project.description}
                      </p>

                      <ul
                        aria-label={`${project.title} technology stack`}
                        className="mt-8 flex flex-wrap gap-2"
                      >
                        {project.tech.map((technology) => (
                          <li
                            key={technology}
                            className="mono-type rounded-full border border-white/10 bg-white/[0.035] px-3 py-2 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-white/65"
                          >
                            {technology}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-10 flex flex-wrap gap-3">
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cta-primary"
                        aria-label={`Open live demo of ${project.title} in a new tab`}
                      >
                        Live build
                        <ExternalLink aria-hidden="true" className="h-4 w-4" />
                      </a>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cta-secondary"
                        aria-label={`View source code for ${project.title} on GitHub`}
                      >
                        <Github aria-hidden="true" className="h-4 w-4" />
                        Source
                      </a>
                    </div>
                  </div>

                  <div
                    className={`relative min-h-[22rem] overflow-hidden border-white/10 bg-black sm:min-h-[30rem] lg:min-h-full ${
                      imageFirst
                        ? "border-b lg:order-1 lg:border-b-0 lg:border-r"
                        : "border-t lg:order-2 lg:border-l lg:border-t-0"
                    }`}
                  >
                    <div className="absolute inset-x-4 top-4 z-10 flex h-10 items-center justify-between rounded-xl border border-white/10 bg-black/65 px-4 backdrop-blur-md sm:inset-x-6 sm:top-6">
                      <div aria-hidden="true" className="flex gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-white/25" />
                        <span className="h-2 w-2 rounded-full bg-white/15" />
                        <span className="h-2 w-2 rounded-full bg-white/10" />
                      </div>
                      <span className="mono-type max-w-[62%] truncate text-[0.58rem] uppercase tracking-[0.14em] text-white/50">
                        {project.liveLink.replace(/^https?:\/\//, "")}
                      </span>
                    </div>

                    <Image
                      src={project.image}
                      alt={`${project.title} application interface`}
                      fill
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-px opacity-80"
                      style={{ backgroundColor: accent }}
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-24 sm:mt-32">
          <motion.div
            initial={revealInitial}
            whileInView={revealTarget}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="mb-9 flex flex-col gap-5 border-b border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <span className="eyebrow mb-4 text-[var(--cyan)]">The archive</span>
              <h3 className="display-type text-4xl text-white sm:text-5xl">
                More shipped interfaces.
              </h3>
            </div>
            <p className="max-w-md text-sm leading-6 text-[var(--muted)] sm:text-right">
              Experiments across commerce, collaboration, and live data—all
              available to inspect and use.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {archive.map((project, index) => (
              <motion.article
                key={project.id}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 28, scale: 0.985 }
                }
                whileInView={
                  reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }
                }
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: reduceMotion ? 0 : index * 0.08,
                  ease: EASE,
                }}
                className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-[var(--panel)] transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-white/25"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-black">
                  <Image
                    src={project.image}
                    alt={`${project.title} application interface`}
                    fill
                    sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[var(--panel)] via-transparent to-transparent"
                  />
                  <span className="mono-type absolute left-5 top-5 rounded-full border border-white/15 bg-black/55 px-3 py-1.5 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-white/70 backdrop-blur-md">
                    0{index + 4}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[var(--cyan)]">
                      <project.icon aria-hidden="true" className="h-4 w-4" />
                    </div>
                    <div className="flex gap-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} source code on GitHub`}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-white/30 hover:text-white"
                      >
                        <Github aria-hidden="true" className="h-4 w-4" />
                      </a>
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live demo of ${project.title}`}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--acid)] text-[var(--ink)] transition-transform hover:rotate-6"
                      >
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </a>
                    </div>
                  </div>

                  <h4 className="display-type text-balance text-2xl leading-tight text-white">
                    {project.title}
                  </h4>
                  <p className="mt-4 flex-1 text-pretty text-sm leading-6 text-[var(--muted)]">
                    {project.description}
                  </p>
                  <ul
                    aria-label={`${project.title} technology stack`}
                    className="mono-type mt-7 flex flex-wrap gap-x-3 gap-y-2 border-t border-white/10 pt-5 text-[0.58rem] font-bold uppercase tracking-[0.13em] text-white/45"
                  >
                    {project.tech.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <motion.div
          initial={revealInitial}
          whileInView={revealTarget}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mt-20 flex flex-col gap-6 rounded-[2rem] border border-white/10 bg-white/[0.035] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10"
        >
          <div className="flex items-start gap-4">
            <Layout aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-[var(--acid)]" />
            <div>
              <p className="display-type text-2xl text-white sm:text-3xl">
                Want the complete build log?
              </p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Browse every repository or start a conversation about your next product.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 sm:justify-end">
            <a
              href="https://github.com/abuzar-ali1"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-secondary"
              aria-label="Browse all repositories on GitHub"
            >
              All repositories
              <Github aria-hidden="true" className="h-4 w-4" />
            </a>
            <a href="#contact" className="cta-primary">
              Start a project
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
