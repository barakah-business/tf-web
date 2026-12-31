"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { WHATSAPP_FLOWS } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui";

type Fields = { range: string; investorType: string; timeline: string; message: string };
type FieldKey = keyof Fields;

const INITIAL: Fields = { range: "", investorType: "", timeline: "", message: "" };

const FIELD_META: Array<{ key: FieldKey; label: string; type: "text" | "textarea" }> = [
  { key: "range", label: "Investment range", type: "text" },
  { key: "investorType", label: "Investor type", type: "text" },
  { key: "timeline", label: "Timeline", type: "text" },
  { key: "message", label: "Message", type: "textarea" },
];

/**
 * Intent for Investment form. Validates client-side, then opens the Investor
 * WhatsApp flow with the entered details appended. (Submission storage awaits
 * the deferred investors backend — no login/OTP in this iteration.)
 */
export default function IntentForm() {
  const [fields, setFields] = useState<Fields>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});

  const onChange = (key: FieldKey) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [key]: e.target.value }));
    setErrors((errs) => (errs[key] ? { ...errs, [key]: undefined } : errs));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<FieldKey, string>> = {};
    (Object.keys(INITIAL) as FieldKey[]).forEach((key) => {
      if (fields[key].trim().length < 2) next[key] = "Please complete this field.";
    });
    setErrors(next);
    const first = FIELD_META.find((f) => next[f.key])?.key;
    if (first) {
      document.getElementById(`intent-${first}`)?.focus();
      return;
    }
    const url = WHATSAPP_FLOWS.investorIntent({
      range: fields.range.trim(),
      type: fields.investorType.trim(),
      timeline: fields.timeline.trim(),
      message: fields.message.trim(),
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const fieldClass = (hasError: boolean) =>
    `min-h-11 w-full border-b bg-transparent pb-3 text-base text-cream placeholder:text-cream/70 focus:outline-none transition-colors ${
      hasError ? "border-[#E8937C]" : "border-gold/30 focus:border-gold"
    }`;

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="space-y-8">
        {FIELD_META.map((meta) => {
          const error = errors[meta.key];
          const inputId = `intent-${meta.key}`;
          const errorId = `${inputId}-error`;
          return (
            <div key={meta.key}>
              <label htmlFor={inputId} className={error ? "mb-3 block text-[11px] font-medium uppercase tracking-[0.3em] text-[#E8937C]" : "label mb-3 block"}>
                {meta.label}
              </label>
              {meta.type === "textarea" ? (
                <textarea id={inputId} rows={4} value={fields[meta.key]} onChange={onChange(meta.key)} aria-invalid={!!error} aria-describedby={error ? errorId : undefined} className={`${fieldClass(!!error)} resize-y`} />
              ) : (
                <input id={inputId} type="text" value={fields[meta.key]} onChange={onChange(meta.key)} aria-invalid={!!error} aria-describedby={error ? errorId : undefined} className={fieldClass(!!error)} />
              )}
              {error ? (
                <p id={errorId} className="mt-2 text-sm font-light text-[#E8937C]">{error}</p>
              ) : null}
            </div>
          );
        })}
      </div>

      <button type="submit" className="gold-btn group mt-12 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#25D366] px-7 py-3 text-[12px] font-semibold tracking-[0.04em] text-[#052e22] transition-colors hover:bg-[#1eb85a]">
        <WhatsAppIcon className="h-4 w-4" />
        <span>Submit Intent on WhatsApp</span>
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
