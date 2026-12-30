import { pageMetadata } from "@/lib/seo";
import { Headline, Label, Divider, ScrubParagraph, AddPlaceholder } from "@/components/ui";

export const metadata = pageMetadata("/scholar-council", "Trust that is structural: scholar-vetted source material and a five-layer pipeline behind every TaqwaForever answer.", "Scholar Council & Trust");

const IMAGE_URL = "https://images.hostinger.com/54c1da46-ef47-4cb2-9b98-54b6df955eb5.png";
const BACKGROUND_IMAGE_URL = "https://images.hostinger.com/f9eb0102-5193-4556-9c57-6f1e8141fa35.png";

type ScholarEntry = {
  /** Photo path when supplied by the owner (rendered inside the arch frame); otherwise a geometric pattern. */
  photo: string | null;
  key: string;
};

// Placeholder slots — replace with real entries (name, role, qualifications, bio, photo) when supplied.
// No names, titles or credentials have been invented here.
const SCHOLARS: ScholarEntry[] = [
  { key: "one", photo: null },
  { key: "two", photo: null },
  { key: "three", photo: null },
];

const PIPELINE = [
  {
    term: "Source Selection",
    description: "Scholars identify relevant Qur’anic passages and authentic Hadith.",
  },
  {
    term: "Interpretation Review",
    description: "Scholars validate the interpretation and context.",
  },
  {
    term: "Story Adaptation",
    description: "Real-life storytelling writers shape the teaching into relatable narrative.",
  },
  {
    term: "Scholar Sign-Off",
    description: "Final review before content enters the knowledge base.",
  },
  {
    term: "Format Production",
    description: "Human creators use AI-assisted tools for text, audio, and video delivery.",
  },
];

/** Arch-shaped frame: photo when one has been uploaded, otherwise a geometric lattice pattern. */
function ArchFrame({ photo }: { photo: string | null }) {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-[3/4] w-32 shrink-0 overflow-hidden border border-gold/30 sm:w-40 md:w-44"
      style={{ borderRadius: "50% 50% 0 0 / 32% 32% 0 0", backgroundColor: "#020A08" }}
    >
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo} alt="" className="h-full w-full object-cover" />
      ) : (
        <>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, rgba(217,179,108,0.16) 0 1px, transparent 1px 22px), repeating-linear-gradient(-45deg, rgba(217,179,108,0.16) 0 1px, transparent 1px 22px), radial-gradient(ellipse 70% 50% at 50% 38%, rgba(217,179,108,0.10), transparent 70%)",
            }}
          />
          <div className="absolute left-1/2 top-[38%] h-10 w-10 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-gold/40 md:h-12 md:w-12" />
          <div className="absolute left-1/2 top-[38%] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-emerald/70" />
        </>
      )}
    </div>
  );
}

function ScholarRow({ scholar, index }: { scholar: ScholarEntry; index: number }) {
  return (
    <article
      data-reveal="rise"
      className="flex flex-col gap-6 border-t border-gold/15 py-10 last:border-b sm:flex-row sm:gap-10 md:py-12"
    >
      <ArchFrame photo={scholar.photo} />

      <div className="min-w-0 flex-1">
        <h3 className="font-display text-4xl font-light leading-[1.05] text-cream md:text-5xl">
          [ADD: scholar {scholar.key} name]
        </h3>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="label text-goldlight">[ADD: scholar {scholar.key} role]</span>
          <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rotate-45 bg-emerald/80" />
          <span className="label text-goldlight">[ADD: scholar {scholar.key} qualifications]</span>
          <span className="sr-only">Scholar {index + 1}</span>
        </div>

        <p className="mt-5 max-w-xl text-[15px] font-light leading-relaxed text-cream/75 md:text-base">
          [ADD: scholar {scholar.key} short bio — to be provided]
        </p>
      </div>
    </article>
  );
}

/**
 * Scholar Council & Trust page explaining the five-layer scholarly validation pipeline and council directory.
 */
export default function ScholarCouncilPage() {
  return (
    <>
      {/* Hero — mihrab arch framing the headline */}
      <section
        data-shape={2}
        data-text-side="left"
        data-rail="Scholar Council & Trust"
        className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-24 pt-32 md:px-10"
      >
        <div className="mx-auto grid w-full max-w-[1600px] items-center gap-10 lg:grid-cols-2">
          <div className="min-w-0 pt-[24svh] lg:pt-0">
            <div className="relative mx-auto max-w-xl px-6 pb-12 pt-20 text-center md:px-12">
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <path
                  d="M4 100 V42 C4 22 22 12 50 3 C78 12 96 22 96 42 V100"
                  fill="none"
                  stroke="rgba(217,179,108,0.4)"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M9 100 V44 C9 26 24 16 50 8 C76 16 91 26 91 44 V100"
                  fill="none"
                  stroke="rgba(217,179,108,0.18)"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <div className="relative">
                <Label className="mb-6">Scholar Council &amp; Trust</Label>
                <Headline text="Trust that is structural, not just a promise." accent="structural" />
                <Divider className="mx-auto mt-8 w-24" />
                <ScrubParagraph
                  text="AI-driven spirituality raises a real question: how do we know what an AI companion tells us is trustworthy? Our answer is built into the process."
                  className="mx-auto mt-8 max-w-md"
                />
              </div>
            </div>
          </div>
          <div aria-hidden="true" className="hidden lg:block" />
        </div>
      </section>

      {/* Statement */}
      <section data-rail="Scholars Determine the Truth" className="relative px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <blockquote className="font-body text-3xl font-light leading-snug text-cream md:text-5xl">
            Scholars determine the truth. AI determines the format.
          </blockquote>
          <ScrubParagraph
            text="Every piece of content — whether text, image, audio, or video — begins with scholar-vetted source material from the Qur'an, authentic Hadith, and established Islamic scholarship. Only after scholarly validation does content move into production, where human creators use AI-assisted tools to bring that validated wisdom to life in formats people actually engage with."
            className="mx-auto mt-10 max-w-3xl text-left"
          />
        </div>
      </section>

      {/* Qur'an on a stand image (standalone — no text over it) */}
      <section data-rail="Scholar Council & Trust" className="relative px-5 pb-24 md:px-10 md:pb-32">
        <figure className="mx-auto max-w-4xl">
          <div className="border border-gold/20 bg-deep p-2 md:p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMAGE_URL} alt="Qur'an on a stand" loading="lazy" className="h-auto w-full" />
          </div>
          <figcaption className="label mt-5 text-center">Qur&apos;an on a stand</figcaption>
        </figure>
      </section>

      {/* The Five-Layer Pipeline — editorial rows with thin lines */}
      <section data-rail="Five-Layer Pipeline" className="relative px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <Label className="mb-10">The Five-Layer Pipeline — Mashallah</Label>
          <div>
            {PIPELINE.map((step, i) => (
              <div key={step.term} data-reveal="rise" className="flex gap-6 border-t border-gold/15 py-8 last:border-b md:gap-10 md:py-10">
                <span className="w-10 shrink-0 font-display text-2xl font-light italic text-gold">{i + 1}</span>
                <div className="min-w-0">
                  <h2 className="font-display text-3xl font-light leading-snug text-cream md:text-4xl">{step.term}</h2>
                  <p className="mt-2.5 max-w-xl text-[15px] font-light leading-relaxed text-cream/75 md:text-base">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What This Means for You / A Companion, Not a Mufti */}
      <section data-rail="What This Means for You" className="relative px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1600px]">
          <div className="max-w-3xl">
            <Label className="mb-6">What This Means for You</Label>
            <ScrubParagraph
              text="When TaqwaForever explains the significance of Ramadan, reflects on a verse from the Qur'an, or tells a story about patience drawn from the lives of the Prophets, that content has already been reviewed and approved by a qualified scholar — before AI ever delivered it to you."
            />
          </div>

          <Divider className="my-16" />

          <div className="max-w-3xl">
            <Label className="mb-6">A Companion, Not a Mufti</Label>
            <ScrubParagraph
              text="Your companion is designed to guide, not to issue religious rulings or replace qualified human scholarship. Every interaction is an invitation to reflection — never a declaration of absolute ruling. We actively encourage deeper study and connection with qualified scholars alongside your daily conversations."
            />
          </div>
        </div>
      </section>

      {/*
        Editorial scholar list (solid section background — no particles behind it).
        Names, roles, qualifications, bios and photos are still to be supplied.
      */}
      <section
        data-rail="Scholar Council"
        className="relative px-5 py-24 text-cream md:px-10 md:py-32"
        style={{ backgroundColor: "#04120E" }}
      >
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-10 flex flex-wrap items-baseline gap-x-8 gap-y-3">
            <h2 className="sr-only">Scholar Council</h2>
            <Label className="mb-0">Scholar Council</Label>
            <AddPlaceholder>list introduction — optional</AddPlaceholder>
          </div>

          <div>
            {SCHOLARS.map((scholar, i) => (
              <ScholarRow key={scholar.key} scholar={scholar} index={i} />
            ))}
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
