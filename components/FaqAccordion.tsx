"use client";

import { useId, useMemo, useState } from "react";

type FaqItem = { question: string; answer: string };
type FaqCategory = { name: string; items: FaqItem[] };

// No categories were supplied with the content, so all questions sit under "FAQ".
const FAQS: FaqCategory[] = [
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

function PlusIcon({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative mt-1 h-4 w-4 shrink-0 transition-transform duration-500 ease-out ${open ? "rotate-45" : ""}`}
    >
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gold" />
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gold" />
    </span>
  );
}

function FaqRow({
  item,
  categoryName,
  index,
  open,
  onToggle,
  showCategory,
}: {
  item: FaqItem;
  categoryName?: string;
  index: number;
  open: boolean;
  onToggle: () => void;
  showCategory?: boolean;
}) {
  const panelId = useId();
  const buttonId = `${panelId}-button`;

  return (
    <div className="border-t border-gold/20 last:border-b">
      {showCategory && categoryName ? <p className="label pb-1 pt-6 text-goldlight">{categoryName}</p> : null}
      <h2>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-start justify-between gap-6 py-6 text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <span className="font-display text-2xl font-light leading-snug text-cream md:text-[1.7rem]">
            {item.question}
          </span>
          <PlusIcon open={open} />
        </button>
      </h2>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!open}
        inert={!open}
        className="faq-answer"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl pb-7 text-[15px] font-light leading-relaxed text-cream/75 md:text-base">
            {item.answer}
          </p>
        </div>
      </div>
      <span className="sr-only">Question {index + 1}</span>
    </div>
  );
}

export default function FaqAccordion() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [openKey, setOpenKey] = useState<string | null>(null);

  const categories = useMemo(() => ["All", ...FAQS.map((c) => c.name)], []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pool = FAQS.filter((c) => activeCategory === "All" || c.name === activeCategory);
    if (!q) return pool.map((c) => ({ category: c.name, items: c.items }));
    return pool
      .map((c) => ({
        category: c.name,
        items: c.items.filter(
          (item) => item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q)
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [query, activeCategory]);

  const searching = query.trim().length > 0;
  const visibleCount = visible.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <div className="grid gap-12 lg:grid-cols-[280px_1fr] lg:gap-16">
      {/* Sticky category list (horizontal chips on small screens) */}
      <div className="lg:sticky lg:top-32 lg:self-start">
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0" role="group" aria-label="FAQ categories">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setActiveCategory(cat);
                  setOpenKey(null);
                }}
                className={`nav-link inline-flex min-h-11 items-center whitespace-nowrap px-1 py-2 text-left text-[12px] font-medium tracking-[0.04em] transition-colors lg:w-fit ${
                  active ? "text-gold" : "text-cream/60 hover:text-cream"
                }`}
                data-active={active}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-8 hidden lg:block">
          <label htmlFor="faq-search" className="label mb-3 block">
            Search
          </label>
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="[ADD: search questions]"
            className="w-full border-b border-gold/40 bg-transparent pb-3 font-display text-xl font-light italic text-cream placeholder:text-cream/35 focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      <div>
        {/* Search (visible above the accordion on small screens) */}
        <div className="mb-8 lg:hidden">
          <label htmlFor="faq-search-mobile" className="label mb-3 block">
            Search
          </label>
          <input
            id="faq-search-mobile"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="[ADD: search questions]"
            className="w-full border-b border-gold/40 bg-transparent pb-3 font-display text-xl font-light italic text-cream placeholder:text-cream/35 focus:border-gold focus:outline-none"
          />
        </div>

        {visibleCount === 0 ? (
          <p className="border border-dashed border-gold/40 bg-gold/5 px-5 py-6 text-base font-light text-goldlight">
            [ADD: no-results message — shown when a search matches nothing]
          </p>
        ) : (
          visible.map((group) => (
            <div key={group.category}>
              {!searching && activeCategory === "All" ? (
                <p className="label pb-1 pt-8 text-goldlight first:pt-0">{group.category}</p>
              ) : null}
              {group.items.map((item, i) => {
                const key = `${group.category}-${item.question}`;
                return (
                  <FaqRow
                    key={key}
                    item={item}
                    categoryName={group.category}
                    index={i}
                    showCategory={searching}
                    open={openKey === key}
                    onToggle={() => setOpenKey((cur) => (cur === key ? null : key))}
                  />
                );
              })}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
