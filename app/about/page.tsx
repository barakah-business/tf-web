import { pageMetadata } from "@/lib/seo";
import type { ReactNode } from "react";
import { Headline, Label, Divider, ScrubParagraph, GoldButton, Rise } from "@/components/ui";
import WordStrip from "@/components/WordStrip";

export const metadata = pageMetadata("/about", "Carrying timeless wisdom into daily life — reconnecting Muslims on WhatsApp with the eternal wisdom of Islam.", "About & Vision");

const STORY_IMAGE_URL = "https://images.hostinger.com/dd2ab630-61a0-493a-b92b-3efb486b044c.png";
const BACKGROUND_IMAGE_URL = "https://images.hostinger.com/f9eb0102-5193-4556-9c57-6f1e8141fa35.png";
const WHATSAPP_URL = "https://wa.me/0000000000";

const WORD_MEANINGS = [
  {
    term: "Religion",
    definition: "The shared framework, practice, and tradition that binds a community.",
  },
  {
    term: "Spirituality",
    definition: "The inner life — connection, reflection, and meaning beyond ritual.",
  },
  {
    term: "Faith",
    definition: "Trust and conviction that carries you through each day’s uncertainty.",
  },
];

const VALUES = [
  {
    name: "Scholars first, always",
    description: "AI never originates religious truth.",
  },
  {
    name: "Real life over ritual instruction",
    description: "relatable, not preachy.",
  },
  {
    name: "Accessible to every generation",
    description: "from those new to classical Arabic to seasoned practitioners.",
  },
  {
    name: "Complement, never replace, human scholarship and mentorship.",
    description: null,
  },
];

function PinnedSection({ shape, rail, textSide, children }: { shape: number; rail: string; textSide: "left" | "right"; children: ReactNode }) {
  const textCol = <div className="min-w-0 pt-[24svh] lg:pt-0">{children}</div>;

  return (
    <section data-shape={shape} data-text-side={textSide} data-rail={rail} data-pinned className="pinned-section">
      <div data-pinned-inner className="pinned-sticky flex items-center px-5 md:px-10">
        <div className="relative mx-auto grid w-full max-w-[1600px] items-center gap-10 lg:grid-cols-2">
          {textSide === "left" ? (
            <>
              {textCol}
              <div aria-hidden="true" className="hidden lg:block" />
            </>
          ) : (
            <>
              <div aria-hidden="true" className="hidden lg:block" />
              {textCol}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * About & Vision page presenting TaqwaForever's story, mission, terminology, and core values.
 */
export default function AboutPage() {
  return (
    <>
      {/* Hero — crescent, headline, short intro */}
      <section
        data-shape={1}
        data-text-side="left"
        data-rail="About & Vision"
        className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pt-24 md:px-10"
      >
        <div className="mx-auto grid w-full max-w-[1600px] items-center gap-10 lg:grid-cols-2">
          <div className="min-w-0 pt-[26svh] lg:pt-0">
            <Label className="mb-6">About &amp; Vision</Label>
            <Headline text="Carrying timeless wisdom into daily life." accent="wisdom" />
            <Divider className="mt-8 w-24" />
            <ScrubParagraph
              text="In a world filled with constant distractions, challenges, and uncertainty, TaqwaForever was created to reconnect every Muslim on WhatsApp with the eternal wisdom of Islam, inspiring hearts, nurturing faith, and guiding every step toward a life of purpose, peace, and closeness to Allah."
              className="mt-8 max-w-md"
            />
          </div>
          <div aria-hidden="true" className="hidden lg:block" />
        </div>
      </section>

      <WordStrip words={["إيمان", "Faith", "عِلم", "Knowledge", "صبر", "Patience", "رفيق", "Companion"]} />

      {/* Pinned: Our Story (mihrab, text left) */}
      <PinnedSection shape={2} rail="Our Story" textSide="left">
        <Label className="mb-6">Our Story</Label>
        <Headline
          as="h2"
          text="TaqwaForever was created with a vision to connect everyone with the wisdom and knowledge of faith — to help them face each day with more confidence and belief."
          accent="vision"
        />
        <Divider className="mt-8 w-24" />
        <ScrubParagraph
          text="From students to employees, from professionals to top-level executives, from an ordinary person to a business tycoon — life throws its own challenges every single day. TaqwaForever envisions being the scholar-vetted, Qur'an and Hadith solution source, delivered through its AI companion, for each and every user."
          className="mt-8 max-w-md"
        />
      </PinnedSection>

      {/* Golden Arabic calligraphy image (standalone — no text over it) */}
      <section data-rail="Our Story" className="relative px-5 py-24 md:px-10 md:py-32">
        <figure className="mx-auto max-w-4xl">
          <div className="border border-gold/20 bg-deep p-2 md:p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={STORY_IMAGE_URL} alt="Golden Arabic calligraphy" loading="lazy" className="h-auto w-full" />
          </div>
          <figcaption className="label mt-5 text-center">Golden Arabic calligraphy</figcaption>
        </figure>
      </section>

      {/* Pinned: Our Mission (dome, text right) */}
      <PinnedSection shape={3} rail="Our Mission" textSide="right">
        <Label className="mb-6">Our Mission</Label>
        <Headline
          as="h2"
          text="To make Islamic spiritual and devotional wisdom accessible, personal, and continuous — not by replacing tradition, but by carrying it into the one place people already turn to every morning: WhatsApp."
          accent="WhatsApp"
        />
        <Divider className="mt-8 w-24" />
        <ScrubParagraph text="Alhamdulillah, we are building this for you." className="mt-8 max-w-md" />
      </PinnedSection>

      {/* Pinned: Three Words, Three Meanings (dome held, text left) */}
      <PinnedSection shape={3} rail="Three Words, Three Meanings" textSide="left">
        <Label className="mb-6">Three Words, Three Meanings</Label>
        <Headline as="h2" text="Religion, spirituality, and faith — each used deliberately." accent="faith" />
        <Divider className="mt-8 w-24" />

        <div className="mt-10 max-w-xl">
          {WORD_MEANINGS.map((item) => (
            <div key={item.term}>
              <div data-reveal="rise" className="flex flex-wrap items-baseline gap-x-6 gap-y-1 py-4">
                <h3 className="w-32 shrink-0 font-display text-2xl font-light text-goldlight">{item.term}</h3>
                <p className="min-w-[220px] flex-1 text-[15px] font-light leading-relaxed text-cream/75 md:text-base">{item.definition}</p>
              </div>
              <Divider />
            </div>
          ))}
        </div>
      </PinnedSection>

      {/* Our Values — fact rows with drawing lines */}
      <section data-shape={3} data-text-side="left" data-rail="Our Values" className="relative overflow-hidden px-5 py-28 md:px-10 md:py-40">
        <div className="mx-auto max-w-[1600px]">
          <Label className="mb-6">Our Values</Label>

          <div className="mt-14">
            {VALUES.map((value, i) => (
              <div key={i}>
                <div data-reveal="rise" className="flex flex-col gap-2 py-6 md:flex-row md:items-baseline md:justify-between md:gap-10 md:py-8">
                  <div className="flex items-baseline gap-5">
                    <span className="font-display text-xl font-light italic text-gold">{i + 1}</span>
                    <h3 className="font-display text-2xl font-light leading-snug text-cream md:text-4xl">
                      {value.name}
                      {value.description ? " —" : ""}
                    </h3>
                  </div>
                  {value.description ? (
                    <p className="max-w-md text-[15px] font-light leading-relaxed text-cream/75 md:text-base">{value.description}</p>
                  ) : null}
                </div>
                <Divider />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Decorative background asset (standalone image strip, no text over it) */}
      <section aria-hidden="true" className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={BACKGROUND_IMAGE_URL} alt="" loading="lazy" className="h-[42svh] w-full object-cover md:h-[54svh]" />
      </section>

      {/* Closing lantern — WhatsApp CTA */}
      <section
        data-shape={4}
        data-text-side="center"
        data-rail="Lantern"
        className="relative flex min-h-[70svh] items-center justify-center overflow-hidden px-5 py-28 md:px-10"
      >
        <Rise>
          <GoldButton href={WHATSAPP_URL}>Start Your Journey on WhatsApp</GoldButton>
        </Rise>
      </section>
      {/* Footer renders from the root layout (shared) */}
    </>
  );
}
