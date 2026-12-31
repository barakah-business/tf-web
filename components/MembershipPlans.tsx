"use client";

import { useState } from "react";
import { Divider, WhatsAppButton } from "./ui";
import { PLANS, formatPlanPrice, type Plan } from "@/lib/plans";
import { WHATSAPP_FLOWS } from "@/lib/whatsapp";

type Period = "monthly" | "annual";

function PlanCard({ plan, period }: { plan: Plan; period: Period }) {
  return (
    <article
      data-reveal="rise"
      className="relative flex flex-col border border-gold/25 bg-deep/85 px-7 pb-10 pt-24 text-center backdrop-blur-sm md:px-9"
      style={{ borderRadius: "50% 50% 0 0 / 14% 14% 0 0" }}
    >
      <p lang="ar" dir="rtl" className="arabic text-6xl font-bold leading-tight text-gold md:text-7xl" style={{ fontFamily: "var(--font-arabic)" }}>
        {plan.arabic}
      </p>
      <h3 className="mt-4 font-display text-3xl font-light leading-tight text-cream">{plan.name}</h3>
      <p className="mt-2 text-base font-light italic text-goldlight">“{plan.meaning}”</p>
      <p className="label mt-6 min-h-[4.2em] text-goldlight">
        {plan.theme} · {plan.tagline}
      </p>

      <div className="mt-6 whitespace-nowrap font-display text-4xl font-light leading-none text-cream">{formatPlanPrice(plan, period)}</div>
      {period === "annual" && plan.monthlyPrice > 0 ? (
        <p className="mt-2 text-[15px] font-light text-cream/70">Annual billing — 10% off</p>
      ) : null}

      <p className="mx-auto mt-6 min-h-24 max-w-sm text-[15px] font-light leading-relaxed text-cream/75">{plan.description}</p>

      <div className="mt-10 flex-1 text-left">
        {plan.includesNote ? (
          <div className="py-3">
            <p className="text-[15px] font-semibold text-goldlight">{plan.includesNote}</p>
            <Divider className="mt-3" />
          </div>
        ) : null}
        {plan.benefits.map((benefit) => (
          <div key={benefit} className="py-3">
            <p className="text-[15px] font-light leading-relaxed text-cream/85">{benefit}</p>
            <Divider className="mt-3" />
          </div>
        ))}
      </div>

      <div className="mt-10">
        <WhatsAppButton href={WHATSAPP_FLOWS.subscription(plan.name, period)}>Choose the Path</WhatsAppButton>
      </div>
    </article>
  );
}

/** Plans section: Monthly / Annual (10% off) toggle over the four plan cards. */
export default function MembershipPlans() {
  const [period, setPeriod] = useState<Period>("monthly");
  const options: Array<{ value: Period; label: string }> = [
    { value: "monthly", label: "Monthly" },
    { value: "annual", label: "Annual (10% off)" },
  ];

  return (
    <div>
      <div className="mb-14 flex justify-center" role="group" aria-label="Billing period">
        <div className="inline-flex rounded-full border border-gold/40 p-1.5">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={period === option.value}
              onClick={() => setPeriod(option.value)}
              className={`min-h-11 rounded-full px-6 py-2 text-[12px] font-semibold tracking-[0.04em] transition-colors ${
                period === option.value ? "bg-gold text-deep" : "text-goldlight hover:text-cream"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative">
        {/* Supplied four-arch background, decorative behind the cards */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/subscription-background.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="relative grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((plan) => (
            <PlanCard key={plan.name} plan={plan} period={period} />
          ))}
        </div>
      </div>
    </div>
  );
}
