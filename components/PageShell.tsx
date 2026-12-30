import type { ReactNode } from "react";
import { Headline, Label, Divider, AddPlaceholder } from "./ui";
import { SHAPE_NAMES, type ShapeIndex } from "@/lib/shapes";

/**
 * Standard inner-page shell: hero with the page's particle shape,
 * then a body area that currently holds a visible [ADD: ...] placeholder.
 * Shape sits beside the text on desktop, above it on phones (ParticleField
 * positions the fixed canvas accordingly; text layout mirrors that here).
 */
export default function PageShell({
  title,
  eyebrow,
  shape,
  bodyPlaceholder,
  children,
}: {
  title: string;
  eyebrow?: string;
  shape: ShapeIndex;
  bodyPlaceholder: string;
  children?: ReactNode;
}) {
  return (
    <>
      <section
        data-shape={shape}
        data-text-side="left"
        data-rail={title}
        className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pt-24 md:px-10"
      >
        <div className="mx-auto grid w-full max-w-[1600px] items-center gap-10 lg:grid-cols-2">
          {/* On phones the shape is above the text (fixed canvas top area) */}
          <div className="min-w-0 pt-[26svh] lg:pt-0">
            <Label className="mb-6">{eyebrow ?? title}</Label>
            <Headline text={title} />
            <Divider className="mt-8 w-24" />
            <div data-reveal="rise" className="mt-8 max-w-md">
              <AddPlaceholder>page introduction paragraph</AddPlaceholder>
            </div>
            <p data-reveal="rise" className="label mt-10 hidden lg:block">
              Shape — {SHAPE_NAMES[shape]}
            </p>
          </div>
          <div aria-hidden="true" className="hidden lg:block" />
        </div>
      </section>

      <section data-rail="Content" className="relative px-5 py-28 md:px-10 md:py-40">
        <div className="mx-auto max-w-[1600px]">
          <Label className="mb-6">{title}</Label>
          {children ?? (
            <div className="max-w-2xl">
              <AddPlaceholder>{bodyPlaceholder}</AddPlaceholder>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
