import type { ReactNode } from "react";
import Image from "next/image";
import { Headline, Label, Divider, ScrubParagraph, GoldButton, Rise } from "@/components/ui";
import { ArchDivider, ClosingLanterns } from "@/components/IslamicBackground";
import WordStrip from "@/components/WordStrip";
import { pageMetadata } from "@/lib/seo";
import { WHATSAPP_FLOWS } from "@/lib/whatsapp";
const WHATSAPP_URL = WHATSAPP_FLOWS.general;

export const metadata = pageMetadata("", "Faith companion powered by AI for personalized daily guidance on WhatsApp — scholar-validated wisdom from the Qur'an and authentic Hadith.");
/** Hero brand name: always sharp and visible, normal tracking. */
function BrandGather() {
  return (
    <div
      aria-label="TaqwaForever"
      className="text-center font-display font-light uppercase tracking-[0.08em] text-cream"
      style={{ fontSize: "clamp(0.95rem, 1.15vw, 1.0625rem)", lineHeight: 1.2 }}
    >
      TaqwaForever
    </div>
  );
}

/** Shared shell for the three pinned sections (crescent / mihrab / dome). */
function PinnedShell({ shape, rail, textSide, children }: { shape: number; rail: string; textSide: "left" | "right"; children: ReactNode }) {
  return (
    <section data-shape={shape} data-text-side={textSide} data-rail={rail} data-pinned className="pinned-section">
      <div data-pinned-inner className="pinned-sticky flex items-center px-5 md:px-10">
        <div className="relative mx-auto grid w-full max-w-[1600px] items-center gap-10 lg:grid-cols-2">
          {textSide === "left" ? (
            <>
              <div className="min-w-0 pt-[24svh] lg:pt-0">{children}</div>
              <div aria-hidden="true" className="hidden lg:block" />
            </>
          ) : (
            <>
              <div aria-hidden="true" className="hidden lg:block" />
              <div className="min-w-0 pt-[24svh] lg:pt-0">{children}</div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

const FEATURES = [
  {
    title: "Scholar-Validated Content",
    text: "Every reflection reviewed before it reaches you.",
  },
  {
    title: "No App Download",
    text: "Works entirely on WhatsApp — nothing to install.",
  },
  {
    title: "Built for Real Life",
    text: "Daily guidance, not ritual instruction.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Message on WhatsApp",
    text: "Say salaam to TaqwaForever — no app, no account.",
  },
  {
    number: "02",
    title: "Share what’s on your mind",
    text: "A question, a struggle, a feeling.",
  },
  {
    number: "03",
    title: "Receive scholar-validated guidance",
    text: "Shaped for your moment, rooted in Qur’an and Sunnah.",
  },
];

/**
 * TaqwaForever home landing page with hero, WhatsApp preview, features, narrative sections, and scholar validation.
 */
export default function Home() {
  return (
    <>
      {/* 1 — Hero: 220vh pinned, crescent above, brand gathers in */}
      <section data-shape={0} data-text-side="center" data-rail="Intro" data-pinned data-hero className="relative" style={{ height: "220vh" }}>
        <div data-pinned-inner className="pinned-sticky flex flex-col items-center justify-center px-5 md:px-10">
          <div data-hero-fade className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
            <BrandGather />
            <div className="mt-8 max-w-4xl">
              <Headline text="Faith, one message away" accent="Faith" />
            </div>
            <Rise className="mt-8 font-body text-2xl font-light italic text-goldlight md:text-3xl">Your Faith Companion, One Message Away!</Rise>
            <p className="mx-auto mt-6 max-w-xl text-center text-[15px] font-light leading-relaxed text-cream/85 md:text-base">
              TaqwaForever is a faith companion powered by AI for personalized daily guidance — delivered straight to your WhatsApp.
              Scholar-validated wisdom from the Qur&apos;an and authentic Hadith, shaped for real life.
            </p>
            <div data-hero-cta>
              <Rise className="mt-8 flex flex-wrap justify-center gap-4">
                <GoldButton href={WHATSAPP_URL}>Start Your Journey on WhatsApp</GoldButton>
                <GoldButton href="/how-it-works" outline>
                  See How It Works
                </GoldButton>
              </Rise>
            </div>
          </div>

          <div aria-hidden="true" className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3">
            <span data-reveal="rise" className="label">
              Scroll
            </span>
            <span data-reveal="line" className="block h-10 w-px origin-top bg-gradient-to-b from-gold/60 to-transparent" />
          </div>
        </div>
      </section>

      <WordStrip words={["إيمان", "Faith", "عِلم", "Knowledge", "صبر", "Patience", "رفيق", "Companion"]} />

      {/*
        WhatsApp chat preview. The card is solid and still — no particles or
        scroll effects behind its text.
      */}
      <section data-shape={1} data-text-side="left" data-rail="WhatsApp Preview" className="relative overflow-hidden px-5 py-28 md:px-10 md:py-36">
        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-2">
          <div className="min-w-0 pt-[24svh] lg:pt-0">
            <Label className="mb-10 text-center">WhatsApp Chat Preview</Label>
            <div className="mx-auto w-full max-w-md overflow-hidden rounded-[28px] border border-gold/25" style={{ backgroundColor: "#0A1F17" }}>
              <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4" style={{ backgroundColor: "#0B2E23" }}>
                <span aria-hidden="true" className="block h-11 w-11 shrink-0 overflow-hidden rounded-full bg-gold">
                  <Image src="/logo-1.png" alt="" width={3750} height={3750} className="h-full w-full object-cover" />
                </span>
                <p className="flex flex-wrap items-baseline gap-x-2 text-cream">
                  <span className="font-medium">TaqwaForever</span>
                  <span className="flex items-center gap-1.5 text-sm font-light text-cream/75">
                    <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-emerald" />— online
                  </span>
                </p>
              </div>

              <div className="space-y-3 px-5 py-6">
                <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-white/10 px-4 py-3 text-[15px] font-light leading-relaxed text-cream">
                  Assalamu alaikum. How are you feeling today?
                </p>
                <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-emerald/25 px-4 py-3 text-[15px] font-light leading-relaxed text-cream">
                  Honestly a bit overwhelmed with work.
                </p>
                <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-white/10 px-4 py-3 text-[15px] font-light leading-relaxed text-cream">
                  May Allah ease it for you. The Prophet ﷺ taught us that after hardship comes ease. Would you like a short reflection on patience?
                </p>
                <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-emerald/25 px-4 py-3 text-[15px] font-light leading-relaxed text-cream">
                  Yes please.
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 px-5 py-4">
                <span className="text-[15px] font-light text-cream/70">Message</span>
                <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-base text-deep">
                  ↑
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature strip */}
      <section data-rail="Features" className="relative px-5 pb-28 pt-4 md:px-10 md:pb-36">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-3">
          {FEATURES.map((feature) => (
            <div key={feature.title} data-reveal="rise">
              <span aria-hidden="true" className="mb-6 inline-block h-2.5 w-2.5 rotate-45 bg-gold" />
              <h2 className="font-display text-2xl font-light leading-snug text-cream md:text-[1.7rem]">{feature.title}</h2>
              <p className="mt-3 max-w-sm text-[15px] font-light leading-relaxed text-cream/75 md:text-base">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      <ArchDivider />

      {/* 2 — Pinned: Why TaqwaForever (crescent, text left) */}
      <PinnedShell shape={1} rail="Why TaqwaForever" textSide="left">
        <Rise className="mb-6 flex items-baseline gap-4">
          <span className="font-display text-3xl font-light italic text-gold">I.</span>
          <Label className="mb-0">Why TaqwaForever</Label>
        </Rise>
        <Headline as="h2" text="Wisdom for wherever life is testing you." accent="Wisdom" />
        <Divider className="mt-8 w-24" />
        <ScrubParagraph
          text="In today’s stressful and competitive age, everyone — from students to executives, from an ordinary person to a business tycoon — faces challenges every single day. TaqwaForever brings the wisdom of faith to wherever life is currently testing you, through a companion that’s always one message away."
          className="mt-8 max-w-md"
        />
      </PinnedShell>

      {/* 3 — Pinned: Not Devotional Content. Life Content. (mihrab, text right) */}
      <PinnedShell shape={2} rail="Life Content" textSide="right">
        <Rise className="mb-6 flex items-baseline gap-4">
          <span className="font-display text-3xl font-light italic text-gold">II.</span>
          <Label className="mb-0">Not Devotional Content. Life Content.</Label>
        </Rise>
        <Headline as="h2" text="Real-life storytelling — helpful, not preachy." accent="preachy" />
        <Divider className="mt-8 w-24" />
        <ScrubParagraph
          text="TaqwaForever’s content is different from the devotional content already available online. It’s real-life storytelling — knowledgeable, usable, relatable to whatever you’re actually facing today. Helpful and guided, never preachy."
          className="mt-8 max-w-md"
        />
        <Rise className="mt-10">
          <GoldButton href="/how-it-works">See Sample Reflections</GoldButton>
        </Rise>
      </PinnedShell>

      {/* 4 — Pinned: How it works (dome, text left) */}
      <PinnedShell shape={3} rail="How It Works" textSide="left">
        <Rise className="mb-6 flex items-baseline gap-4">
          <span className="font-display text-3xl font-light italic text-gold">III.</span>
          <Label className="mb-0">How it works</Label>
        </Rise>
        <Headline as="h2" text="Three simple steps." accent="Three" />

        <div className="mt-10 max-w-xl">
          {STEPS.map((step) => (
            <div key={step.number}>
              <div data-reveal="rise" className="flex items-baseline gap-6 py-5">
                <span className="w-12 shrink-0 font-display text-3xl font-light italic text-gold">{step.number}</span>
                <div className="min-w-0">
                  <h3 className="font-display text-2xl font-light leading-snug text-cream">{step.title}</h3>
                  <p className="mt-1.5 text-[15px] font-light leading-relaxed text-cream/75 md:text-base">{step.text}</p>
                </div>
              </div>
              <Divider />
            </div>
          ))}
        </div>
      </PinnedShell>

      <ArchDivider />

      {/* Scholar validation statement (dome held) */}
      <section
        data-shape={3}
        data-text-side="right"
        data-rail="Scholar Validation"
        className="relative flex min-h-[90svh] items-center overflow-hidden px-5 py-28 md:px-10"
      >
        <div className="mx-auto grid w-full max-w-[1600px] lg:grid-cols-2">
          <div className="min-w-0 pt-[24svh] text-center lg:col-start-2 lg:pt-0">
            <Label className="mb-10">Scholar Validation Statement</Label>
            <blockquote className="font-body text-3xl font-light leading-snug text-cream md:text-5xl">
              “Scholars determine the truth. AI and human creators determine the format.”
            </blockquote>
            <p className="mx-auto mt-10 max-w-2xl text-[15px] font-light leading-relaxed text-cream/75 md:text-base">
              Every piece of content — text, image, audio, or video — is vetted by qualified scholars before it ever reaches you.
            </p>
          </div>
        </div>
      </section>

      <WordStrip words={["شكر", "Gratitude", "أمل", "Hope", "رحمة", "Mercy", "رفيق", "Companion"]} reverse />

      {/* 5 — Final CTA: lantern */}
      <section
        data-shape={4}
        data-text-side="left"
        data-rail="Lantern"
        className="relative flex min-h-[100svh] items-center overflow-hidden px-5 py-28 md:px-10"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-0">
          <ClosingLanterns />
        </div>
        <div className="relative z-10 mx-auto grid w-full max-w-[1600px] items-center gap-10 lg:grid-cols-2">
          <div className="min-w-0 pt-[24svh] lg:pt-0">
            <Headline as="h2" text="Faith, once carried only in mosques and texts, is now a conversation away." accent="conversation" />
            <Rise className="mt-12">
              <GoldButton href={WHATSAPP_URL}>Begin on WhatsApp</GoldButton>
            </Rise>
          </div>
          <div aria-hidden="true" className="hidden lg:block" />
        </div>
      </section>
      {/* Footer renders from the root layout (shared) */}
    </>
  );
}
