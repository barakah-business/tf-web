"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { WHATSAPP_FLOWS } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/scholar-council", label: "Scholar Council" },
  { href: "/membership", label: "Subscriptions" },
  { href: "/faq", label: "FAQ" },
  { href: "/partners", label: "Partners" },
  { href: "/investors", label: "Investors" },
  { href: "/contact", label: "Contact" },
];

/**
 * Fixed site header with primary desktop links, contextual WhatsApp CTA, and accessible mobile drawer.
 */
export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [showCta, setShowCta] = useState(true);
  // Header WhatsApp button is not shown on the Investors / Partners pages.
  const hideHeaderWhatsApp = pathname === "/investors" || pathname === "/partners";
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);

  // Header WhatsApp button stays hidden while the hero buttons are on screen.
  useEffect(() => {
    const target = document.querySelector("[data-hero-cta]");
    if (!target) {
      const raf = requestAnimationFrame(() => setShowCta(true));
      return () => cancelAnimationFrame(raf);
    }
    const observer = new IntersectionObserver(
      ([entry]) => setShowCta(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Mobile menu: move focus in, trap Tab, close on Escape, return focus.
  useEffect(() => {
    if (!open) return;
    const panel = menuPanelRef.current;
    if (!panel) return;
    const focusable = () =>
      Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
    // Focus after the visibility transition has applied so the call lands.
    const focusTimer = setTimeout(() => focusable()[0]?.focus(), 450);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === menuButtonRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey, true);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? "border-b border-gold/15 bg-ink/80 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 md:h-20 md:px-10">
          <Link
            href="/"
            className="flex min-h-11 items-center font-body text-xl font-light text-cream md:text-2xl"
            aria-label="TaqwaForever home"
          >
            <span className="flex items-center gap-2.5">
              <Image src="/logo-emblem.png" alt="" width={394} height={512} priority className="h-10 w-auto md:h-11" />
              <span className="font-display text-xl font-light tracking-wide text-gold md:text-2xl">TaqwaForever</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 min-[1400px]:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                data-active={pathname === link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="nav-link flex min-h-11 items-center text-[14px] font-medium tracking-[0.02em] text-cream/85 transition-colors hover:text-cream"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {!hideHeaderWhatsApp && (
              <a
                href={WHATSAPP_FLOWS.general}
                aria-hidden={!showCta}
                tabIndex={showCta ? undefined : -1}
                className={`gold-btn hidden min-h-11 items-center gap-2 rounded-full bg-[#25D366] px-5 py-2 text-[12px] font-semibold tracking-[0.04em] text-[#052e22] transition-[background-color,color,opacity,visibility] duration-300 hover:bg-[#1eb85a] sm:inline-flex ${
                  showCta ? "visible opacity-100" : "invisible opacity-0"
                }`}
              >
                <WhatsAppIcon className="h-4 w-4" />
                Start on WhatsApp
              </a>
            )}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-11 w-11 flex-col items-center justify-center gap-[6px] min-[1400px]:hidden"
            >
              <span
                className={`block h-px w-6 bg-cream transition-transform duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span
                className={`block h-px w-6 bg-cream transition-transform duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      <div
        ref={menuPanelRef}
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-deep/95 px-8 backdrop-blur-2xl transition-[opacity,visibility] duration-500 min-[1400px]:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-1">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`flex min-h-11 items-center py-2 font-body text-4xl font-light transition-[opacity,transform] duration-500 ${
                pathname === link.href ? "text-gold" : "text-cream"
              } ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
              style={{ transitionDelay: open ? `${i * 45}ms` : "0ms" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        {!hideHeaderWhatsApp && (
          <a
            href={WHATSAPP_FLOWS.general}
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
            className="mt-10 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-[12px] font-semibold tracking-[0.04em] text-[#052e22] transition-colors hover:bg-[#1eb85a]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Start on WhatsApp
          </a>
        )}
      </div>
    </>
  );
}
