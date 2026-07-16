"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Twitter,
} from "lucide-react";
import emailjs from "@emailjs/browser";
import { CONTACT_INFO } from "../Data/data";

type ContactForm = {
  name: string;
  email: string;
  message: string;
};

type ContactField = keyof ContactForm;

const initialForm: ContactForm = {
  name: "",
  email: "",
  message: "",
};

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: CONTACT_INFO.email,
    href: `mailto:${CONTACT_INFO.email}`,
    external: false,
  },
  {
    icon: Phone,
    label: "WhatsApp",
    value: CONTACT_INFO.phone,
    href: `https://wa.me/${CONTACT_INFO.phone.replace(/\D/g, "")}`,
    external: true,
  },
  {
    icon: MapPin,
    label: "Based in",
    value: CONTACT_INFO.location,
    href: null,
    external: false,
  },
] as const;

const socialLinks = [
  { icon: Github, href: CONTACT_INFO.github, label: "GitHub" },
  { icon: Linkedin, href: CONTACT_INFO.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: CONTACT_INFO.twitter, label: "X / Twitter" },
] as const;

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const successTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState<ContactForm>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (publicKey) emailjs.init({ publicKey, blockHeadless: true });

    return () => {
      if (successTimerRef.current) clearTimeout(successTimerRef.current);
    };
  }, []);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const field = event.target.name as ContactField;
    setFormData((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setSubmitError(null);
    setIsSubmitted(false);

    if (Object.values(formData).some((value) => !value.trim())) {
      setSubmitError("Please complete every field before sending your note.");
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    const form = formRef.current;

    if (!serviceId || !templateId || !publicKey || !form) {
      setSubmitError("The message service is not configured. Please email me directly.");
      return;
    }

    setIsSubmitting(true);

    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      setFormData(initialForm);
      setIsSubmitted(true);

      if (successTimerRef.current) clearTimeout(successTimerRef.current);
      successTimerRef.current = setTimeout(() => setIsSubmitted(false), 6000);
    } catch {
      setSubmitError("The message could not be sent. Please try again or email me directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden bg-[var(--ink-soft)] py-24 sm:py-32"
    >
      <div className="grid-field pointer-events-none absolute inset-0 -z-20 opacity-45" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 top-10 -z-10 h-[34rem] w-[34rem] rounded-full bg-[rgba(200,255,90,.075)] blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-44 -left-32 -z-10 h-[30rem] w-[30rem] rounded-full bg-[rgba(99,230,255,.07)] blur-[130px]"
        aria-hidden="true"
      />

      <div className="site-container">
        <motion.header
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 grid gap-8 lg:mb-20 lg:grid-cols-[1fr_25rem] lg:items-end"
        >
          <div>
            <p className="eyebrow mb-6 text-[var(--acid)]">05 / open channel</p>
            <h2
              id="contact-title"
              className="display-type max-w-4xl text-balance text-[clamp(3.3rem,8.5vw,7.5rem)] leading-[.84] text-[var(--white)]"
            >
              Bring me the
              <span className="text-gradient block">hard problem.</span>
            </h2>
          </div>
          <div className="border-l border-[var(--acid)] pl-5">
            <p className="text-pretty text-base leading-7 text-[var(--muted)] sm:text-lg">
              Have a product to ship, an interface to sharpen, or an AI idea to
              test? Send the useful details and I’ll respond with a clear next step.
            </p>
          </div>
        </motion.header>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(20rem,.85fr)] lg:gap-8">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -30 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel relative overflow-hidden rounded-[1.75rem] p-5 sm:p-8 lg:rounded-[2.25rem] lg:p-10"
          >
            <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 bg-[radial-gradient(circle_at_top_right,rgba(99,230,255,.12),transparent_70%)]" aria-hidden="true" />

            <div className="relative mb-8 flex flex-col gap-4 border-b border-white/10 pb-7 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mono-type text-[.65rem] font-bold uppercase tracking-[.18em] text-[var(--cyan)]">
                  Project inquiry
                </p>
                <h3 className="display-type mt-2 text-3xl text-[var(--white)] sm:text-4xl">
                  Start the brief.
                </h3>
              </div>
              <p className="mono-type text-[.62rem] font-bold uppercase tracking-[.14em] text-white/40">
                Typical reply / 4 hours
              </p>
            </div>

            <div
              aria-live="polite"
              aria-atomic="true"
              className="relative min-h-0"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isSubmitted && (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, height: 0, y: -8 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -8 }}
                    className="mb-6 overflow-hidden"
                  >
                    <div className="flex items-start gap-3 rounded-2xl border border-[rgba(200,255,90,.25)] bg-[rgba(200,255,90,.08)] p-4 text-[var(--acid)]">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                      <p className="text-sm font-semibold leading-6">
                        Message sent. I’ll get back to you shortly.
                      </p>
                    </div>
                  </motion.div>
                )}
                {submitError && (
                  <motion.div
                    key="error"
                    role="alert"
                    initial={{ opacity: 0, height: 0, y: -8 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -8 }}
                    className="mb-6 overflow-hidden"
                  >
                    <div className="flex items-start gap-3 rounded-2xl border border-red-400/25 bg-red-400/[.08] p-4 text-red-300">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                      <p className="text-sm font-semibold leading-6">{submitError}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <form
              id="contact-form"
              ref={formRef}
              onSubmit={handleSubmit}
              aria-busy={isSubmitting}
              className="relative space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mono-type mb-2.5 block text-[.65rem] font-bold uppercase tracking-[.16em] text-white/55"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Jane Smith"
                    className="min-h-14 w-full rounded-2xl border border-white/10 bg-black/20 px-4 text-base text-[var(--white)] outline-none transition placeholder:text-white/25 focus:border-[var(--cyan)] focus:bg-black/30 focus:ring-4 focus:ring-[rgba(99,230,255,.08)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mono-type mb-2.5 block text-[.65rem] font-bold uppercase tracking-[.16em] text-white/55"
                  >
                    Work email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="jane@company.com"
                    className="min-h-14 w-full rounded-2xl border border-white/10 bg-black/20 px-4 text-base text-[var(--white)] outline-none transition placeholder:text-white/25 focus:border-[var(--cyan)] focus:bg-black/30 focus:ring-4 focus:ring-[rgba(99,230,255,.08)]"
                  />
                </div>
              </div>

              <div>
                <div className="mb-2.5 flex items-center justify-between gap-3">
                  <label
                    htmlFor="contact-message"
                    className="mono-type text-[.65rem] font-bold uppercase tracking-[.16em] text-white/55"
                  >
                    Project details
                  </label>
                  <span className="mono-type text-[.58rem] uppercase tracking-[.12em] text-white/25">
                    Scope · timeline · outcome
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={7}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me what you are building, where it is stuck, and what success should look like."
                  className="w-full resize-y rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-base leading-7 text-[var(--white)] outline-none transition placeholder:text-white/25 focus:border-[var(--cyan)] focus:bg-black/30 focus:ring-4 focus:ring-[rgba(99,230,255,.08)]"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="cta-primary w-full disabled:cursor-not-allowed disabled:opacity-55 sm:w-auto"
              >
                {isSubmitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )}
                {isSubmitting ? "Sending brief" : "Send project brief"}
              </button>
            </form>
          </motion.div>

          <motion.aside
            initial={shouldReduceMotion ? false : { opacity: 0, x: 30 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Direct contact options"
            className="flex flex-col gap-6"
          >
            <div className="overflow-hidden rounded-[1.75rem] border border-[rgba(200,255,90,.22)] bg-[var(--acid)] p-6 text-[var(--ink)] sm:p-8 lg:rounded-[2.25rem]">
              <div className="mb-12 flex items-center justify-between gap-4">
                <span className="mono-type text-[.63rem] font-black uppercase tracking-[.18em]">
                  Availability signal
                </span>
                <span className="relative flex h-3 w-3" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--ink)] opacity-35" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-[var(--ink)]" />
                </span>
              </div>
              <p className="display-type max-w-sm text-balance text-4xl leading-[.95] sm:text-5xl">
                Booking select projects.
              </p>
              <p className="mt-5 max-w-sm text-sm font-medium leading-6 text-black/65">
                Best fit: ambitious web products, thoughtful redesigns, and
                full-stack builds where interaction quality matters.
              </p>
            </div>

            <div className="glass-panel rounded-[1.75rem] p-3 sm:p-4 lg:rounded-[2.25rem]">
              <div className="divide-y divide-white/10">
                {channels.map((item, index) => {
                  const content = (
                    <>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[.045] text-[var(--cyan)] transition group-hover:border-[rgba(99,230,255,.35)] group-hover:bg-[rgba(99,230,255,.08)]">
                        <item.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="mono-type block text-[.58rem] font-bold uppercase tracking-[.16em] text-white/35">
                          {item.label}
                        </span>
                        <span className="mt-1 block break-words text-sm font-semibold text-[var(--white)] sm:text-base">
                          {item.value}
                        </span>
                      </span>
                      {item.href && <ArrowUpRight className="h-4 w-4 shrink-0 text-white/25 transition group-hover:text-[var(--acid)]" aria-hidden="true" />}
                    </>
                  );

                  const sharedClassName = "group flex items-center gap-4 rounded-2xl px-3 py-5 transition hover:bg-white/[.035] sm:px-4";
                  const animationProps = {
                    initial: shouldReduceMotion ? false : { opacity: 0, y: 12 },
                    whileInView: shouldReduceMotion ? undefined : { opacity: 1, y: 0 },
                    viewport: { once: true },
                    transition: { duration: 0.45, delay: index * 0.07 },
                  };

                  return item.href ? (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      aria-label={`${item.label}: ${item.value}`}
                      className={sharedClassName}
                      {...animationProps}
                    >
                      {content}
                    </motion.a>
                  ) : (
                    <motion.div
                      key={item.label}
                      className={sharedClassName}
                      {...animationProps}
                    >
                      {content}
                    </motion.div>
                  );
                })}
              </div>

              <div className="mx-3 border-t border-white/10 px-1 pb-3 pt-5 sm:mx-4">
                <p className="mono-type mb-4 text-[.6rem] font-bold uppercase tracking-[.18em] text-white/35">
                  Elsewhere
                </p>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${social.label} profile`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[.035] text-white/55 transition hover:-translate-y-1 hover:border-[var(--acid)] hover:text-[var(--acid)]"
                    >
                      <social.icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
