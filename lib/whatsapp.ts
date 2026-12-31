/**
 * Single source of truth for WhatsApp links.
 * Every flow uses a distinct opening message so the automation can route it.
 */
export const WHATSAPP_NUMBER = "919908282228";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const GENERAL_MESSAGE = "Assalamu alaikum, I would like to start my journey with TaqwaForever.";
const PARTNER_MESSAGE = "Assalamu alaikum, I am interested in partnering with TaqwaForever.";
const INVESTOR_MESSAGE = "Assalamu alaikum, I am interested in investing in TaqwaForever.";
const SCHOLARS_MESSAGE =
  "Assalamu alaikum, I would like to contribute to TaqwaForever as a scholar or creator.";
const MEDIA_MESSAGE = "Assalamu alaikum, I have a media enquiry about TaqwaForever.";

export const WHATSAPP_FLOWS = {
  general: whatsappUrl(GENERAL_MESSAGE),
  partner: whatsappUrl(PARTNER_MESSAGE),
  investor: whatsappUrl(INVESTOR_MESSAGE),
  scholars: whatsappUrl(SCHOLARS_MESSAGE),
  media: whatsappUrl(MEDIA_MESSAGE),
  subscription: (plan: string, period: "monthly" | "annual") =>
    whatsappUrl(
      `Assalamu alaikum, I have chosen the ${plan} plan (${period}). Please help me get started.`
    ),
  /** Investor flow with the sender's name and message appended (contact form). */
  investorWithMessage: (name: string, message: string) =>
    whatsappUrl(`${INVESTOR_MESSAGE} My name is ${name}. ${message}`),
  /** Investor flow with Intent-for-Investment form fields appended. */
  investorIntent: (details: { range: string; type: string; timeline: string; message: string }) =>
    whatsappUrl(
      `${INVESTOR_MESSAGE} Investment range: ${details.range}. Investor type: ${details.type}. Timeline: ${details.timeline}. Message: ${details.message}`
    ),
  /**
   * Builds a topic-aware WhatsApp URL for submissions from the contact form.
   */
  contactMessage: (details: {
    topic: "general" | "scholars" | "media" | "partner" | "investor";
    name: string;
    email: string;
    subject: string;
    message: string;
  }) => {
    const openingByTopic: Record<typeof details.topic, string> = {
      general: GENERAL_MESSAGE,
      scholars: SCHOLARS_MESSAGE,
      media: MEDIA_MESSAGE,
      partner: PARTNER_MESSAGE,
      investor: INVESTOR_MESSAGE,
    };
    const parts = [
      openingByTopic[details.topic],
      `Name: ${details.name}`,
      `Email: ${details.email}`,
      `Subject: ${details.subject}`,
      `Message: ${details.message}`,
    ];
    return whatsappUrl(parts.join("\n"));
  },
} as const;
