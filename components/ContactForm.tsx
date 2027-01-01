"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { WHATSAPP_FLOWS } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui";

type ContactTopic = "general" | "scholars" | "media" | "partner" | "investor";

type Fields = {
  topic: ContactTopic;
  name: string;
  email: string;
  subject: string;
  message: string;
};

type TextFieldKey = Exclude<keyof Fields, "topic">;
type FieldErrors = Partial<Record<TextFieldKey, string>>;

const INITIAL: Fields = {
  topic: "general",
  name: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const TOPIC_OPTIONS: Array<{ value: ContactTopic; label: string }> = [
  { value: "general", label: "General Inquiry" },
  { value: "scholars", label: "Scholars & Contributors" },
  { value: "media", label: "Media & Press" },
  { value: "partner", label: "Partnerships" },
  { value: "investor", label: "Investors" },
];

const FIELD_META: Array<{
  key: TextFieldKey;
  label: string;
  type: "text" | "email" | "textarea";
  placeholder: string;
  autoComplete?: string;
}> = [
  {
    key: "name",
    label: "Full Name",
    type: "text",
    placeholder: "Enter your full name",
    autoComplete: "name",
  },
  {
    key: "email",
    label: "Email Address",
    type: "email",
    placeholder: "you@example.com",
    autoComplete: "email",
  },
  {
    key: "subject",
    label: "Subject",
    type: "text",
    placeholder: "How can we help you?",
  },
  {
    key: "message",
    label: "Message",
    type: "textarea",
    placeholder: "Share a few details so our team can assist you properly...",
  },
];

/**
 * Validates the contact form text fields before opening WhatsApp.
 */
function validate(fields: Fields): FieldErrors {
  const errors: FieldErrors = {};
  if (fields.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(fields.email.trim())) errors.email = "Please enter a valid email address.";
  if (fields.subject.trim().length < 3) errors.subject = "Please enter a subject.";
  if (fields.message.trim().length < 10) errors.message = "Please enter a message of at least 10 characters.";
  return errors;
}

/**
 * Client-side validated contact form sized to fit comfortably within a single
 * viewport on mobile, tablet, and desktop screens. On submit it opens a
 * topic-matched WhatsApp draft containing the sender's details and message.
 */
export default function ContactForm() {
  const [fields, setFields] = useState<Fields>(INITIAL);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sent, setSent] = useState(false);

  /** Updates a text field and clears its inline error message as the user types. */
  const onChange = (key: TextFieldKey) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((errs) => (errs[key] ? { ...errs, [key]: undefined } : errs));
  };

  /** Updates the selected inquiry topic. */
  const onTopicChange = (topic: ContactTopic) => {
    setFields((f) => ({ ...f, topic }));
  };

  /** Validates input and launches WhatsApp with the composed message. */
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const clientErrors = validate(fields);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      const first = FIELD_META.find((f) => clientErrors[f.key])?.key;
      if (first) document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    const url = WHATSAPP_FLOWS.contactMessage({
      topic: fields.topic,
      name: fields.name.trim(),
      email: fields.email.trim(),
      subject: fields.subject.trim(),
      message: fields.message.trim(),
    });
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  if (sent) {
    const draftUrl = WHATSAPP_FLOWS.contactMessage({
      topic: fields.topic,
      name: fields.name.trim(),
      email: fields.email.trim(),
      subject: fields.subject.trim(),
      message: fields.message.trim(),
    });
    return (
      <div
        role="status"
        className="rounded-2xl border border-gold/30 bg-deep/90 px-6 py-8 shadow-2xl backdrop-blur-md sm:px-8"
      >
        <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#25D366]/40 bg-[#25D366]/10 text-[#4ADE80]">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="font-display text-2xl font-light text-cream">Your draft is ready in WhatsApp</h3>
        <div className="mt-3 max-w-md text-sm leading-relaxed text-cream/85 sm:text-[15px]">
          We opened WhatsApp with your details and message pre-filled. Just tap send there to reach our team right away.
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => {
              setSent(false);
              setErrors({});
              setFields(INITIAL);
            }}
            className="gold-btn inline-flex min-h-11 items-center rounded-full border border-gold px-6 py-2.5 text-[13px] font-semibold tracking-[0.04em] text-gold hover:bg-gold hover:text-deep"
          >
            Send another message
          </button>
          <a
            href={draftUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-goldlight underline decoration-gold/50 underline-offset-4 transition-colors hover:text-cream"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#4ADE80]" />
            <span>Open WhatsApp again</span>
          </a>
        </div>
      </div>
    );
  }

  /** Returns consistent high-contrast classes for compact bordered form inputs. */
  const fieldClass = (hasError: boolean) =>
    `min-h-10 w-full rounded-xl border bg-ink/80 px-3.5 py-2 text-sm text-cream placeholder:text-cream/45 transition-colors focus:outline-none sm:text-[15px] ${
      hasError
        ? "border-[#E8937C] focus:border-[#E8937C]"
        : "border-gold/25 hover:border-gold/45 focus:border-gold"
    }`;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-2xl border border-gold/25 bg-deep/85 p-5 shadow-2xl backdrop-blur-md sm:p-6"
    >
      <div className="mb-4">
        <div className="font-display text-xl font-medium text-cream sm:text-2xl">Send us a message</div>
        <div className="mt-1 text-sm leading-snug text-cream/75">
          Fill out the details below to open a pre-filled WhatsApp chat routed to the right team.
        </div>
      </div>

      {/* Topic selector */}
      <fieldset className="mb-4">
        <legend className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-goldlight">
          Inquiry Topic
        </legend>
        <div className="flex flex-wrap gap-1.5">
          {TOPIC_OPTIONS.map((option) => {
            const active = fields.topic === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => onTopicChange(option.value)}
                className={`min-h-8 rounded-full border px-3 py-1.5 text-[11px] font-semibold tracking-[0.03em] transition-colors sm:px-3.5 sm:text-xs ${
                  active
                    ? "border-gold bg-gold text-deep"
                    : "border-gold/25 bg-ink/70 text-cream/85 hover:border-gold/60 hover:text-cream"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="space-y-3.5">
        <div className="grid gap-3.5 sm:grid-cols-2">
          {FIELD_META.slice(0, 2).map((meta) => {
            const error = errors[meta.key];
            const inputId = `contact-${meta.key}`;
            const errorId = `${inputId}-error`;
            return (
              <div key={meta.key}>
                <label
                  htmlFor={inputId}
                  className={
                    error
                      ? "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8937C]"
                      : "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-goldlight"
                  }
                >
                  {meta.label}
                </label>
                <input
                  id={inputId}
                  type={meta.type}
                  autoComplete={meta.autoComplete}
                  placeholder={meta.placeholder}
                  value={fields[meta.key]}
                  onChange={onChange(meta.key)}
                  aria-invalid={!!error}
                  aria-describedby={error ? errorId : undefined}
                  className={fieldClass(!!error)}
                />
                {error ? (
                  <div id={errorId} className="mt-1 text-xs text-[#E8937C]">
                    {error}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        {FIELD_META.slice(2).map((meta) => {
          const error = errors[meta.key];
          const inputId = `contact-${meta.key}`;
          const errorId = `${inputId}-error`;
          return (
            <div key={meta.key}>
              <label
                htmlFor={inputId}
                className={
                  error
                    ? "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8937C]"
                    : "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-goldlight"
                }
              >
                {meta.label}
              </label>
              {meta.type === "textarea" ? (
                <textarea
                  id={inputId}
                  rows={3}
                  placeholder={meta.placeholder}
                  value={fields[meta.key]}
                  onChange={onChange(meta.key)}
                  aria-invalid={!!error}
                  aria-describedby={error ? errorId : undefined}
                  className={`${fieldClass(!!error)} min-h-[82px] max-h-[140px] resize-y`}
                />
              ) : (
                <input
                  id={inputId}
                  type={meta.type}
                  autoComplete={meta.autoComplete}
                  placeholder={meta.placeholder}
                  value={fields[meta.key]}
                  onChange={onChange(meta.key)}
                  aria-invalid={!!error}
                  aria-describedby={error ? errorId : undefined}
                  className={fieldClass(!!error)}
                />
              )}
              {error ? (
                <div id={errorId} className="mt-1 text-xs text-[#E8937C]">
                  {error}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="gold-btn group inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-[13px] font-semibold tracking-[0.04em] text-[#052e22] transition-colors hover:bg-[#1eb85a] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>Connect with <strong className="italic">Ruh</strong> on WhatsApp</span>
          <span className="btn-arrow" aria-hidden="true">
            <span className="btn-arrow-track">
              <span className="inline-block w-[1.1em] text-center">→</span>
              <span className="inline-block w-[1.1em] text-center">→</span>
            </span>
          </span>
        </button>
        <span className="text-xs text-cream/60">No spam. Direct message to our team.</span>
      </div>
    </form>
  );
}
