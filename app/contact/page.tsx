import { pageMetadata } from "@/lib/seo";
import type { ReactNode } from "react";
import { Headline, Label, Divider, WhatsAppIcon } from "@/components/ui";
import ContactForm from "@/components/ContactForm";
import { WHATSAPP_FLOWS } from "@/lib/whatsapp";

export const metadata = pageMetadata(
  "/contact",
  "Contact TaqwaForever: general inquiries, scholars and contributors, media and press, WhatsApp, or the contact form.",
  "Contact"
);

const WHATSAPP_URL = WHATSAPP_FLOWS.general;

/**
 * Reusable elevated card representing a single contact channel with crisp
 * contrast over the animated background canvas.
 */
function ContactCard({
  label,
  title,
  description,
  icon,
  children,
  accent = false,
}: {
  label: string;
  title: string;
  description: string;
  icon: ReactNode;
  children: ReactNode;
  accent?: boolean;
}) {
  return (
    <div
      data-reveal="rise"
      className={`group rounded-2xl border p-6 backdrop-blur-md transition-colors duration-300 sm:p-7 ${
        accent
          ? "border-[#25D366]/35 bg-deep/90 hover:border-[#25D366]/65"
          : "border-gold/20 bg-deep/85 hover:border-gold/50"
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
            accent
              ? "border-[#25D366]/35 bg-[#25D366]/10 text-[#4ADE80]"
              : "border-gold/25 bg-gold/10 text-goldlight"
          }`}
          aria-hidden="true"
        >
          {icon}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-goldlight/90">{label}</p>
          <h3 className="mt-1 font-display text-xl font-medium text-cream">{title}</h3>
          <p className="mt-2 text-cream/80">{description}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">{children}</div>
        </div>
      </div>
    </div>
  );
}

/**
 * Contact page displaying a high-contrast split hero, elevated inquiry
 * channel cards, the interactive message form, and the closing statement.
 */
export default function ContactPage() {
  return (
    <>
      {/* Split hero: text cleanly on the left, particle shape clearly on the right */}
      <section
        data-shape={4}
        data-text-side="left"
        data-rail="Contact"
        className="relative flex min-h-[78svh] items-center overflow-hidden px-5 pb-16 pt-32 md:px-10"
      >
        <div className="mx-auto grid w-full max-w-[1600px] items-center gap-10 lg:grid-cols-2">
          <div className="min-w-0 pt-[22svh] lg:pt-0">
            <Label className="mb-5">Contact TaqwaForever</Label>
            <Headline text="Let's start a conversation." accent="conversation." />
            <Divider className="mt-7 w-24" />
            <p data-reveal="rise" className="mt-7 max-w-xl text-cream/90">
              Questions about TaqwaForever, scholar collaboration, press inquiries, or partnerships — reach the right
              team directly by WhatsApp or email.
            </p>
            <div data-reveal="rise" className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="gold-btn group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#25D366] px-7 py-3 text-[13px] font-semibold tracking-[0.04em] text-[#052e22] transition-colors hover:bg-[#1eb85a]"
              >
                <WhatsAppIcon className="h-[18px] w-[18px]" />
                <span>Connect with <strong className="italic">Ruh</strong> on WhatsApp</span>
                <span className="btn-arrow" aria-hidden="true">
                  <span className="btn-arrow-track">
                    <span className="inline-block w-[1.1em] text-center">→</span>
                    <span className="inline-block w-[1.1em] text-center">→</span>
                  </span>
                </span>
              </a>
              <a
                href="#send-message"
                className="gold-btn inline-flex min-h-12 items-center rounded-full border border-gold/50 bg-deep/70 px-7 py-3 text-[13px] font-semibold tracking-[0.04em] text-cream backdrop-blur-sm hover:border-gold hover:text-goldlight"
              >
                Send a message
              </a>
            </div>
          </div>
          <div aria-hidden="true" className="hidden lg:block" />
        </div>
      </section>

      {/* Contact channels (left) + form (right) */}
      <section id="send-message" data-rail="Message" className="relative px-5 pb-28 pt-6 md:px-10 md:pb-36">
        <div className="mx-auto grid w-full max-w-[1600px] items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <div className="mb-6">
              <Label className="mb-3">Direct Channels</Label>
              <h2 className="font-display text-3xl font-light text-cream">Choose how to reach us</h2>
            </div>

            <ContactCard
              label="Fastest Response"
              title="WhatsApp Direct"
              description="Start a direct conversation with our team for guidance, account help, or general questions."
              accent
              icon={<WhatsAppIcon className="h-5 w-5" />}
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-[#052e22] transition-colors hover:bg-[#1eb85a]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Connect with <strong className="italic">Ruh</strong> on WhatsApp</span>
                <span aria-hidden="true">→</span>
              </a>
            </ContactCard>

            <ContactCard
              label="General Inquiries"
              title="Everyday Support & Questions"
              description="Feedback, product questions, or anything else — we're glad to hear from you."
              icon={
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              }
            >
              <a
                href="mailto:reachus@taqwaforever.com"
                className="nav-link text-sm font-medium text-goldlight hover:text-cream"
              >
                reachus@taqwaforever.com
              </a>
            </ContactCard>

            <ContactCard
              label="Scholars & Content Contributors"
              title="Join Our Vision"
              description="Qualified scholars and Islamic content creators interested in contributing to TaqwaForever."
              icon={
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                </svg>
              }
            >
              <a
                href="mailto:team@taqwaforever.com"
                className="nav-link text-sm font-medium text-goldlight hover:text-cream"
              >
                team@taqwaforever.com
              </a>
              <a
                href={WHATSAPP_FLOWS.scholars}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4ADE80] underline decoration-[#4ADE80]/50 underline-offset-4 transition-colors hover:text-cream"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Message via WhatsApp</span>
              </a>
            </ContactCard>

            <ContactCard
              label="Media & Press"
              title="Interviews & Features"
              description="For press kits, interviews, speaking requests, or editorial features."
              icon={
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                  <path d="M10 6h8" />
                  <path d="M10 10h8" />
                  <path d="M10 14h4" />
                </svg>
              }
            >
              <a
                href="mailto:reachus@taqwaforever.com"
                className="nav-link text-sm font-medium text-goldlight hover:text-cream"
              >
                reachus@taqwaforever.com
              </a>
              <a
                href={WHATSAPP_FLOWS.media}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4ADE80] underline decoration-[#4ADE80]/50 underline-offset-4 transition-colors hover:text-cream"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Press WhatsApp</span>
              </a>
            </ContactCard>
          </div>

          <div className="min-w-0 lg:col-span-7 lg:sticky lg:top-24">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Closing statement */}
      <section data-rail="TaqwaForever" className="relative px-5 pb-28 md:px-10 md:pb-36">
        <div
          data-reveal="rise"
          className="mx-auto max-w-4xl rounded-3xl border border-gold/25 bg-deep/85 px-7 py-14 text-center backdrop-blur-md sm:px-12 md:py-16"
        >
          <h2 className="font-display text-4xl font-light text-cream md:text-5xl">
            Taqwa<span className="italic text-gold">Forever</span>
          </h2>
          <p className="mt-6 text-cream/85 md:text-lg">
            A faith companion for the way we actually live today. Mashallah.
          </p>
          <p className="mt-4 font-display text-xl font-light italic leading-snug text-goldlight md:text-2xl">
            Scholars determine the truth. AI and human creators determine the format.
          </p>
        </div>
      </section>
      {/* Footer renders from the root layout (shared) */}
    </>
  );
}
