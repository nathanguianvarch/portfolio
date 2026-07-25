"use client";

import { sendMessage, type ContactState } from "@/app/actions";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Button, ButtonLink } from "@/components/ui/button";
import { site } from "@/data/site";
import { ease } from "@/lib/motion";
import { useReduced } from "@/lib/use-reduced";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Check, Download, Mail } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";

const initialState: ContactState = { status: "idle" };

export function Contact() {
  const [state, formAction] = useActionState(sendMessage, initialState);
  const reduced = useReduced();
  const formRef = useRef<HTMLFormElement>(null);

  // After a rejected submit, put the cursor on the first field to fix.
  useEffect(() => {
    if (state.status !== "error" || !state.errors) return;
    formRef.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"]')
      ?.focus();
  }, [state]);

  return (
    <section id="contact" className="px-6 py-28 sm:py-36">
      <div className="mx-auto w-full max-w-4xl">
        <SectionHeading
          label="Contact"
          title="Let's build something."
          intro={
            <p className="text-ink-muted text-lg">{site.availability.detail}</p>
          }
        />

        {/* Links first, as a full-width row - they're what most people want. */}
        <Reveal className="mt-14 sm:mt-16">
          <div className="grid gap-3 sm:grid-cols-3">
            <LinkTile
              href={`mailto:${site.email}`}
              icon={<Mail size={20} />}
              label="Email"
              value={site.email}
            />
            <LinkTile
              href={site.socials.github}
              icon={<GithubIcon className="size-5" />}
              label="GitHub"
              value="@nathanguianvarch"
              external
            />
            <LinkTile
              href={site.socials.linkedin}
              icon={<LinkedinIcon className="size-5" />}
              label="LinkedIn"
              value="Nathan Guianvarc'h"
              external
            />
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <div className="bg-surface rounded-[28px] p-6 sm:p-9">
            <AnimatePresence mode="wait">
              {state.status === "success" ? (
                <motion.div
                  key="sent"
                  initial={reduced ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: ease.outExpo }}
                  className="flex flex-col items-start gap-3 py-4"
                >
                  <span className="bg-solid text-solid-ink grid size-11 place-items-center rounded-[16px]">
                    <Check size={20} />
                  </span>
                  <h3 className="text-2xl font-bold tracking-tight">
                    Message sent.
                  </h3>
                  <p className="text-ink-muted">
                    Thanks, I&apos;ll get back to you shortly.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  action={formAction}
                  initial={false}
                  className="flex flex-col gap-5"
                  noValidate
                >
                  {/* Honeypot - hidden from people, tempting to bots. */}
                  <div aria-hidden className="hidden">
                    <label htmlFor="company">Company</label>
                    <input
                      id="company"
                      name="company"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      name="name"
                      label="Name"
                      autoComplete="name"
                      placeholder="Your name"
                      defaultValue={state.values?.name}
                      error={state.errors?.name}
                    />
                    <Field
                      name="email"
                      label="Email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      defaultValue={state.values?.email}
                      error={state.errors?.email}
                    />
                  </div>

                  <Field
                    name="message"
                    label="Message"
                    multiline
                    placeholder="Tell me about your project or just say hi."
                    defaultValue={state.values?.message}
                    error={state.errors?.message}
                  />

                  {state.status === "error" && state.message ? (
                    <p
                      role="alert"
                      className="bg-warm-soft text-warm rounded-[14px] px-4 py-3 text-sm"
                    >
                      {state.message}
                    </p>
                  ) : null}

                  <div className="flex flex-wrap items-center gap-3">
                    <SubmitButton />
                    <ButtonLink
                      href="/cv.pdf"
                      download={`CV - ${site.name}.pdf`}
                      variant="soft"
                    >
                      <Download size={16} />
                      Download CV
                    </ButtonLink>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function LinkTile({
  href,
  icon,
  label,
  value,
  external = false,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  value: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      className="bg-surface hover:bg-surface-hover group flex flex-col gap-3 rounded-[22px] p-5 transition-colors"
    >
      <span className="flex items-center justify-between">
        {icon}
        <ArrowUpRight
          size={16}
          className="text-ink-faint transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </span>
      <span className="flex flex-col">
        <span className="text-[15px] font-semibold">{label}</span>
        <span className="text-ink-muted truncate text-[13px]">{value}</span>
      </span>
    </a>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="disabled:opacity-60">
      {pending ? "Sending…" : "Send message"}
      {pending ? null : <ArrowUpRight size={16} />}
    </Button>
  );
}

function Field({
  name,
  label,
  type = "text",
  multiline = false,
  autoComplete,
  placeholder,
  defaultValue,
  error,
}: {
  name: string;
  label: string;
  type?: string;
  multiline?: boolean;
  autoComplete?: string;
  placeholder?: string;
  defaultValue?: string;
  error?: string;
}) {
  const shared = cn(
    "bg-bg placeholder:text-ink-faint w-full rounded-[16px] px-4 py-3.5 text-[15px] outline-none transition-shadow focus:ring-2",
    error ? "ring-warm/60 focus:ring-warm ring-2" : "focus:ring-ink/25",
  );

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-ink-muted text-[13px] font-medium">
        {label}
      </label>

      {multiline ? (
        <textarea
          id={name}
          name={name}
          rows={6}
          placeholder={placeholder}
          defaultValue={defaultValue}
          className={`${shared} resize-y`}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          autoComplete={autoComplete}
          placeholder={placeholder}
          defaultValue={defaultValue}
          className={shared}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
        />
      )}

      {error ? (
        <p id={`${name}-error`} className="text-warm text-xs">
          {error}
        </p>
      ) : null}
    </div>
  );
}
