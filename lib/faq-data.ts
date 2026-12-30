export type FaqItem = { question: string; answer: string };
export type FaqCategory = { name: string; items: FaqItem[] };

// No categories were supplied with the content, so all questions sit under "FAQ".
// Shared by the accordion UI and the FAQPage JSON-LD on /faq.
export const FAQS: FaqCategory[] = [
  {
    name: "FAQ",
    items: [
      {
        question: "Do I need to download an app?",
        answer:
          "No. TaqwaaForever works entirely through WhatsApp — no app, no separate login. Mashallah, it's that simple.",
      },
      {
        question: "Is the content generated entirely by AI?",
        answer:
          "No. Every piece of content begins with scholar-vetted source material. AI and human creators are only used to produce the format — text, audio, or video — after scholarly validation. Mashallah, AI never originates religious truth or issues rulings.",
      },
      {
        question: "Is TaqwaaForever affiliated with a specific school of thought (madhhab)?",
        answer:
          "Placeholder — this section will clarify whether content draws broadly across accepted schools of thought or follows a specific one, and how differences in scholarly opinion are handled. Alhamdulillah, we respect all authentic schools of thought.",
      },
      {
        question: "Can TaqwaaForever replace my imam or issue religious rulings (fatwa)?",
        answer:
          "No. TaqwaaForever is designed as a companion and guide, not a source of religious rulings or a replacement for qualified human scholarship. Alhamdulillah, we actively encourage continued connection with qualified imams and scholars.",
      },
      {
        question: "What languages are supported?",
        answer:
          "Placeholder — supported languages (e.g. Urdu, English, Arabic) will be listed here, with more being added. Mashallah, we are expanding globally.",
      },
      {
        question: "Is my data private?",
        answer:
          "Placeholder — this will link to the Privacy Policy page with specific data handling details. Mashallah, we take your privacy seriously.",
      },
      {
        question: "How do I cancel or change my membership?",
        answer:
          "Placeholder — this will link to account management instructions. Alhamdulillah for your flexibility.",
      },
    ],
  },
];
