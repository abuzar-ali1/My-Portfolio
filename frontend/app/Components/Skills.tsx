"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Database,
  Sparkles,
  Terminal,
  type LucideIcon,
} from "lucide-react";

type Tier = "Proficient" | "Building" | "Learning";

interface Skill {
  name: string;
  tier: Tier;
  note: string;
}

interface Category {
  id: string;
  label: string;
  icon: LucideIcon;
  description: string;
  skills: Skill[];
}

const CATEGORIES: Category[] = [
  {
    id: "frontend",
    label: "Frontend",
    icon: Code2,
    description:
      "Core expertise in modern interfaces and responsive architecture.",
    skills: [
      { name: "React.js", tier: "Proficient", note: "Primary Framework" },
      { name: "Next.js", tier: "Proficient", note: "SaaS Architecture" },
      { name: "Tailwind CSS", tier: "Proficient", note: "Design Systems" },
      { name: "JavaScript", tier: "Proficient", note: "ES6+ Logic" },
      { name: "TypeScript", tier: "Building", note: "Type-Safe Dev" },
      { name: "Redux", tier: "Building", note: "State Management" },
      { name: "Framer Motion", tier: "Building", note: "Interaction Design" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    icon: Database,
    description: "Server-side logic with a focus on Python and API design.",
    skills: [
      { name: "Django", tier: "Building", note: "Scalable Backends" },
      { name: "Python", tier: "Building", note: "Core Language" },
      { name: "Django REST", tier: "Building", note: "API Engineering" },
      { name: "REST APIs", tier: "Proficient", note: "Architecture" },
      { name: "PostgreSQL", tier: "Learning", note: "Database Design" },
    ],
  },
  {
    id: "ai",
    label: "AI Systems",
    icon: Sparkles,
    description: "Integrating LLMs and intelligent agents into web products.",
    skills: [
      { name: "Groq API", tier: "Building", note: "Inference Speed" },
      { name: "Llama (LLM)", tier: "Building", note: "Prompt Design" },
      { name: "HuggingFace", tier: "Learning", note: "Model Integration" },
      { name: "LangChain", tier: "Learning", note: "Agentic Chains" },
    ],
  },
  {
    id: "tools",
    label: "Workflow",
    icon: Terminal,
    description:
      "Industry-standard tools for deployment and version control.",
    skills: [
      { name: "Git & GitHub", tier: "Proficient", note: "Version Control" },
      { name: "Vercel", tier: "Proficient", note: "Cloud Deployment" },
      { name: "Postman", tier: "Building", note: "API Testing" },
      { name: "VS Code", tier: "Proficient", note: "Primary IDE" },
    ],
  },
];

const ADDITIONAL = [
  "Responsive Design",
  "Git Workflow",
  "Component Architecture",
  "Web Performance",
  "API Integration",
  "SEO Basics",
  "Accessibility",
];

const TIER_STYLE: Record<Tier, { dot: string; detail: string }> = {
  Proficient: {
    dot: "bg-[var(--acid)] shadow-[0_0_14px_var(--acid)]",
    detail: "Applied in production builds",
  },
  Building: {
    dot: "bg-[var(--cyan)] shadow-[0_0_14px_var(--cyan)]",
    detail: "Used in active projects",
  },
  Learning: {
    dot: "bg-[var(--violet)] shadow-[0_0_14px_var(--violet)]",
    detail: "On the research path",
  },
};

const CATEGORY_ACCENTS = [
  "var(--acid)",
  "var(--cyan)",
  "var(--violet)",
  "var(--acid)",
];

const CARD_SPANS = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Skills() {
  const reduceMotion = useReducedMotion();
  const allSkillNames = CATEGORIES.flatMap((category) =>
    category.skills.map((skill) => skill.name),
  );
  const totalSkills = allSkillNames.length;
  const revealInitial = reduceMotion ? false : { opacity: 0, y: 36 };
  const revealTarget = reduceMotion ? undefined : { opacity: 1, y: 0 };

  return (
    <section
      id="skills"
      className="relative isolate overflow-hidden bg-[var(--paper)] py-24 text-[var(--ink)] sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="grid-field-dark absolute inset-0 -z-20 opacity-75"
      />
      <div
        aria-hidden="true"
        className="absolute -right-40 top-28 -z-10 h-96 w-96 rounded-full bg-[var(--cyan)] opacity-[0.16] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="absolute -left-44 bottom-40 -z-10 h-[28rem] w-[28rem] rounded-full bg-[var(--acid)] opacity-[0.14] blur-[130px]"
      />

      <div className="site-container">
        <motion.header
          initial={revealInitial}
          whileInView={revealTarget}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="grid gap-12 lg:grid-cols-[1fr_25rem] lg:items-end"
        >
          <div>
            <span className="eyebrow mb-7 text-[var(--ink)]/60">
              03 / Capability map
            </span>
            <h2 className="display-type max-w-5xl text-balance text-[clamp(3.6rem,8.7vw,8.5rem)] leading-[0.84]">
              A stack with
              <span className="text-gradient-dark block">serious range.</span>
            </h2>
          </div>

          <div className="lg:pb-2">
            <p className="text-pretty text-base leading-7 text-black/60 sm:text-lg">
              No arbitrary percentage meters. Every technology is grouped by
              how it is used: shipped, actively building, or deliberately
              learning.
            </p>

            <dl className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10">
              <div className="bg-[var(--paper)] p-4">
                <dt className="mono-type text-[0.58rem] font-bold uppercase tracking-[0.16em] text-black/45">
                  Capability lanes
                </dt>
                <dd className="display-type mt-1 text-3xl">
                  {CATEGORIES.length.toString().padStart(2, "0")}
                </dd>
              </div>
              <div className="bg-[var(--paper)] p-4">
                <dt className="mono-type text-[0.58rem] font-bold uppercase tracking-[0.16em] text-black/45">
                  Technologies
                </dt>
                <dd className="display-type mt-1 text-3xl">
                  {totalSkills.toString().padStart(2, "0")}
                </dd>
              </div>
            </dl>
          </div>
        </motion.header>

        <div className="my-14 overflow-hidden border-y border-black/10 py-5 sm:my-20">
          <div
            aria-hidden="true"
            className="marquee-track flex items-center gap-10 pr-10"
          >
            {[...allSkillNames, ...allSkillNames].map((skill, index) => (
              <span
                key={`${skill}-${index}`}
                className="display-type flex shrink-0 items-center gap-10 text-xl text-black/75 sm:text-2xl"
              >
                {skill}
                <span className="h-2 w-2 rounded-full bg-[var(--acid)] ring-4 ring-black/[0.04]" />
              </span>
            ))}
          </div>
        </div>

        <div className="mb-8 flex flex-col gap-6 border-b border-black/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mono-type text-[0.64rem] font-bold uppercase tracking-[0.18em] text-black/45">
              Four connected disciplines
            </p>
            <h3 className="display-type mt-3 text-4xl sm:text-5xl">
              How the work gets built.
            </h3>
          </div>

          <ul
            aria-label="Skill experience level legend"
            className="flex flex-wrap gap-x-5 gap-y-3"
          >
            {(Object.keys(TIER_STYLE) as Tier[]).map((tier) => (
              <li
                key={tier}
                className="mono-type flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-black/55"
                title={TIER_STYLE[tier].detail}
              >
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${TIER_STYLE[tier].dot}`}
                />
                {tier}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {CATEGORIES.map((category, categoryIndex) => {
            const accent = CATEGORY_ACCENTS[categoryIndex];

            return (
              <motion.article
                key={category.id}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 32, scale: 0.985 }
                }
                whileInView={
                  reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }
                }
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.65,
                  delay: reduceMotion ? 0 : categoryIndex * 0.07,
                  ease: EASE,
                }}
                style={{ "--accent": accent } as React.CSSProperties}
                className={`${CARD_SPANS[categoryIndex]} group relative isolate overflow-hidden rounded-[2rem] border border-black/10 bg-[var(--ink-soft)] p-7 text-white shadow-[0_24px_70px_rgba(6,8,11,0.14)] transition-transform duration-300 hover:-translate-y-1 sm:p-9`}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-[0.18] bg-[var(--accent)] transition-transform duration-500 group-hover:scale-x-100"
                />
                <div
                  aria-hidden="true"
                  className="absolute -right-16 -top-20 h-52 w-52 rounded-full bg-[var(--accent)] opacity-[0.055] blur-3xl transition-opacity duration-500 group-hover:opacity-[0.12]"
                />

                <div className="relative flex items-start justify-between gap-5">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--ink)]">
                      <category.icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="mono-type text-[0.58rem] font-bold uppercase tracking-[0.16em] text-white/40">
                        Lane {String(categoryIndex + 1).padStart(2, "0")}
                      </p>
                      <h4 className="display-type mt-1 text-3xl text-white">
                        {category.label}
                      </h4>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="display-type text-5xl leading-none text-[var(--accent)] opacity-20"
                  >
                    {String(category.skills.length).padStart(2, "0")}
                  </span>
                </div>

                <p className="relative mt-6 max-w-xl text-pretty text-sm leading-6 text-[var(--muted)] sm:text-base">
                  {category.description}
                </p>

                <ul className="relative mt-8 grid sm:grid-cols-2" aria-label={`${category.label} skills`}>
                  {category.skills.map((skill) => {
                    const tierStyle = TIER_STYLE[skill.tier];

                    return (
                      <li
                        key={skill.name}
                        className="border-t border-white/10 py-4 sm:odd:pr-5 sm:even:border-l sm:even:pl-5"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-bold text-white/90">
                            {skill.name}
                          </span>
                          <span
                            className={`h-2 w-2 shrink-0 rounded-full ${tierStyle.dot}`}
                            aria-label={skill.tier}
                            title={`${skill.tier}: ${tierStyle.detail}`}
                          />
                        </div>
                        <p className="mono-type mt-1.5 text-[0.58rem] font-bold uppercase tracking-[0.13em] text-white/35">
                          {skill.note}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={revealInitial}
          whileInView={revealTarget}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mt-16 grid gap-8 rounded-[2rem] border border-black/10 bg-white/45 p-7 backdrop-blur-sm sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center"
        >
          <div>
            <p className="display-type text-3xl sm:text-4xl">
              Craft beyond the framework list.
            </p>
            <p className="mt-3 max-w-2xl text-pretty text-sm leading-6 text-black/55 sm:text-base">
              Performance, accessibility, architecture, and thoughtful delivery
              stay part of the work from the first component to production.
            </p>
            <ul
              aria-label="Additional engineering capabilities"
              className="mt-6 flex flex-wrap gap-2"
            >
              {ADDITIONAL.map((capability) => (
                <li
                  key={capability}
                  className="mono-type rounded-full border border-black/10 bg-[var(--paper)] px-3 py-2 text-[0.58rem] font-bold uppercase tracking-[0.12em] text-black/55"
                >
                  {capability}
                </li>
              ))}
            </ul>
          </div>

          <a href="#projects" className="cta-primary justify-self-start lg:justify-self-end">
            See the stack in action
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
