"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";

type Fields = { name: string; email: string; subject: string; message: string };
type FieldKey = keyof Fields;
type FieldErrors = Partial<Record<FieldKey, string>>;

const INITIAL: Fields = { name: "", email: "", subject: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FIELD_META: Array<{
  key: FieldKey;
  label: string;
  type: "text" | "email" | "textarea";
  autoComplete?: string;
}> = [
  { key: "name", label: "Name", type: "text", autoComplete: "name" },
  { key: "email", label: "Email", type: "email", autoComplete: "email" },
  { key: "subject", label: "Subject", type: "text" },
  { key: "message", label: "Message", type: "textarea" },
];

function validate(fields: Fields): FieldErrors {
  const errors: FieldErrors = {};
  if (fields.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(fields.email.trim())) errors.email = "Please enter a valid email address.";
  if (fields.subject.trim().length < 3) errors.subject = "Please enter a subject.";
  if (fields.message.trim().length < 10) errors.message = "Please enter a message of at least 10 characters.";
  return errors;
}

/**
 * Client-side validated contact form submitting inquiries to `/api/contact`.
 */
export default function ContactForm() {
  const [fields, setFields] = useState<Fields>(INITIAL);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const onChange = (key: FieldKey) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((errs) => (errs[key] ? { ...errs, [key]: undefined } : errs));
    setFormError(null);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const clientErrors = validate(fields);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      const first = FIELD_META.find((f) => clientErrors[f.key])?.key;
      if (first) document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    setSending(true);
    setFormError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; error?: string; fieldErrors?: FieldErrors }
        | null;

      // Success is shown only when the server confirms the email was sent.
      if (res.ok && data?.ok) {
        setSent(true);
        setFields(INITIAL);
        return;
      }
      if (data?.fieldErrors) setErrors(data.fieldErrors);
      setFormError(data?.error || "Your message could not be sent. Please try again later.");
    } catch {
      setFormError("Could not reach the server. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div role="status" className="border border-gold/30 bg-gold/5 px-7 py-10">
        <h3 className="font-display text-3xl font-light text-cream">Message sent</h3>
        <p className="mt-4 max-w-md text-[15px] font-light leading-relaxed text-cream/75 md:text-base">
          Thank you — your message has been sent. We&apos;ll reply to the email address you gave.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setErrors({});
          }}
          className="gold-btn mt-8 inline-flex min-h-11 items-center rounded-full border border-gold px-6 py-3 text-[12px] font-semibold tracking-[0.04em] text-gold hover:bg-gold hover:text-deep"
        >
          Send another message
        </button>
      </div>
    );
  }

  const fieldClass = (hasError: boolean) =>
    `min-h-11 w-full border-b bg-transparent pb-3 text-base text-cream placeholder:text-cream/70 focus:outline-none transition-colors ${
      hasError ? "border-[#E8937C]" : "border-gold/30 focus:border-gold"
    }`;

  return (
    <form onSubmit={onSubmit} noValidate>
      {formError ? (
        <div role="alert" className="mb-8 border border-[#E8937C]/50 bg-[#E8937C]/10 px-5 py-4 text-[15px] font-light text-[#F2B8A6]">
          {formError}
        </div>
      ) : null}

      <div className="space-y-8">
        {FIELD_META.map((meta) => {
          const error = errors[meta.key];
          const inputId = `contact-${meta.key}`;
          const errorId = `${inputId}-error`;
          return (
            <div key={meta.key}>
              <label
                htmlFor={inputId}
                className={
                  error
                    ? "mb-3 block text-[11px] font-medium uppercase tracking-[0.3em] text-[#E8937C]"
                    : "label mb-3 block"
                }
              >
                {meta.label}
              </label>
              {meta.type === "textarea" ? (
                <textarea
                  id={inputId}
                  rows={6}
                  value={fields[meta.key]}
                  onChange={onChange(meta.key)}
                  aria-invalid={!!error}
                  aria-describedby={error ? errorId : undefined}
                  className={`${fieldClass(!!error)} resize-y`}
                />
              ) : (
                <input
                  id={inputId}
                  type={meta.type}
                  autoComplete={meta.autoComplete}
                  value={fields[meta.key]}
                  onChange={onChange(meta.key)}
                  aria-invalid={!!error}
                  aria-describedby={error ? errorId : undefined}
                  className={fieldClass(!!error)}
                />
              )}
              {error ? (
                <p id={errorId} className="mt-2 text-sm font-light text-[#E8937C]">
                  {error}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      <button
        type="submit"
        disabled={sending}
        className="gold-btn group mt-12 inline-flex min-h-11 items-center gap-2 rounded-full bg-gold px-7 py-3 text-[12px] font-semibold tracking-[0.04em] text-deep hover:bg-goldlight disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span>{sending ? "Sending…" : "Send message"}</span>
        <span className="btn-arrow" aria-hidden="true">
          <span className="btn-arrow-track">
            <span className="inline-block w-[1.1em] text-center">→</span>
            <span className="inline-block w-[1.1em] text-center">→</span>
          </span>
        </span>
      </button>
    </form>
  );
}
