import { pageMetadata } from "@/lib/seo";
import { Headline, Label, Divider, ScrubParagraph, GoldButton, Rise } from "@/components/ui";

export const metadata = pageMetadata("/membership", "Guidance for every kind of seeker — Bismillah, SubhanAllah and Alhamdulillah plans with scholar-validated guidance on WhatsApp.", "Membership");

const WHATSAPP_URL = "https://wa.me/0000000000";
const BACKGROUND_IMAGE_URL = "https://images.hostinger.com/f9eb0102-5193-4556-9c57-6f1e8141fa35.png";

type Plan = {
  name: string;
  badge?: string;
  price: string;
  description: string;
  benefits: string[];
  cta: string;
};

const PLANS: Plan[] = [
  {
    name: "Bismillah — The Beginning",
    price: "Free",
    description:
      "Begin your journey towards a stronger connection with Allah through authentic Islamic knowledge, daily remembrance, and personalized guidance.",
    benefits: [
      "WhatsApp Access",
      "AI Islamic Companion",
      "1 Question or Conversation per Day",
      "Daily Quran Verse",
      "Daily Hadith",
      "Daily Dua & Dhikr",
      "Prayer Time & Jumu'ah Reminders",
      "Islamic Calendar & Important Islamic Date Reminders",
      "1 Personalized Islamic Preference",
    ],
    cta: "Choose Bismillah",
  },
  {
    name: "SubhanAllah — The Journey",
    badge: "Most Popular",
    price: "₹299/month",
    description:
      "Strengthen your faith through deeper learning, personalized guidance, and meaningful daily practice.",
    benefits: [
      "Everything in Bismillah, Plus",
      "3 Questions or Conversations per Day",
      "Voice Conversations (1 Language)",
      "5 Guided Islamic Learning Videos Every Month",
      "Complete Quran Access with Translation & Tafsir",
      "Guided Dhikr & Daily Reflection",
      "Personalized Islamic Learning Path",
      "3 Faith & Lifestyle Personalizations",
      "Limited Islamic Marketplace Access",
      "Priority Scholar Q&A",
    ],
    cta: "Choose SubhanAllah",
  },
  {
    name: "Alhamdulillah — The Blessing",
    price: "₹599/month",
    description:
      "Experience a richer journey of faith with unlimited guidance, family-focused features, and a complete Islamic digital ecosystem.",
    benefits: [
      "Everything in SubhanAllah, Plus",
      "Unlimited Questions & AI Conversations",
      "Voice Conversations in Multiple Languages",
      "Unlimited Islamic Learning Videos",
      "Unlimited Quran, Hadith & Tafsir Library",
      "Priority AI Responses",
      "Complete Islamic Marketplace Access",
      "Advanced Personalized Faith Guidance",
      "Family Islamic Dashboard (Optional)",
      "Premium Live Lectures & Scholar Sessions (Optional)",
      "Early Access to New Features",
    ],
    cta: "Choose Alhamdulillah",
  },
];

/** Renders an individual subscription plan tier card with price display and included benefits. */
function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      data-reveal="rise"
      className="relative flex flex-col border border-gold/25 bg-deep/70 px-7 pb-10 pt-24 text-center backdrop-blur-sm md:px-9"
      style={{ borderRadius: "50% 50% 0 0 / 14% 14% 0 0" }}
    >
      {plan.badge ? (
        <span className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-deep">
          {plan.badge}
        </span>
      ) : null}

      <h3 className="font-display text-3xl font-light leading-tight text-cream">{plan.name}</h3>

      <p className="label mt-8">Price</p>
      <div className="mt-3 font-display text-5xl font-light leading-none text-cream">{plan.price}</div>

      <p className="mx-auto mt-6 max-w-sm text-[15px] font-light leading-relaxed text-cream/75">{plan.description}</p>

      <p className="label mt-10 text-left">Includes:</p>
      <div className="mt-2 flex-1 text-left">
        {plan.benefits.map((benefit) => (
          <div key={benefit} className="py-3">
            <p className="text-[15px] font-light leading-relaxed text-cream/85">{benefit}</p>
            <Divider className="mt-3" />
          </div>
        ))}
      </div>

      <div className="mt-10">
        <GoldButton href={WHATSAPP_URL}>{plan.cta}</GoldButton>
      </div>
    </article>
  );
}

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

          <div className="grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
            {PLANS.map((plan) => (
              <PlanCard key={plan.name} plan={plan} />
            ))}
          </div>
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
              <GoldButton href={WHATSAPP_URL}>Choose Your Path</GoldButton>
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
                Complete billing cycle, cancellation, refund, and accepted payment-method details are presented clearly
                at checkout before you confirm any subscription.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Decorative background asset (standalone image strip, no text over it) */}
      <section aria-hidden="true" className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={BACKGROUND_IMAGE_URL} alt="" loading="lazy" className="h-[42svh] w-full object-cover md:h-[54svh]" />
      </section>

      {/* Closing lantern */}
      <section
        data-shape={4}
        data-text-side="left"
        data-rail="Lantern"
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
              <GoldButton href={WHATSAPP_URL}>Choose Your Path</GoldButton>
            </Rise>
          </div>
          <div aria-hidden="true" className="hidden lg:block" />
        </div>
      </section>
      {/* Footer renders from the root layout (shared) */}
    </>
  );
}
