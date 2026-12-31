import { pageMetadata } from "@/lib/seo";
import type { ReactNode } from "react";
import { Headline, Label, Divider, ScrubParagraph, GoldButton, Rise } from "@/components/ui";
import WordStrip from "@/components/WordStrip";

export const metadata = pageMetadata("/partners", "Build a Legacy of Faith. Create Lasting Impact as the exclusive TaqwaForever City Partner in your city.", "City Partners");

const WHATSAPP_URL = "https://wa.me/0000000000";
const BACKGROUND_IMAGE_URL = "https://images.hostinger.com/f9eb0102-5193-4556-9c57-6f1e8141fa35.png";
const COMMUNITY_IMAGE_URL = "https://horizons-cdn.hostinger.com/62b39015-1fe6-45a4-b025-18060f6561c5/a465fc7f438707a623cc56a8b821cef5.png";
const WHATSAPP_IMAGE_URL = "https://horizons-cdn.hostinger.com/62b39015-1fe6-45a4-b025-18060f6561c5/46e9efd90a8541bde0a6915059a3f6a9.png";

/**
 * Partner logos, uploaded by the site owner and shown unaltered on ivory tiles.
 * Leave empty until logos are supplied — the grid is omitted entirely while empty.
 * Entries: { src: "/partners/<file>", alt: "<partner name>" }
 */
const PARTNER_LOGOS: Array<{ src: string; alt: string }> = [];

const WHY_ITEMS = [
  "AI-powered personal guidance",
  "WhatsApp-first accessibility",
  "Daily faith-based learning",
  "Community engagement",
  "Local merchant marketplace",
  "Educational resources",
  "Events and announcements",
  "Continuous innovation & upgrades",
];

const COMMITMENT_ITEMS = [
  "A continuously evolving AI-powered SaaS platform",
  "Ongoing product development",
  "Technical support",
  "Training and onboarding",
  "Marketing resources",
  "Social media content",
  "Brand visibility",
  "Performance insights",
];

const IDEAL_FOR = [
  "Entrepreneurs",
  "Business leaders",
  "Community builders",
  "Professionals",
  "Organizations",
  "Educators",
  "Individuals who believe in combining purpose with innovation",
];

function PinnedBlock({ shape, rail, textSide, children }: { shape: number; rail: string; textSide: "left" | "right"; children: ReactNode }) {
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

/** Two-column list of exact phrases, each row closed by a drawing line. */
function PhraseRows({ items, large = false }: { items: string[]; large?: boolean }) {
  return (
    <div className="grid gap-x-12 border-b border-gold/15 md:grid-cols-2">
      {items.map((item) => (
        <div key={item} data-reveal="rise" className="border-t border-gold/15 py-4">
          <p className={large ? "font-body text-2xl font-light text-cream" : "font-light text-cream/85 md:text-lg"}>{item}</p>
        </div>
      ))}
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
 * City Partners page presenting the TaqwaForever City Partner Program, commitment, and inquiry CTA.
 */
export default function PartnersPage() {
  return (
    <>
      {/* Hero — dome */}
      <section
        data-shape={3}
        data-text-side="left"
        data-rail="City Partners"
        className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pt-24 md:px-10"
      >
        <div className="mx-auto grid w-full max-w-[1600px] items-center gap-10 lg:grid-cols-2">
          <div className="min-w-0 pt-[26svh] lg:pt-0">
            <Label className="mb-6">City Partners</Label>
            <Headline text="Build a Legacy of Faith. Create Lasting Impact." accent="Legacy" />
            <Divider className="mt-8 w-24" />
            <ScrubParagraph
              text="More than a business — a mission with purpose. Become the exclusive TaqwaForever City Partner and help build a trusted digital community that serves people for years to come."
              className="mt-8 max-w-md"
            />
          </div>
          <div aria-hidden="true" className="hidden lg:block" />
        </div>
      </section>

      <WordStrip words={["شكر", "Gratitude", "أمل", "Hope", "رحمة", "Mercy", "رفيق", "Companion"]} reverse />

      {/* Pinned: Introduction (dome held, text left) */}
      <PinnedBlock shape={3} rail="Introduction" textSide="left">
        <Label className="mb-6">Introduction</Label>
        <ScrubParagraph
          text="Throughout history, those who have contributed to spreading knowledge, strengthening communities, and supporting meaningful causes have left behind a legacy that continues to benefit generations."
          className="max-w-md"
        />
        <ScrubParagraph
          text="TaqwaForever was created with a simple yet powerful vision — to use technology, artificial intelligence, and authentic content to help people strengthen their connection with faith, learn every day, support one another, and build stronger communities."
          className="mt-6 max-w-md"
        />
        <ScrubParagraph text="Today, you have the opportunity to become part of that vision." className="mt-6 max-w-md" />
      </PinnedBlock>

      {/* Community leaders image */}
      <section data-rail="Introduction" className="relative px-5 py-24 md:px-10 md:py-32">
        <FramedImage src={COMMUNITY_IMAGE_URL} caption="Community leaders collaborating in partnership" />
      </section>

      {/* Pinned: Your Role (lantern, text right) */}
      <PinnedBlock shape={4} rail="Your Role" textSide="right">
        <Label className="mb-6">Your Role</Label>
        <Headline as="h2" text="Become the Exclusive TaqwaForever City Partner" accent="Exclusive" />
        <Divider className="mt-8 w-24" />
        <ScrubParagraph
          text="As a TaqwaForever City Partner, you won't simply represent a technology platform — you will help establish a digital ecosystem that serves individuals, families, community organizations, educators, scholars, merchants, and service providers across your city."
          className="mt-8 max-w-md"
        />
        <ScrubParagraph
          text="Your role is to nurture and grow a trusted platform that brings people together through knowledge, values, service, and meaningful engagement. Together, we can make authentic faith-based guidance more accessible while supporting local communities through modern technology."
          className="mt-6 max-w-md"
        />
      </PinnedBlock>

      {/* Why TaqwaForever */}
      <section data-rail="Why TaqwaForever" className="relative px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <Label className="mb-6">Why TaqwaForever</Label>
          <Headline as="h2" text="One intelligent platform. Built for long-term community impact." accent="platform" />
          <div className="mt-14 max-w-5xl">
            <PhraseRows items={WHY_ITEMS} />
          </div>
        </div>
      </section>

      {/* Pinned: A Meaningful Opportunity (star repeat, text left) */}
      <PinnedBlock shape={5} rail="A Meaningful Opportunity" textSide="left">
        <Label className="mb-6">A Meaningful Opportunity</Label>
        <ScrubParagraph
          text="Every generation is presented with opportunities to contribute to something greater than themselves. TaqwaForever is an invitation to help build a platform that encourages learning, strengthens values, supports communities, and creates opportunities for local organizations and businesses to thrive together."
          className="max-w-md"
        />
        <ScrubParagraph
          text="If this vision resonates with you, we invite you to consider whether this is a journey you would like to be part of."
          className="mt-6 max-w-md"
        />
      </PinnedBlock>

      {/* Our Commitment */}
      <section data-rail="Our Commitment" className="relative px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <Label className="mb-6">Our Commitment</Label>
          <Headline as="h2" text="You Build Community Connections. We Power Their Digital Experience." accent="Power" />
          <Divider className="mt-8 w-24" />
          <ScrubParagraph
            text="As your technology partner, we handle the platform so you can concentrate on building relationships, growing your local network, and serving your community."
            className="mt-8 max-w-2xl"
          />

          <div className="mt-16">
            <FramedImage src={WHATSAPP_IMAGE_URL} caption="WhatsApp city network on a smartphone" />
          </div>

          <p data-reveal="rise" className="label mb-8 mt-20">
            We provide:
          </p>
          <div className="max-w-5xl">
            <PhraseRows items={COMMITMENT_ITEMS} />
          </div>
        </div>
      </section>

      {/* Exclusive Leadership in Your City */}
      <section data-rail="Exclusive Leadership" className="relative px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <div className="max-w-3xl">
            <Label className="mb-6">Exclusive Leadership in Your City</Label>
            <ScrubParagraph text="Every TaqwaForever City Partner receives an exclusive territory to develop the TaqwaForever ecosystem within their city. You will have the opportunity to build local partnerships, engage community organizations, support merchants, and expand the platform with the assistance of Zone Partners and a structured growth network." />
            <ScrubParagraph text="Together, we can build a trusted digital community that serves people for years to come." className="mt-6" />
          </div>
        </div>
      </section>

      {/* Build Something That Lasts */}
      <section data-rail="Build Something That Lasts" className="relative px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <Label className="mb-10">Build Something That Lasts</Label>
          <div className="max-w-3xl">
            {["Businesses — create income.", "Communities — create belonging.", "Purpose — creates legacy."].map((line) => (
              <div key={line} data-reveal="rise" className="border-t border-gold/15 py-5 last:border-b">
                <p className="font-body text-3xl font-light text-cream md:text-4xl">{line}</p>
              </div>
            ))}
          </div>
          <ScrubParagraph
            text="TaqwaForever brings these together by combining technology, service, and community-building into one shared mission. If you believe technology can be used to create positive impact while building a sustainable business, TaqwaForever is designed for people like you."
            className="mt-10 max-w-3xl"
          />
        </div>
      </section>

      {/* Is This Opportunity for You? */}
      <section data-rail="Is This Opportunity for You?" className="relative px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <Label className="mb-6">Is This Opportunity for You?</Label>
          <h3 data-reveal="rise" className="font-display text-2xl font-light italic text-goldlight md:text-3xl">
            The City Partner Program is ideal for
          </h3>
          <div className="mt-12 max-w-5xl">
            <PhraseRows items={IDEAL_FOR} large />
          </div>
          <ScrubParagraph
            text="No technology background is required. What matters most is your commitment to building and serving your local community. Mashallah."
            className="mt-10 max-w-2xl"
          />
        </div>
      </section>

      {/* Decorative background asset (standalone image strip, no text over it) */}
      <section aria-hidden="true" className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={BACKGROUND_IMAGE_URL} alt="" loading="lazy" className="h-[42svh] w-full object-cover md:h-[54svh]" />
      </section>

      {/* Begin the Conversation — closing enquiry */}
      <section
        data-shape={6}
        data-text-side="center"
        data-rail="Begin the Conversation"
        className="relative flex min-h-[90svh] items-center overflow-hidden px-5 py-28 md:px-10"
      >
        <div className="mx-auto flex w-full max-w-[1600px] flex-col items-center text-center">
          <Label className="mb-6">Begin the Conversation</Label>
          <Headline as="h2" text="Every meaningful journey begins with a single step." accent="journey" />
          <ScrubParagraph
            text="If you believe you can contribute to building a stronger, more connected faith-based community through technology, we would be delighted to learn more about you. Connect with our team on WhatsApp to discover how the City Partner Program works, discuss your city, and explore whether this opportunity is the right fit for you."
            className="mx-auto mt-8 max-w-2xl text-left"
          />
          <p data-reveal="rise" className="mt-8 font-body text-2xl font-light italic text-goldlight">
            Your city could be the next chapter in the TaqwaForever journey.
          </p>
          <Rise className="mt-12">
            <GoldButton href={WHATSAPP_URL}>Connect on WhatsApp</GoldButton>
          </Rise>
        </div>
      </section>

      {/* Partner logos — only rendered once logos have been uploaded; shown unaltered on ivory tiles */}
      {PARTNER_LOGOS.length > 0 ? (
        <section data-rail="Our Partners" className="relative px-5 py-24 md:px-10 md:py-32">
          <div className="mx-auto max-w-[1600px]">
            <Label className="mb-10">Our Partners</Label>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {PARTNER_LOGOS.map((logo) => (
                <div key={logo.src} data-reveal="rise" className="flex items-center justify-center bg-[#F5EFE0] px-6 py-10">
                  {/* Logos are shown exactly as supplied — no filters or recolouring */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={logo.src} alt={logo.alt} className="max-h-16 w-auto object-contain" />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      {/* Footer renders from the root layout (shared) */}
    </>
  );
}
