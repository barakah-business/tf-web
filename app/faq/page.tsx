import { pageMetadata } from "@/lib/seo";
import { Headline, Label, Divider, Rise, WhatsAppButton } from "@/components/ui";
import FaqAccordion from "@/components/FaqAccordion";
import { WHATSAPP_FLOWS } from "@/lib/whatsapp";
import { FAQS } from "@/lib/faq-data";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.flatMap((category) =>
    category.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    }))
  ),
};

export const metadata = pageMetadata("/faq", "Frequently asked questions about TaqwaForever on WhatsApp — app, AI content, schools of thought, privacy and membership.", "FAQ");

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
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

      {/* End — Contact button (lantern) */}
      <section
        data-shape={4}
        data-text-side="center"
        data-rail="Contact"
        className="relative flex min-h-[80svh] items-center overflow-hidden px-5 py-24 md:px-10"
      >
        <div className="mx-auto flex w-full max-w-[1600px] flex-col items-center text-center">
          <Label className="mb-6">Still have questions?</Label>
          <Headline as="h2" text="We're just one message away." accent="message" />
          <Rise className="mt-12">
            <WhatsAppButton href={WHATSAPP_FLOWS.general}>Connect with <strong className="italic">Ruh</strong> on WhatsApp</WhatsAppButton>
          </Rise>
        </div>
      </section>
      {/* Footer renders from the root layout (shared) */}
    </>
  );
}
