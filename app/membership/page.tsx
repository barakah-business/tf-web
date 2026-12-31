import { pageMetadata } from "@/lib/seo";
import { Headline, Label, Divider, ScrubParagraph, Rise, WhatsAppButton } from "@/components/ui";
import MembershipPlans from "@/components/MembershipPlans";

export const metadata = pageMetadata("/membership", "Guidance for every kind of seeker — Bismillah, SubhanAllah, Alhamdulillah and MashaAllah plans with scholar-validated guidance on WhatsApp.", "Membership");

import { WHATSAPP_FLOWS } from "@/lib/whatsapp";
const WHATSAPP_URL = WHATSAPP_FLOWS.general;


/**
 * Membership page displaying subscription plans, rationale, and membership terms.
 */
export default function MembershipPage() {
  return (
    <>
      {/* Hero — star */}
      <section
        data-shape={0}
        data-text-side="left"
        data-rail="Membership"
        className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pt-24 md:px-10"
      >
        <div className="mx-auto grid w-full max-w-[1600px] items-center gap-10 lg:grid-cols-2">
          <div className="min-w-0 pt-[26svh] lg:pt-0">
            <Label className="mb-6">Membership</Label>
            <Headline text="Guidance for every kind of seeker." accent="seeker" />
            <Divider className="mt-8 w-24" />
            <ScrubParagraph
              text="From someone just beginning to explore, to those seeking a daily faith companion woven deeply into their life."
              className="mt-8 max-w-md"
            />
          </div>
          <div aria-hidden="true" className="hidden lg:block" />
        </div>
      </section>

      {/* Plans — tall arch-topped cards, rising one after another */}
      <section data-rail="Plans" className="relative px-5 py-28 md:px-10 md:py-36">
        <div className="mx-auto max-w-[1600px]">
          <h2 className="sr-only">Plans</h2>
          <Label className="mb-16">Plans</Label>

          <MembershipPlans />
        </div>
      </section>

      {/* Why Membership */}
      <section data-rail="Why Membership" className="relative px-5 pb-28 md:px-10 md:pb-36">
        <div className="mx-auto max-w-[1600px]">
          <div className="max-w-3xl">
            <Label className="mb-6">Why Membership</Label>
            <p data-reveal="rise" className="text-base font-light leading-relaxed text-cream/85 md:text-lg">
              Every tier is built on the same trust foundation — scholar-validated content, delivered on WhatsApp,
              shaped for real life. Higher tiers simply mean deeper personalization and richer content formats,
              never different quality of truth.
            </p>
            <Rise className="mt-10">
              <WhatsAppButton href={WHATSAPP_URL}>Choose Your Path</WhatsAppButton>
            </Rise>
          </div>
        </div>
      </section>

      {/* Terms */}
      <section data-rail="Terms" className="relative px-5 pb-28 md:px-10 md:pb-36">
        <div className="mx-auto max-w-[1600px]">
          <div className="border border-gold/20 bg-deep/60 px-6 py-10 md:px-10 md:py-12">
            <Label className="mb-6">Terms</Label>
            <div className="max-w-3xl space-y-5 text-base font-light leading-relaxed text-cream/85">
              <p>
                Membership plans are intended for personal daily guidance on WhatsApp and may be cancelled before the
                next renewal period.
              </p>
              <p>
                Complete billing cycle, cancellation, and WhatsApp activation details are presented clearly
                before you confirm any subscription. No payment is taken online through this website.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing lantern */}
      <section
        data-shape={4}
        data-text-side="left"
        data-rail="CTA"
        className="relative flex min-h-[100svh] items-center overflow-hidden px-5 py-28 md:px-10"
      >
        <div className="mx-auto grid w-full max-w-[1600px] items-center gap-10 lg:grid-cols-2">
          <div className="min-w-0 pt-[24svh] lg:pt-0">
            <Label className="mb-6">Begin Today</Label>
            <Headline as="h2" text="Guidance shaped for your everyday life." accent="everyday" />
            <Divider className="mt-8 w-24" />
            <ScrubParagraph
              text="Start on WhatsApp with no app to install. Receive scholar-validated daily reflections rooted in the Qur'an and authentic Hadith whenever you need them."
              className="mt-8 max-w-md"
            />
            <Rise className="mt-10">
              <WhatsAppButton href={WHATSAPP_URL}>Choose Your Path</WhatsAppButton>
            </Rise>
          </div>
          <div aria-hidden="true" className="hidden lg:block" />
        </div>
      </section>
      {/* Footer renders from the root layout (shared) */}
    </>
  );
}
