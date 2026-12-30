import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { Headline, Label, Divider, ScrubParagraph, GoldButton, Rise } from "@/components/ui";

export const metadata = pageMetadata("/how-it-works", "From a message to meaningful guidance in four steps — scholar-validated guidance rooted in the Qur'an and Sunnah, delivered on WhatsApp.", "How It Works");

const WHATSAPP_URL = "https://wa.me/0000000000";
const BACKGROUND_IMAGE_URL = "https://images.hostinger.com/f9eb0102-5193-4556-9c57-6f1e8141fa35.png";

// One pinned section per step. `shape` is the step's place in the morph cycle
// (hero star = 0, then crescent, mihrab, dome, lantern = 1..4).
const STEPS = [
  {
    number: "01",
    title: "Start on WhatsApp",
    text: "No app to download. No account to create. Simply message TaqwaaForever on WhatsApp and begin.",
  },
  {
    number: "02",
    title: "Share What’s on Your Mind",
    text: "Ask a question. Share a struggle. Tell your companion what today feels like — a hard day at work, a family conflict, a moment of doubt, or simply curiosity about an observance or verse.",
  },
  {
    number: "03",
    title: "Receive Scholar-Validated Guidance",
    text: "Your companion responds with wisdom rooted in the Qur’an and Sunnah — shaped as real-life story and reflection, not sermon. Every word has passed through scholarly review before it ever reached you.",
  },
  {
    number: "04",
    title: "Build a Daily Rhythm",
    text: "Receive personalized reflection prompts, observance explanations, and gentle reminders that fit naturally into your day — as continuous or as occasional as you’d like.",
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
        <div className="relative mx-auto grid w-full max-w-[1600px] items-center gap-10 lg:grid-cols-2">
          {textSide === "left" ? (
            <>
              <div className="min-w-0 pt-[24svh] lg:pt-0">
                <StepContent step={step} />
              </div>
              <div aria-hidden="true" className="hidden lg:block" />
            </>
          ) : (
            <>
              <div aria-hidden="true" className="hidden lg:block" />
              <div className="min-w-0 pt-[24svh] lg:pt-0">
                <StepContent step={step} />
              </div>
            </>
          )}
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
      <Headline as="h2" text={step.title} />
      <Divider className="mt-8 w-24" />
      <ScrubParagraph text={step.text} className="mt-8 max-w-md" />
    </>
  );
}

/**
 * WhatsApp chat preview. Solid card, still text — no particles or scroll
 * effects behind or on its messages (it includes a Qur'an reference).
 */
function ChatPreview() {
  return (
    <div
      className="mx-auto w-full max-w-md overflow-hidden rounded-[28px] border border-gold/25"
      style={{ backgroundColor: "#0A1F17" }}
    >
      <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4" style={{ backgroundColor: "#0B2E23" }}>
        <span aria-hidden="true" className="block h-11 w-11 shrink-0 overflow-hidden rounded-full bg-gold">
          <Image src="/logo-1.png" alt="" width={3750} height={3750} className="h-full w-full object-cover" />
        </span>
        <p className="flex flex-wrap items-baseline gap-x-2 text-cream">
          <span className="font-medium">TaqwaaForever</span>
          <span className="flex items-center gap-1.5 text-sm font-light text-cream/75">
            <span aria-hidden="true" className="inline-block h-2 w-2 rounded-full bg-emerald" />
            — online
          </span>
        </p>
      </div>

      <div className="space-y-3 px-5 py-6">
        <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-emerald/25 px-4 py-3 text-[15px] font-light leading-relaxed text-cream">
          I’m struggling to stay patient with my family lately.
        </p>
        <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-white/10 px-4 py-3 text-[15px] font-light leading-relaxed text-cream">
          That’s a very human struggle. The Qur’an reminds us: “And be patient, for indeed Allah is with the
          patient.” (8:46)
        </p>
        <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-white/10 px-4 py-3 text-[15px] font-light leading-relaxed text-cream">
          Here’s a short story about the patience of Prophet Ya’qub ﷺ that might help today…
        </p>
        <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-emerald/25 px-4 py-3 text-[15px] font-light leading-relaxed text-cream">
          JazakAllah khair. That really helps.
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 px-5 py-4">
        <span className="text-[15px] font-light text-cream/70">Message</span>
        <span
          aria-hidden="true"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-base text-deep"
        >
          ↑
        </span>
      </div>
    </div>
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

      {/* WhatsApp chat preview (solid, still) */}
      <section data-rail="WhatsApp Preview" className="relative overflow-hidden px-5 py-28 md:px-10 md:py-36">
        <div className="mx-auto max-w-[1600px]">
          <Label className="mb-10 text-center">WhatsApp Chat Preview</Label>
          <ChatPreview />
        </div>
      </section>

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

      {/* Decorative background asset (standalone image strip, no text over it) */}
      <section aria-hidden="true" className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={BACKGROUND_IMAGE_URL} alt="" loading="lazy" className="h-[42svh] w-full object-cover md:h-[54svh]" />
      </section>

      {/* Finish — lantern held, WhatsApp CTA */}
      <section
        data-shape={4}
        data-text-side="center"
        data-rail="Try It Now"
        className="relative flex min-h-[70svh] items-center justify-center overflow-hidden px-5 py-28 md:px-10"
      >
        <Rise>
          <GoldButton href={WHATSAPP_URL}>Try It Now on WhatsApp</GoldButton>
        </Rise>
      </section>
      {/* Footer renders from the root layout (shared) */}
    </>
  );
}
