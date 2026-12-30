import type { Metadata } from "next";
import { Headline, Label, Divider, GoldButton, Rise } from "@/components/ui";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata: Metadata = { title: "FAQ" };

export default function FaqPage() {
  return (
    <>
      {/* Short hero (80vh) — crescent */}
      <section
        data-shape={1}
        data-text-side="left"
        data-rail="FAQ"
        className="relative flex items-center overflow-hidden px-5 pt-28 md:px-10"
        style={{ minHeight: "80svh" }}
      >
        <div className="mx-auto grid w-full max-w-[1600px] items-center gap-10 lg:grid-cols-2">
          <div className="min-w-0 pt-[22svh] lg:pt-0">
            <Label className="mb-6">FAQ</Label>
            <Headline text="Frequently asked questions." accent="questions" />
            <Divider className="mt-8 w-24" />
          </div>
          <div aria-hidden="true" className="hidden lg:block" />
        </div>
      </section>

      {/*
        Accordion on a solid background — no particles behind the answers.
        The fixed canvas sits below this opaque section.
      */}
      <section
        data-rail="Questions"
        className="relative px-5 py-24 text-cream md:px-10 md:py-32"
        style={{ backgroundColor: "#04120E" }}
      >
        <div className="mx-auto max-w-[1600px]">
          <FaqAccordion />
        </div>
      </section>

      {/* Decorative background asset (standalone image strip, no text over it) */}
      <section aria-hidden="true" className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.hostinger.com/f9eb0102-5193-4556-9c57-6f1e8141fa35.png"
          alt=""
          loading="lazy"
          className="h-[42svh] w-full object-cover md:h-[54svh]"
        />
      </section>

      {/* End — Contact button (lantern) */}
      <section
        data-shape={4}
        data-text-side="center"
        data-rail="Contact"
        className="relative flex min-h-[80svh] items-center overflow-hidden px-5 py-24 md:px-10"
      >
        <div className="mx-auto flex w-full max-w-[1600px] flex-col items-center text-center">
          <Label className="mb-6">[ADD: still have questions label]</Label>
          <Headline as="h2" text="[ADD: closing headline]" />
          <Rise className="mt-12">
            <GoldButton href="/contact">Contact</GoldButton>
          </Rise>
        </div>
      </section>
      {/* Footer renders from the root layout (shared) */}
    </>
  );
}
