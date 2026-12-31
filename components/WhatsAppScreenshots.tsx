import Image from "next/image";

const SCREENSHOTS = [
  { src: "/images/whatsapp-hitw-1.webp", alt: "TaqwaForever WhatsApp conversation — finding inner peace" },
  { src: "/images/whatsapp-hitw-2.webp", alt: "TaqwaForever WhatsApp conversation — faith and peace anywhere" },
  { src: "/images/whatsapp-hitw-3.webp", alt: "TaqwaForever WhatsApp conversation — a daily spiritual routine" },
  { src: "/images/whatsapp-hitw-4.webp", alt: "TaqwaForever WhatsApp conversation — your AI companion" },
];

/** Real TaqwaForever WhatsApp screenshots, shared by Home and How It Works. */
export default function WhatsAppScreenshots() {
  return (
    <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2">
      {SCREENSHOTS.map((shot) => (
        <figure key={shot.src} data-reveal="rise" className="overflow-hidden rounded-[28px] border border-gold/25">
          <Image src={shot.src} alt={shot.alt} width={1080} height={1080} loading="lazy" className="h-auto w-full" />
        </figure>
      ))}
    </div>
  );
}
