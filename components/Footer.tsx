"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { DomeSkyline } from "./IslamicBackground";
import FooterWordmark from "./FooterWordmark";
import { WHATSAPP_FLOWS } from "@/lib/whatsapp";

const CONTACT_LINKS = [
  { label: "General Inquiries", href: WHATSAPP_FLOWS.general },
  { label: "Scholars & Contributors", href: WHATSAPP_FLOWS.scholars },
  { label: "Media & Press", href: WHATSAPP_FLOWS.media },
];

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Scholar Council", href: "/scholar-council" },
  { label: "Subscriptions", href: "/membership" },
  { label: "FAQ", href: "/faq" },
  { label: "Partners", href: "/partners" },
  { label: "Investors", href: "/investors" },
];

export default function Footer() {
  const pathname = usePathname();
  return (
    <footer data-footer className="relative overflow-hidden" style={{ backgroundColor: "rgba(2,10,8,0)" }}>
      <div className="mx-auto max-w-[1600px] px-5 pt-24 md:px-10 md:pt-32">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Image src="/logo-golden.png" alt="TaqwaForever" width={413} height={609} className="h-24 w-auto" />
            <p className="mt-5 max-w-sm text-[15px] font-light leading-relaxed text-cream/70 md:text-base">
              A faith companion for the way we actually live today. Scholars determine the truth. AI and human creators determine the format.
            </p>
          </div>

          <nav aria-label="Contact">
            <p className="label mb-6 text-goldlight">Contact</p>
            <address className="mb-6 text-base not-italic leading-relaxed text-cream/85">
              BARAKAH BUSINESS COMMUNICATIONS PVT LTD
              <br />
              301, Sattva Magnus,
              <br />
              Shaikpet, Jubilee Hills,
              <br />
              Hyderabad - 500008
              <br />
              Telangana, India.
              <br />
              Mob:{" "}
              <a href={WHATSAPP_FLOWS.general} className="nav-link text-goldlight hover:text-cream">
                990 828 2228
              </a>
              <br />
              Email:{" "}
              <a href="mailto:reachus@taqwaforever.com" className="nav-link text-goldlight hover:text-cream">
                reachus@taqwaforever.com
              </a>
            </address>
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
          © 2026 TaqwaForever - A Barakah Business Communications Pvt Ltd Venture. All rights reserved.
        </div>
      </div>

      {pathname === "/" ? <DomeSkyline /> : null}

      <FooterWordmark />
    </footer>
  );
}
