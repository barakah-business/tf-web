"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { DomeSkyline } from "./IslamicBackground";
import FooterWordmark from "./FooterWordmark";
import { WhatsAppIcon } from "./ui";
import { WHATSAPP_FLOWS } from "@/lib/whatsapp";

const CONTACT_LINKS = [
  { label: "General Inquiries", href: WHATSAPP_FLOWS.general, external: true },
  { label: "Scholars & Contributors", href: WHATSAPP_FLOWS.scholars, external: true },
  { label: "Media & Press", href: WHATSAPP_FLOWS.media, external: true },
  { label: "Contact Page", href: "/contact", external: false },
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

/**
 * Site-wide footer arranged in a balanced, borderless 4-column grid over a
 * subtle dark fade so every link and contact detail remains crisp and legible.
 */
export default function Footer() {
  const pathname = usePathname();
  return (
    <footer
      data-footer
      data-rail="Reach Us"
      className="relative overflow-hidden bg-gradient-to-b from-deep/45 via-deep/85 to-deep/95 backdrop-blur-[2px]"
    >
      <div className="mx-auto max-w-[1600px] px-5 pt-20 md:px-10 md:pt-24">
        <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Image src="/logo-golden.png" alt="TaqwaForever" width={413} height={609} className="h-20 w-auto" />
            <div className="mt-5 max-w-sm text-[15px] leading-relaxed text-cream/80">
              A faith companion for the way we actually live today. Scholars determine the truth. AI and human creators
              determine the format.
            </div>
            <a
              href={WHATSAPP_FLOWS.general}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-[#052e22] transition-colors hover:bg-[#1eb85a]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Connect with <strong className="italic">Ruh</strong> on WhatsApp</span>
            </a>
          </div>

          {/* Explore links in a compact 2-column sub-grid */}
          <nav aria-label="Explore" className="lg:col-span-3">
            <p className="label mb-5 text-goldlight">Explore</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="nav-link inline-flex min-h-10 items-center text-[15px] text-cream/85 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Inquiry links */}
          <nav aria-label="Connect" className="lg:col-span-2">
            <p className="label mb-5 text-goldlight">Connect</p>
            <ul className="space-y-1">
              {CONTACT_LINKS.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nav-link inline-flex min-h-10 items-center gap-1.5 text-[15px] text-cream/85 transition-colors hover:text-cream"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                      <span>{link.label}</span>
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="nav-link inline-flex min-h-10 items-center text-[15px] text-cream/85 transition-colors hover:text-cream"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Address & direct contact */}
          <div className="sm:col-span-2 lg:col-span-3">
            <p className="label mb-5 text-goldlight">Reach Us</p>
            <address className="space-y-3 text-[15px] not-italic leading-relaxed text-cream/80">
              <div>
                <div className="font-medium text-cream">Barakah Business Communications Pvt Ltd</div>
                <div>301, Sattva Magnus, Shaikpet, Jubilee Hills</div>
                <div>Hyderabad - 500008, Telangana, India</div>
              </div>
              <div className="flex flex-col gap-2 pt-1">
                <a
                  href={WHATSAPP_FLOWS.general}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 text-goldlight transition-colors hover:text-cream"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#4ADE80]" />
                  <span>990 828 2228</span>
                </a>
                <a
                  href="mailto:reachus@taqwaforever.com"
                  className="nav-link w-fit text-goldlight transition-colors hover:text-cream"
                >
                  reachus@taqwaforever.com
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-gold/10 py-6 text-sm text-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <div>© 2026 TaqwaForever — A Barakah Business Communications Pvt Ltd Venture. All rights reserved.</div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="w-fit cursor-pointer text-goldlight/90 transition-colors hover:text-cream"
          >
            Back to top ↑
          </button>
        </div>
      </div>

      {pathname === "/" ? <DomeSkyline /> : null}

      <FooterWordmark />
    </footer>
  );
}
