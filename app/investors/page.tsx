import { pageMetadata } from "@/lib/seo";
import { Headline, SmallTitle, Label, Divider, AddPlaceholder, GoldButton, Rise } from "@/components/ui";

export const metadata = pageMetadata("/investors", "Be part of something bigger than a business — building the future of Islamic digital companionship on WhatsApp.", "Investors");

const WHATSAPP_URL = "https://wa.me/0000000000";
const BACKGROUND_IMAGE_URL = "https://images.hostinger.com/f9eb0102-5193-4556-9c57-6f1e8141fa35.png";
const MEETING_IMAGE_URL =
  "https://horizons-cdn.hostinger.com/62b39015-1fe6-45a4-b025-18060f6561c5/4d8d5e4632a6e24b3f33ab1711be47a3.png";
const GATHERING_IMAGE_URL =
  "https://horizons-cdn.hostinger.com/62b39015-1fe6-45a4-b025-18060f6561c5/fac204667ee691b968ac5d439c71b777.png";

// Opportunity points — each row is the supplied wording split at its em dash.
const OPPORTUNITY_POINTS: Array<{ lead: string | null; text: string }> = [
  {
    lead: null,
    text: "1 billion+ WhatsApp users across South Asia, the Gulf, and the global Muslim diaspora already check the app first thing every morning.",
  },
  {
    lead: "Zero-friction distribution",
    text: "no app download, no onboarding funnel, no adoption barrier.",
  },
  {
    lead: "A trust architecture competitors can’t easily copy",
    text: "every piece of content is scholar-vetted before reaching a single user.",
  },
  {
    lead: "A global diaspora market",
    text: "Muslim communities in the US, UK, Gulf, and Southeast Asia are underserved by anything built specifically for them in this format.",
  },
];

// Why This, Why Now points — supplied wording split at the em dash, on the drawing line.
const WHY_POINTS = [
  {
    title: "The AI moment has arrived",
    text: "personalized, scripture-grounded guidance at scale wasn’t possible five years ago. It is now.",
  },
  {
    title: "WhatsApp-first is the unlock",
    text: "we start where the user already is, with no adoption battle to fight.",
  },
  {
    title: "Faith-tech is an emerging, underinvested category",
    text: "most spiritual-tech investment has gone to generic wellness apps.",
  },
  {
    title: "Multiple revenue pathways",
    text: "membership tiers, sponsored content partnerships, diaspora-market expansion, and B2B licensing of the scholar-validation infrastructure itself.",
  },
];

// Placeholder figures — only real figures supplied by the owner should ever
// replace these, always shown with their date. No count-up animation.
const FIGURES = ["one", "two", "three"];

function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <Label className="mb-5">{label}</Label>
      <SmallTitle>{title}</SmallTitle>
    </div>
  );
}

function FramedImage({ src, caption }: { src: string; caption: string }) {
  return (
    <figure className="mx-auto max-w-4xl">
      <div className="border border-gold/20 bg-deep p-2 md:p-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={caption} loading="lazy" className="h-auto w-full" />
      </div>
      <figcaption className="label mt-5 text-center">{caption}</figcaption>
    </figure>
  );
}

/**
 * Investors page outlining the market opportunity, growth vision, timing rationale, and inquiry details.
 */
export default function InvestorsPage() {
  return (
    <>
      {/*
        Calmer than Home by design: no pinned sections, no drifting words,
        no scrub-brightening paragraphs — gentle rises only.
      */}

      {/* Hero — eight-pointed star, restrained headline */}
      <section
        data-shape={0}
        data-text-side="left"
        data-rail="Investors"
        className="relative flex min-h-[90svh] items-center overflow-hidden px-5 pt-24 md:px-10"
      >
        <div className="mx-auto grid w-full max-w-[1600px] items-center gap-10 lg:grid-cols-2">
          <div className="min-w-0 pt-[26svh] lg:pt-0">
            <Label className="mb-6">Investors</Label>
            <Headline text="Be part of something bigger than a business." accent="bigger" />
            <Divider className="mt-8 w-24" />
            <p data-reveal="rise" className="mt-8 max-w-md text-[15px] font-light leading-relaxed text-cream/80 md:text-base">
              TaqwaForever is building the future of Islamic digital companionship by combining timeless Islamic
              wisdom with the convenience of WhatsApp, helping Muslims strengthen their connection with faith every
              day.
            </p>
          </div>
          <div aria-hidden="true" className="hidden lg:block" />
        </div>
      </section>

      {/* Introduction */}
      <section data-rail="Introduction" className="relative px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <Label className="mb-10">Introduction</Label>
          <p data-reveal="rise" className="max-w-2xl text-base font-light leading-relaxed text-cream/80 md:text-lg">
            We&apos;re building the WhatsApp-native infrastructure for Islamic faith and spiritual guidance —
            scholar-validated, AI-delivered, and designed for real life. We&apos;re inviting a small circle of aligned
            investors to be part of this journey from the ground up.
          </p>

          <div className="mt-16">
            <FramedImage src={MEETING_IMAGE_URL} caption="Investors meeting discussion" />
          </div>
        </div>
      </section>

      {/* The Opportunity */}
      <section data-rail="The Opportunity" className="relative px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <Label className="mb-6">The Opportunity</Label>
          <Headline as="h2" text="A category with no direct competitor. Alhamdulillah." accent="competitor" />
          <p data-reveal="rise" className="mt-8 max-w-2xl text-base font-light leading-relaxed text-cream/80 md:text-lg">
            There is currently no WhatsApp-native, scholar-validated, AI-powered Islamic spiritual companion
            operating at scale — anywhere. TaqwaForever is positioned to define this category before anyone else
            enters it.
          </p>

          <div className="mt-14 max-w-4xl">
            {OPPORTUNITY_POINTS.map((point, i) => (
              <div key={i} data-reveal="rise" className="border-t border-gold/15 py-6 last:border-b">
                {point.lead ? (
                  <p className="text-base font-light leading-relaxed text-cream/80 md:text-lg">
                    <span className="font-body text-2xl font-light text-cream">{point.lead} — </span>
                    {point.text}
                  </p>
                ) : (
                  <p className="font-body text-2xl font-light leading-snug text-cream md:text-3xl">{point.text}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Vision */}
      <section data-rail="Our Vision" className="relative px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <Label className="mb-6">Our Vision</Label>
          <Headline as="h2" text="1 million users. One year. One message at a time." accent="million" />
          <p data-reveal="rise" className="mt-8 max-w-2xl text-base font-light leading-relaxed text-cream/80 md:text-lg">
            Our target is to onboard 1 million users across India and abroad within the first 12 months — not
            through paid acquisition alone, but through a product people genuinely want to return to every day. A
            daily habit loop, built on trust, delivered where people already are.
          </p>
          <p data-reveal="rise" className="mt-6 max-w-2xl text-base font-light leading-relaxed text-cream/80 md:text-lg">
            Every user who joins isn&apos;t a download statistic — they&apos;re a daily, recurring conversation. That&apos;s the
            foundation of long-term retention, and long-term retention is what builds real enterprise value.
          </p>

          <div className="mt-16">
            <FramedImage src={GATHERING_IMAGE_URL} caption="Community gathering for Islamic faith" />
          </div>
        </div>
      </section>

      {/* Why This, Why Now — vertical line draws as you scroll */}
      <section data-rail="Why This, Why Now" className="relative px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <Label className="mb-10">Why This, Why Now</Label>

          <div data-draw-scope className="relative ml-2 max-w-2xl pl-12 md:ml-6">
            <div
              data-draw-line-y
              aria-hidden="true"
              className="absolute bottom-0 left-[7px] top-0 w-px bg-gradient-to-b from-gold/70 via-gold/40 to-gold/20"
            />
            {WHY_POINTS.map((point, i) => (
              <div key={i} data-reveal="rise" className="relative pb-14 last:pb-2">
                <span
                  aria-hidden="true"
                  className="absolute -left-12 top-1.5 h-[15px] w-[15px] rotate-45 border border-gold bg-ink"
                />
                <h3 className="font-display text-2xl font-light leading-snug text-cream md:text-3xl">{point.title}</h3>
                <p className="mt-2.5 max-w-xl text-[15px] font-light leading-relaxed text-cream/75 md:text-base">
                  {point.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Model + figures (static, dated, no count-up) — wording still to be supplied */}
      <section data-rail="Model" className="relative px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <SectionHeading label="Model" title="[ADD: model title]" />
          <p data-reveal="rise" className="max-w-2xl text-base font-light leading-relaxed text-cream/80 md:text-lg">
            [ADD: model text — to be provided]
          </p>

          <div className="mt-16 grid gap-px border border-gold/20 bg-gold/20 sm:grid-cols-3">
            {FIGURES.map((n) => (
              <div key={n} data-reveal="rise" className="bg-ink px-7 py-9">
                <div className="font-display text-4xl font-light text-cream md:text-5xl">[ADD: figure]</div>
                <p className="mt-4 text-sm font-light text-cream/70">[ADD: figure {n} label]</p>
                <p className="label mt-3">[ADD: figure {n} date]</p>
              </div>
            ))}
          </div>
          <p data-reveal="rise" className="mt-5 text-sm font-light text-cream/60">
            [ADD: figures note — source and basis of preparation, to be provided]
          </p>
        </div>
      </section>

      {/* What We're Looking For */}
      <section data-rail="What We're Looking For" className="relative px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <div className="max-w-2xl">
            <Label className="mb-6">What We&apos;re Looking For</Label>
            <p data-reveal="rise" className="text-base font-light leading-relaxed text-cream/80 md:text-lg">
              We&apos;re not looking for a large syndicate. We&apos;re looking for a small number of investors who understand
              this space, believe in the mission, and want to be part of building something meaningful from an early
              stage. If that&apos;s you, we&apos;d love to talk.
            </p>

            <div className="mt-10 space-y-4 text-base font-light text-cream/85">
              <p data-reveal="rise">
                Email: [insert email]
              </p>
              <p data-reveal="rise">
                WhatsApp: [insert number/link]
              </p>
              <p data-reveal="rise" className="text-cream/70">
                We typically respond within 24–48 hours.
              </p>
            </div>

            <Rise className="mt-10">
              <GoldButton href={WHATSAPP_URL}>Get In Touch</GoldButton>
            </Rise>
          </div>
        </div>
      </section>

      {/* Documents — listed only; files are linked here once supplied */}
      <section data-rail="Documents" className="relative px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <SectionHeading label="Documents" title="[ADD: documents title]" />
          <div className="max-w-3xl">
            {["one", "two", "three"].map((n) => (
              <div
                key={n}
                data-reveal="rise"
                className="flex flex-wrap items-baseline justify-between gap-3 border-t border-gold/15 py-5 last:border-b"
              >
                <AddPlaceholder>{`document ${n} name`}</AddPlaceholder>
                <span className="text-sm font-light text-cream/60">
                  [ADD: document {n} date / format — to be provided]
                </span>
              </div>
            ))}
          </div>
          <p data-reveal="rise" className="mt-6 max-w-2xl text-sm font-light text-cream/60">
            [ADD: how documents are obtained — file download or on request, to be provided]
          </p>
        </div>
      </section>

      {/* Disclaimer — plainly readable, no returns language anywhere on this page */}
      <section data-rail="Disclaimer" className="relative px-5 pb-32 pt-4 md:px-10 md:pb-40">
        <div className="mx-auto max-w-[1600px]">
          <div className="border border-gold/25 bg-deep/70 px-6 py-10 md:px-10 md:py-12">
            <Label className="mb-6">Disclaimer</Label>
            <div className="max-w-3xl space-y-5 text-base font-light leading-relaxed text-cream/90">
              <p>[ADD: disclaimer text — to be provided]</p>
              <p>[ADD: risk and regulatory wording — to be provided]</p>
            </div>
          </div>
        </div>
      </section>

      {/* Decorative background asset (standalone image strip, no text over it) */}
      <section aria-hidden="true" className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={BACKGROUND_IMAGE_URL} alt="" loading="lazy" className="h-[42svh] w-full object-cover md:h-[54svh]" />
      </section>
      {/* Footer renders from the root layout (shared) */}
    </>
  );
}
