"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Mail,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/section-header";
import { submitContact } from "@/app/actions/contact";
import { personal } from "@/data/personal";
import { cn } from "@/lib/utils";

/* ──────────────────────────────────────────
   Schema (mirrors server-side schema)
   ────────────────────────────────────────── */
const schema = z.object({
  name: z.string().min(2, "At least 2 characters").max(80),
  email: z.string().email("Enter a valid email"),
  subject: z.string().min(3, "At least 3 characters").max(120),
  message: z.string().min(10, "At least 10 characters").max(2000),
  _hp: z.string(), // honeypot
});

type FormData = z.infer<typeof schema>;

/* ──────────────────────────────────────────
   Field wrapper
   ────────────────────────────────────────── */
function Field({
  label,
  error,
  required,
  children,
  id,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  id: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
      >
        {label}
        {required && (
          <span className="text-red-500 ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            role="alert"
            className="text-xs text-red-500 flex items-center gap-1"
          >
            <AlertCircle size={11} />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const INPUT_CLS = cn(
  "w-full px-3 py-2.5 rounded-lg text-sm",
  "border border-zinc-200 dark:border-zinc-700",
  "bg-white dark:bg-zinc-900",
  "text-zinc-900 dark:text-zinc-50",
  "placeholder:text-zinc-400 dark:placeholder:text-zinc-600",
  "focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/30",
  "transition-colors",
  "aria-[invalid=true]:border-red-400",
);

/* ──────────────────────────────────────────
   Contact form
   ────────────────────────────────────────── */
function ContactForm() {
  const [result, setResult] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { _hp: "" },
  });

  const onSubmit = async (data: FormData) => {
    setResult(null);
    const res = await submitContact(data);
    setResult(res);
    if (res.ok) reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Contact form"
      className="space-y-5"
    >
      {/* Honeypot — hidden from real users, visible to bots */}
      <div aria-hidden="true" className="absolute opacity-0 pointer-events-none w-0 h-0 overflow-hidden">
        <label htmlFor="hp_field">Leave this empty</label>
        <input
          id="hp_field"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("_hp")}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Name" id="name" required error={errors.name?.message}>
          <input
            id="name"
            type="text"
            placeholder="Your name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            className={INPUT_CLS}
            {...register("name")}
          />
        </Field>

        <Field label="Email" id="email" required error={errors.email?.message}>
          <input
            id="email"
            type="email"
            placeholder="your@email.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            className={INPUT_CLS}
            {...register("email")}
          />
        </Field>
      </div>

      <Field label="Subject" id="subject" required error={errors.subject?.message}>
        <input
          id="subject"
          type="text"
          placeholder="What's this about?"
          aria-invalid={!!errors.subject}
          className={INPUT_CLS}
          {...register("subject")}
        />
      </Field>

      <Field label="Message" id="message" required error={errors.message?.message}>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell me about your project or opportunity..."
          aria-invalid={!!errors.message}
          className={cn(INPUT_CLS, "resize-none")}
          {...register("message")}
        />
      </Field>

      {/* Submit */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className={cn(
            "inline-flex items-center gap-2 px-6 py-2.5 rounded-lg",
            "bg-[var(--accent)] text-[var(--accent-contrast)] font-medium text-sm",
            "hover:opacity-90 active:scale-95 transition-all",
            "disabled:opacity-60 disabled:cursor-not-allowed",
            "focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2",
          )}
        >
          {isSubmitting ? (
            <>
              <Loader2 size={15} className="animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <Send size={14} />
              Send message
            </>
          )}
        </button>

        <p className="text-xs text-zinc-400 dark:text-zinc-600">
          I typically reply within 24–48 hours.
        </p>
      </div>

      {/* Result feedback */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            role="alert"
            aria-live="polite"
            className={cn(
              "flex items-start gap-3 p-4 rounded-lg border text-sm",
              result.ok
                ? "border-emerald-200 dark:border-emerald-800/40 bg-emerald-50 dark:bg-emerald-900/10 text-emerald-700 dark:text-emerald-400"
                : "border-red-200 dark:border-red-800/40 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400",
            )}
          >
            {result.ok ? (
              <CheckCircle2 size={16} className="flex-shrink-0 mt-0.5" />
            ) : (
              <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
            )}
            {result.message}
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}

/* ──────────────────────────────────────────
   Section
   ────────────────────────────────────────── */
export function Contact() {
  return (
    <section
      id="contact"
      className="relative py-24 lg:py-32 bg-white dark:bg-zinc-900/20"
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-zinc-200 dark:via-zinc-800 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-16 items-start">
          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number] }}
          >
            <SectionHeader
              eyebrow="Contact"
              title="Let's work together"
              description="Have a project in mind, a role to fill, or just want to connect? I'd love to hear from you."
            />

            <div className="space-y-3 mt-8">
              <a
                href={`mailto:${personal.email}`}
                className={cn(
                  "flex items-center gap-3 p-4 rounded-lg border transition-all",
                  "border-zinc-200 dark:border-zinc-800",
                  "bg-white dark:bg-zinc-900/60",
                  "hover:border-[var(--accent)]/40 group",
                )}
              >
                <div className="w-9 h-9 rounded-md bg-[var(--accent-subtle)] flex items-center justify-center flex-shrink-0">
                  <Mail size={15} className="text-[var(--accent)]" />
                </div>
                <div>
                  <p className="text-xs text-zinc-400 dark:text-zinc-600">
                    Email
                  </p>
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-[var(--accent)] transition-colors">
                    {personal.email.startsWith("TODO")
                      ? "Email — see .env.example"
                      : personal.email}
                  </p>
                </div>
              </a>

              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "flex items-center gap-3 p-4 rounded-lg border transition-all",
                  "border-zinc-200 dark:border-zinc-800",
                  "bg-white dark:bg-zinc-900/60",
                  "hover:border-[var(--accent)]/40 group",
                )}
              >
                <div className="w-9 h-9 rounded-md bg-[var(--accent-subtle)] flex items-center justify-center flex-shrink-0">
                  <GitHubIcon size={15} className="text-[var(--accent)]" />
                </div>
                <div>
                  <p className="text-xs text-zinc-400 dark:text-zinc-600">
                    GitHub
                  </p>
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-[var(--accent)] transition-colors">
                    WajihHassyaoui
                  </p>
                </div>
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "flex items-center gap-3 p-4 rounded-lg border transition-all",
                  "border-zinc-200 dark:border-zinc-800",
                  "bg-white dark:bg-zinc-900/60",
                  "hover:border-[var(--accent)]/40 group",
                )}
              >
                <div className="w-9 h-9 rounded-md bg-[var(--accent-subtle)] flex items-center justify-center flex-shrink-0">
                  <LinkedInIcon size={15} className="text-[var(--accent)]" />
                </div>
                <div>
                  <p className="text-xs text-zinc-400 dark:text-zinc-600">
                    LinkedIn
                  </p>
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-[var(--accent)] transition-colors">
                    {personal.linkedin.includes("TODO")
                      ? "LinkedIn — add your URL"
                      : "Wajih Hassyaoui"}
                  </p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number] }}
            className={cn(
              "surface-depth p-6 sm:p-8 rounded-lg border",
              "border-zinc-200 dark:border-zinc-800",
              "bg-zinc-50 dark:bg-zinc-900/40",
            )}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
