/**
 * Subscription plan data — single config source for /membership.
 * Prices are India pricing in ₹ only. Annual = monthly × 12 less 10%.
 */
export type Plan = {
  /** Transliteration / plan name, e.g. "Bismillah". */
  name: string;
  /** Arabic phrase shown large on the card (RTL, Amiri). */
  arabic: string;
  /** Meaning of the Arabic phrase. */
  meaning: string;
  /** Theme line, e.g. "The Beginning". */
  theme: string;
  /** Short tagline, e.g. "Start with faith". */
  tagline: string;
  /** Quoted description shown on the card. */
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  /** Shown above the benefit list on paid tiers, e.g. "Everything in Bismillah, plus:". */
  includesNote?: string;
  benefits: string[];
};

export const PLANS: Plan[] = [
  {
    name: "Bismillah",
    arabic: "بِسْمِ ٱللَّٰهِ",
    meaning: "In the name of Allah",
    theme: "The Beginning",
    tagline: "Start with faith",
    description: "Start your spiritual journey with Allah.",
    monthlyPrice: 0,
    annualPrice: 0,
    benefits: [
      "Daily Ayah of the Day",
      "Daily Hadith and Dua",
      "Basic Islamic AI companion access",
      "1 AI conversation per day",
      "Basic Islamic knowledge and learning content",
      "Daily Islamic greetings and reminders",
      "Festival and Islamic calendar notifications",
      "Access to community updates",
      "Basic Islamic content library",
    ],
  },
  {
    name: "SubhanAllah",
    arabic: "سُبْحَانَ ٱللَّٰهِ",
    meaning: "Glory be to Allah",
    theme: "The Learning",
    tagline: "Grow in knowledge",
    description: "Discover, understand and strengthen your Islamic knowledge.",
    monthlyPrice: 299,
    annualPrice: 3229,
    includesNote: "Everything in Bismillah, plus:",
    benefits: [
      "3 AI conversations per day",
      "Expanded AI Islamic companion",
      "Quranic Ayah explanations and context",
      "Hadith explanations and daily lessons",
      "Dua collection with meanings and occasions",
      "Short Islamic audio and video lessons",
      "Guided learning modules",
      "Islamic stories and teachings",
      "Basic Quran recitation support",
      "Topic-based learning: Salah, Sawm, Zakat, Hajj and Akhlaq",
      "Personalised content based on language preference",
    ],
  },
  {
    name: "Alhamdulillah",
    arabic: "ٱلْحَمْدُ لِلَّٰهِ",
    meaning: "All praise is due to Allah",
    theme: "The Journey",
    tagline: "Live with gratitude",
    description: "Make faith a meaningful part of your everyday life.",
    monthlyPrice: 599,
    annualPrice: 6469,
    includesNote: "Everything in SubhanAllah, plus:",
    benefits: [
      "10 AI conversations per day",
      "Personalised AI spiritual companion",
      "Personalised daily spiritual reflections",
      "Weekly spiritual progress and reflection reports",
      "Personal Ibadah planner",
      "Personalised Salah and prayer reminders",
      "Quran reading and Dhikr goals",
      "Ramadan planning and spiritual goal tracking",
      "Life-event support journeys, including grief, marriage, parenting and family matters",
      "Personalised Ayah-to-Situation recommendations",
      "Voice-note interaction with the AI companion",
      "Expanded audio and video Islamic library",
      "Personal spiritual goals and progress tracking",
      "Family-oriented Islamic learning resources",
    ],
  },
  {
    name: "MashaAllah",
    arabic: "مَا شَاءَ ٱللَّٰهُ",
    meaning: "What Allah has willed",
    theme: "The Blessing",
    tagline: "Embrace a life of faith",
    description: "Experience a deeper, more personalised relationship with your faith.",
    monthlyPrice: 999,
    annualPrice: 10789,
    includesNote: "Everything in Alhamdulillah, plus:",
    benefits: [
      "Unlimited AI conversations, subject to fair-use limits",
      "Advanced AI spiritual companion with consent-based living memory",
      "Voice-based AI conversations and responses",
      "Personalised spiritual guidance and deeper reflections",
      "Advanced Ibadah and life-goal planning",
      "Advanced weekly and monthly spiritual insights",
      "Personalised Quran, Hadith and Dua recommendations",
      "Advanced life-event companion journeys",
      "Upload and understand Islamic PDFs and documents",
      "Upload Islamic lectures and videos for summaries and key lessons",
      "Priority access to scholar-reviewed learning sessions",
      "Exclusive Islamic workshops, webinars and live sessions",
      "Premium Islamic content and learning programmes",
      "Family spiritual development resources",
      "Priority customer support",
    ],
  },
];

const inr = new Intl.NumberFormat("en-IN");

/** Prominent card price, e.g. "Free", "₹299 / month", "₹3,229 / year". */
export function formatPlanPrice(plan: Plan, period: "monthly" | "annual"): string {
  const value = period === "monthly" ? plan.monthlyPrice : plan.annualPrice;
  if (value === 0) return "Free";
  return `₹${inr.format(value)}${period === "monthly" ? " / month" : " / year"}`;
}
