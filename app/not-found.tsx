import type { Metadata } from "next";
import { Headline, Label, GoldButton, Rise } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center justify-center px-5 py-32 md:px-10">
      <div className="flex max-w-xl flex-col items-center text-center">
        <Label className="mb-6">404</Label>
        <Headline text="Page not found" />
        <p className="mt-8 text-base font-light leading-relaxed text-cream/85 md:text-lg">
          The page you’re looking for doesn’t exist or may have moved.
        </p>
        <Rise className="mt-10 flex flex-wrap justify-center gap-4">
          <GoldButton href="/">Go to Home</GoldButton>
          <GoldButton href="/contact" outline>
            Contact us
          </GoldButton>
        </Rise>
      </div>
    </section>
  );
}
