import type { Metadata } from "next";
import { Cormorant_Garamond, Mulish, Amiri } from "next/font/google";
import "./globals.css";
import Loader from "@/components/Loader";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ParticleField from "@/components/ParticleField";
import Motion from "@/components/Motion";
import Rail from "@/components/Rail";
import PauseAnimation from "@/components/PauseAnimation";
import IslamicBackground from "@/components/IslamicBackground";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const mulish = Mulish({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-mulish",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Taqwaa Forever",
    template: "%s — Taqwaa Forever",
  },
  description: "Taqwaa Forever",
  icons: { icon: "/logo-1.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${mulish.variable} ${amiri.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ink font-body text-cream">
        <Loader />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-full focus:bg-gold focus:px-5 focus:text-[12px] focus:font-semibold focus:text-deep"
        >
          Skip to content
        </a>

        <IslamicBackground />
        <ParticleField />
        <PauseAnimation />

        <Motion>
          <Navigation />
          <main id="main-content" tabIndex={-1} className="relative z-[4] outline-none">
            {children}
          </main>
          <div className="relative z-[4]">
            <Footer />
          </div>
          <Rail />
        </Motion>
      </body>
    </html>
  );
}
