import Image from "next/image";

const STEPS = [
  {
    src: "/images/whatsapp-flow-1.webp",
    alt: "TaqwaForever WhatsApp morning greeting with a Qur'an verse from Surah Al-Kahf and a Fajr prayer reminder, beside the Prophet's Mosque in Madinah at sunrise",
    caption: "Start the day with a greeting, a verse and a prayer reminder.",
    width: 1024,
    height: 1536,
  },
  {
    src: "/images/whatsapp-flow-2.webp",
    alt: "A couple in a city street using TaqwaForever on WhatsApp for support and guidance while feeling pressure from work and exams",
    caption: "Bring the pressure you are under — and receive calm, grounded guidance.",
    width: 848,
    height: 1264,
  },
  {
    src: "/images/whatsapp-flow-4.webp",
    alt: "A couple at home sharing a TaqwaForever WhatsApp story about bringing faith into daily life",
    caption: "Real-life stories that help you live your faith, day by day.",
    width: 528,
    height: 844,
  },
];

/**
 * Home WhatsApp preview: three screenshots in a phone-style frame.
 * Motion.tsx scrubs between them as the surrounding tall section scrolls
 * (CSS-sticky pin, native scroll — reversible). Without JS motion
 * (no-JS / prefers-reduced-motion) the images simply stack, fully visible.
 */
export default function WhatsAppPreviewSequence() {
  return (
    <div data-wa-sequence className="mx-auto w-full max-w-md">
      <div className="rounded-[2rem] border border-gold/30 bg-deep/80 p-2.5 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
        <div className="wa-seq-stack relative overflow-hidden rounded-[1.6rem]">
          {STEPS.map((step) => (
            <figure key={step.src} className="wa-seq-img" data-caption={step.caption}>
              <Image
                src={step.src}
                alt={step.alt}
                width={step.width}
                height={step.height}
                priority
                sizes="(max-width: 768px) 92vw, 420px"
                className="h-auto w-full"
              />
            </figure>
          ))}
        </div>
      </div>

      {/* Caption + progress: animated only in the pinned (anim-ready) mode */}
      <div className="wa-seq-ui mt-8 flex flex-col items-center gap-4">
        <p data-wa-caption aria-live="polite" className="min-h-[3.2em] max-w-sm text-center font-body text-base font-light leading-relaxed text-cream/85">
          {STEPS[0].caption}
        </p>
        <div aria-hidden="true" className="flex items-center gap-3">
          <span data-wa-dot className="wa-seq-dot block h-2 w-2 rotate-45 bg-gold transition-colors duration-300" />
          <span data-wa-dot className="wa-seq-dot block h-2 w-2 rotate-45 bg-cream/25 transition-colors duration-300" />
          <span data-wa-dot className="wa-seq-dot block h-2 w-2 rotate-45 bg-cream/25 transition-colors duration-300" />
        </div>
        <div aria-hidden="true" className="h-1 w-44 overflow-hidden rounded-full bg-cream/10">
          <div data-wa-progress className="h-full w-full origin-left scale-x-0 bg-gold" />
        </div>
      </div>
    </div>
  );
}
