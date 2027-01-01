import Image from "next/image";
import { Label } from "./ui";

const STEPS = [
  {
    src: "/images/whatsapp-flow-1.webp",
    alt: "TaqwaForever WhatsApp morning greeting with a Qur'an verse from Surah Al-Kahf and a Fajr prayer reminder, beside the Prophet's Mosque in Madinah at sunrise",
    title: "A morning greeting",
    caption: "Start the day with a greeting, a verse and a prayer reminder.",
    width: 1024,
    height: 1536,
  },
  {
    src: "/images/whatsapp-flow-2.webp",
    alt: "A couple in a city street using TaqwaForever on WhatsApp for support and guidance while feeling pressure from work and exams",
    title: "For pressured days",
    caption: "Bring the pressure you are under — and receive calm, grounded guidance.",
    width: 848,
    height: 1264,
  },
  {
    src: "/images/whatsapp-flow-4.webp",
    alt: "A couple at home sharing a TaqwaForever WhatsApp story about bringing faith into daily life",
    title: "Faith in daily life",
    caption: "Real-life AI Spiritual Companion that helps you live your faith, day by day.",
    width: 528,
    height: 844,
  },
];

/**
 * Home WhatsApp preview, two-column scroll sequence:
 * left — heading + numbered captions (active in white with a gold progress
 * line, others muted gold); right — images in a rounded 2:3 frame.
 * Inside the tall .wa-seq section (CSS-sticky pin in app/page.tsx) Motion.tsx
 * scrubs each new image up over the previous (which scales down behind it).
 * Mobile stacks the image above the active caption only. Without JS motion
 * (no-JS / prefers-reduced-motion) all images + captions stack statically.
 */
export default function WhatsAppPreviewSequence() {
  return (
    <div data-wa-sequence className="mx-auto grid w-full max-w-5xl items-center gap-6 lg:grid-cols-2 lg:gap-8">
      {/* Left: heading + numbered captions */}
      <div className="order-2 min-w-0 lg:order-1">
        <Label className="mb-5 lg:mb-10">TaqwaForever WhatsApp Chat Preview</Label>
        <ol className="space-y-7">
          {STEPS.map((step, i) => (
            <li key={step.src} data-wa-cap className={`wa-cap flex gap-5 ${i === 0 ? "active" : ""}`}>
              <span className="font-display text-lg font-light italic">{String(i + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <h3 className="font-display text-xl font-light leading-snug md:text-2xl">{step.title}</h3>
                <p className="mt-1 max-w-md text-base font-light leading-relaxed">{step.caption}</p>
                <span aria-hidden="true" className="wa-cap-line mt-3 block h-[2px] w-16 bg-gold" />
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Right: image frame (2:3, matching the screenshots — no side bars) */}
      <div className="order-1 min-w-0 lg:order-2">
        <div className="wa-seq-frame relative mx-auto overflow-hidden rounded-[1.8rem] border border-gold/30 bg-deep/80 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
          <div className="wa-seq-stack relative h-full w-full">
            {STEPS.map((step) => (
              <figure key={step.src} className="wa-seq-img overflow-hidden" data-caption={step.caption}>
                <Image
                  src={step.src}
                  alt={step.alt}
                  width={step.width}
                  height={step.height}
                  priority
                  sizes="(max-width: 1024px) 92vw, 440px"
                  className="h-full w-full object-cover"
                />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
