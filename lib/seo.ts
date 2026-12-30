import type { Metadata } from "next";

export const SITE_URL = "https://www.taqwaaforever.com";
export const SITE_NAME = "TaqwaaForever";
export const DEFAULT_TITLE = "TaqwaaForever | Faith, one message away";
export const DEFAULT_DESCRIPTION =
  "Faith companion powered by AI for personalized daily guidance on WhatsApp — scholar-validated wisdom from the Qur'an and authentic Hadith.";

const SHARE_IMAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "TaqwaaForever",
};

/**
 * Per-page metadata: canonical, Open Graph and Twitter tags.
 * `path` is the route ("" for home). Home uses an absolute title.
 */
export function pageMetadata(path: string, description: string, segment?: string): Metadata {
  const fullTitle = segment ? `${segment} | TaqwaaForever` : DEFAULT_TITLE;
  const url = path ? `${SITE_URL}${path}` : SITE_URL;
  return {
    title: segment ?? { absolute: DEFAULT_TITLE },
    description,
    alternates: { canonical: path || "/" },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en",
      url,
      title: fullTitle,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [SHARE_IMAGE.url],
    },
  };
}
