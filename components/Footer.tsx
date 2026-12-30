"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { DomeSkyline } from "./IslamicBackground";

const CONTACT_LINKS = [
  { label: "General Inquiries", href: "mailto:reachus@taqwaaforever.com" },
  { label: "Scholars & Contributors", href: "mailto:team@taqwaaforever.com" },
  { label: "Media & Press", href: "mailto:reachus@taqwaaforever.com" },
];

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Scholar Council", href: "/scholar-council" },
];

export default function Footer() {
  const pathname = usePathname();
  return (
    <footer data-footer className="relative overflow-hidden" style={{ backgroundColor: "rgba(2,10,8,0)" }}>
      <div className="mx-auto max-w-[1600px] px-5 pt-24 md:px-10 md:pt-32">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Image
              src="/logo.png"
              alt="TaqwaaForever"
              width={3600}
              height={1398}
              className="h-14 w-auto"
            />
            <p className="mt-5 max-w-sm text-[15px] font-light leading-relaxed text-cream/70 md:text-base">
              A faith companion for the way we actually live today. Scholars determine the truth. AI and human
              creators determine the format.
            </p>
          </div>

          <nav aria-label="Contact">
            <p className="label mb-6 text-goldlight">Contact</p>
            <ul className="space-y-3.5">
              {CONTACT_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="nav-link inline-flex min-h-11 items-center text-base text-cream/85 hover:text-cream">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Explore">
            <p className="label mb-6 text-goldlight">Explore</p>
            <ul className="space-y-3.5">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="nav-link inline-flex min-h-11 items-center text-base text-cream/85 hover:text-cream">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 border-t border-gold/10 py-6 text-base text-cream/75">
          © 2026 TaqwaaForever - A Barakah Business Communications Pvt Ltd Venture. All rights reserved.
        </div>
      </div>

      {pathname === "/" ? <DomeSkyline /> : null}

      <div
        aria-hidden="true"
        className="wordmark-outline pointer-events-none select-none text-center font-display font-light leading-[0.8] tracking-[0.08em]"
        style={{ fontSize: "clamp(4rem, 17.5vw, 19rem)" }}
      >
        TAQWAA
      </div>
    </footer>
  );
}
