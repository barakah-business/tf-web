import { pageMetadata } from "@/lib/seo";
import type { ReactNode } from "react";
import { Headline, Label, Divider } from "@/components/ui";
import ContactForm from "@/components/ContactForm";

export const metadata = pageMetadata("/contact", "Contact TaqwaForever: general inquiries, scholars and contributors, media and press, WhatsApp, or the contact form.", "Contact");

const WHATSAPP_URL = "https://wa.me/0000000000";
const BACKGROUND_IMAGE_URL = "https://images.hostinger.com/f9eb0102-5193-4556-9c57-6f1e8141fa35.png";

function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <div data-reveal="rise" className="py-5">
        <p className="label mb-3 text-goldlight">{label}</p>
        <div className="text-base font-light leading-relaxed text-cream/85">{children}</div>
      </div>
      <Divider />
    </div>
  );
}

/**
 * Contact page displaying inquiry channels, the message form, and the closing TaqwaForever statement.
 */
export default function ContactPage() {
  return (
    <>
      {/* Lantern hero */}
      <section
        data-shape={4}
        data-text-side="center"
        data-rail="Contact"
        className="relative flex items-center overflow-hidden px-5 pb-16 pt-36 md:px-10"
        style={{ minHeight: "80svh" }}
      >
        <div className="mx-auto flex w-full max-w-[1600px] flex-col items-center text-center">
          <div className="pt-[10svh]">
            <Label className="mb-6">Contact</Label>
            <Headline text="Contact Options" accent="Options" />
            <Divider className="mx-auto mt-8 w-24" />
          </div>
        </div>
      </section>

      {/* Contact options (left) + form (right) */}
      <section data-rail="Message" className="relative px-5 pb-32 pt-8 md:px-10 md:pb-40">
        <div className="mx-auto grid w-full max-w-[1600px] gap-16 lg:grid-cols-2 lg:gap-20">
          <div className="min-w-0">
            <Label className="mb-10">Contact Options</Label>

            <DetailRow label="General Inquiries">
              <a href="mailto:reachus@taqwaaforever.com" className="nav-link text-goldlight hover:text-cream">
                Email: reachus@taqwaaforever.com
              </a>
            </DetailRow>

            <DetailRow label="WhatsApp">
              <a href={WHATSAPP_URL} className="nav-link text-goldlight hover:text-cream">
                Message us directly
              </a>
            </DetailRow>

            <DetailRow label="Scholars & Content Contributors">
              <span>
                Qualified scholars interested in joining our validation council — Email:{" "}
                <a href="mailto:team@taqwaaforever.com" className="nav-link text-goldlight hover:text-cream">
                  team@taqwaaforever.com
                </a>
              </span>
            </DetailRow>

            <DetailRow label="Media & Press">
              <a href="mailto:reachus@taqwaaforever.com" className="nav-link text-goldlight hover:text-cream">
                Email: reachus@taqwaaforever.com
              </a>
            </DetailRow>
          </div>

          <div className="min-w-0">
            <Label className="mb-10">Send a message</Label>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Closing statement */}
      <section data-rail="TaqwaForever" className="relative px-5 py-24 text-center md:px-10 md:py-32">
        <div className="mx-auto max-w-3xl">
          <h2 data-reveal="rise" className="font-display text-4xl font-light text-cream md:text-5xl">
            Taqwa<span className="italic text-gold">Forever</span>
          </h2>
          <p data-reveal="rise" className="mt-8 text-base font-light leading-relaxed text-cream/85 md:text-lg">
            A faith companion for the way we actually live today. Mashallah.
          </p>
          <p
            data-reveal="rise"
            className="mt-4 font-body text-2xl font-light italic leading-snug text-goldlight md:text-3xl"
          >
            Scholars determine the truth. AI and human creators determine the format.
          </p>
        </div>
      </section>

      {/* Decorative background asset (standalone image strip, no text over it) */}
      <section aria-hidden="true" className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={BACKGROUND_IMAGE_URL} alt="" loading="lazy" className="h-[42svh] w-full object-cover md:h-[54svh]" />
      </section>
      {/* Footer renders from the root layout (shared) */}
    </>
  );
}
