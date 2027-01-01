import { pageMetadata } from "@/lib/seo";
import { Headline, Label, Divider, ScrubParagraph, Rise, WhatsAppButton } from "@/components/ui";
import Image from "next/image";
import StepParticles from "@/components/StepParticles";

export const metadata = pageMetadata("/how-it-works", "From a message to meaningful guidance in four steps — scholar-validated guidance rooted in the Qur'an and Sunnah, delivered on WhatsApp.", "How It Works");

import { WHATSAPP_FLOWS } from "@/lib/whatsapp";
const WHATSAPP_URL = WHATSAPP_FLOWS.general;


// One pinned section per step. `shape` is the step's place in the morph cycle
// (hero star = 0, then crescent, mihrab, dome, lantern = 1..4).
const STEPS = [
  {
    number: "01",
    title: "Start on WhatsApp",
    text: "No app to download. No account to create. Simply message TaqwaForever on WhatsApp and begin.",
    image: "/images/whatsapp-hitw-1.webp",
    alt: "TaqwaForever WhatsApp conversation — finding inner peace",
  },
  {
    number: "02",
    title: "Share What’s on Your Mind",
    text: "Ask a question. Share a struggle. Tell your companion what today feels like — a hard day at work, a family conflict, a moment of doubt, or simply curiosity about an observance or verse.",
    image: "/images/whatsapp-hitw-2.webp",
    alt: "TaqwaForever WhatsApp conversation — faith and peace anywhere",
  },
  {
    number: "03",
    title: "Receive Scholar-Validated Guidance From Ruh",
    text: "Your companion responds with wisdom rooted in the Qur’an and Sunnah — shaped as real-life story and reflection, not sermon. Every word has passed through scholarly review before it ever reached you.",
    image: "/images/whatsapp-hitw-4.webp",
    alt: "TaqwaForever WhatsApp conversation — guidance and encouragement from your AI companion",
  },
  {
    number: "04",
    title: "Build a Daily Habit",
    text: "Receive personalized reflection prompts, observance explanations, and gentle reminders that fit naturally into your day — as continuous or as occasional as you’d like.",
    image: "/images/whatsapp-hitw-3.webp",
    alt: "TaqwaForever WhatsApp conversation — a daily spiritual routine with prayer reminders",
  },
];

function StepSection({ index }: { index: number }) {
  const step = STEPS[index];
  const shape = index + 1; // crescent, mihrab, dome, lantern
  const textSide: "left" | "right" = index % 2 === 0 ? "left" : "right";
  const rail = `Step ${step.number} · ${index + 1} / ${STEPS.length}`;

  return (
    <section data-shape={shape} data-text-side={textSide} data-rail={rail} data-pinned className="pinned-section">
      <div data-pinned-inner className="pinned-sticky flex items-center px-5 md:px-10">
        <div className="relative mx-auto grid w-full max-w-[1600px] items-center gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Text beside its image on desktop (alternating); above it on mobile */}
          <div className={`relative min-w-0 pt-[14svh] lg:pt-0 ${textSide === "left" ? "lg:order-1" : "lg:order-2"}`}>
            <StepParticles seed={index + 1} />
            <div className="relative">
              <StepContent step={step} />
            </div>
          </div>
          <figure data-reveal="rise" className={`min-w-0 ${textSide === "left" ? "lg:order-2" : "lg:order-1"}`}>
            <div className="step-img-frame mx-auto aspect-square overflow-hidden rounded-[28px] border border-gold/30 shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
              <Image src={step.image} alt={step.alt} width={1254} height={1254} sizes="(max-width: 1023px) 78vw, 440px" className="h-full w-full object-cover" />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}

function StepContent({ step }: { step: (typeof STEPS)[number] }) {
  return (
    <>
      <Rise className="mb-6">
        <span className="font-display text-3xl font-light italic text-gold">{step.number}.</span>
      </Rise>
      <Headline as="h2" text={step.title} className="text-balance" />
      <Divider className="mt-8 w-24" />
      <ScrubParagraph text={step.text} className="mt-8 max-w-md" />
    </>
  );
}

export default function HowItWorksPage() {
  return (
    <>
      {/* Hero — star */}
      <section
        data-shape={0}
        data-text-side="left"
        data-rail="How It Works"
        className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pt-24 md:px-10"
      >
        <div className="mx-auto grid w-full max-w-[1600px] items-center gap-10 lg:grid-cols-2">
          <div className="min-w-0 pt-[26svh] lg:pt-0">
            <Label className="mb-6">How It Works</Label>
            <Headline text="From a message to meaningful guidance." accent="guidance" />
            <Divider className="mt-8 w-24" />
            <ScrubParagraph
              text="A companion that meets you where you already are — no friction, no downloads."
              className="mt-8 max-w-md"
            />
          </div>
          <div aria-hidden="true" className="hidden lg:block" />
        </div>
      </section>

      {/* Steps — one pinned section each, shape morphs at every step */}
      {STEPS.map((_, i) => (
        <StepSection key={i} index={i} />
      ))}

      {/* The Trust Architecture Behind Every Answer */}
      <section data-rail="Trust Architecture" className="relative px-5 py-28 md:px-10 md:py-36">
        <div className="mx-auto max-w-[1600px]">
          <div className="max-w-3xl">
            <Headline as="h2" text="The Trust Architecture Behind Every Answer" accent="Trust" />
            <Divider className="mt-8 w-24" />
            <ScrubParagraph
              text="A five-layer content production pipeline ensures every scriptural reference, every real-life story, every reflection passes through human scholarly review before it becomes part of your companion's knowledge base. Mashallah, this is our commitment to you."
              className="mt-8"
            />
            <ScrubParagraph
              text="Even audio and video content — created using AI-assisted tools — is produced by humans working from scholar-validated scripts. AI is never the source of truth. It is a production tool, used by humans, in service of wisdom that has already been validated."
              className="mt-6"
            />
          </div>
        </div>
      </section>

      {/* Finish — lantern held, WhatsApp CTA */}
      <section
        data-shape={4}
        data-text-side="center"
        data-rail="Try It Now"
        className="relative flex min-h-[70svh] items-center justify-center overflow-hidden px-5 py-28 md:px-10"
      >
        <Rise>
          <WhatsAppButton href={WHATSAPP_URL}>Connect with <strong className="italic">Ruh</strong> on WhatsApp</WhatsAppButton>
        </Rise>
      </section>
      {/* Footer renders from the root layout (shared) */}
    </>
  );
}
