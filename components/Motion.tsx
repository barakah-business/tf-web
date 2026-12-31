"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Motion({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const loaderDoneRef = useRef(false);

  // Lenis (lerp 0.1) once for the app lifetime
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenisRef.current = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    let fallback: ReturnType<typeof setTimeout> | undefined;
    const startScrolling = () => {
      loaderDoneRef.current = true;
      if (fallback) clearTimeout(fallback);
      lenis.start();
    };
    window.addEventListener("tf:loader-done", startScrolling);
    // Returning visit: the loader skips itself and may have dispatched
    // "tf:loader-done" before this effect subscribed — never stay stopped.
    if (!document.querySelector("[data-loader]")) {
      startScrolling();
    } else {
      lenis.stop();
      // Safety net: scrolling must always become available again.
      fallback = setTimeout(startScrolling, 4000);
    }

    return () => {
      if (fallback) clearTimeout(fallback);
      window.removeEventListener("tf:loader-done", startScrolling);
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);

  // Scroll animations, rebuilt per route
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const scrubTweens: gsap.core.Animation[] = [];
    let scrubPaused = false;
    const onPauseToggle = (e: Event) => {
      scrubPaused = Boolean((e as CustomEvent<{ paused?: boolean }>).detail?.paused);
      scrubTweens.forEach((t) => (scrubPaused ? t.pause() : t.resume()));
      if (scrubPaused) {
        // Freeze highlighting at the readable base text while paused.
        document.querySelectorAll(".sw-bold").forEach((el) => ((el as HTMLElement).style.opacity = "0"));
      }
      ScrollTrigger.refresh();
    };
    window.addEventListener("tf:animation-pause", onPauseToggle);

    const init = () => {
      if (cancelled) return;
      document.documentElement.classList.add("anim-ready");

      let ctx: ReturnType<typeof gsap.context> | undefined;
      try {
        ctx = gsap.context(() => {
          // Headlines: words rise from a line mask (1.15s, power4.out, stagger 0.055)
          gsap.utils.toArray<HTMLElement>('[data-reveal="headline"]').forEach((el) => {
            const words = el.querySelectorAll(".word-inner");
            if (!words.length) return;
            gsap.fromTo(
              words,
              { yPercent: 115, y: 0 },
              {
                yPercent: 0,
                y: 0,
                duration: 1.15,
                ease: "power4.out",
                stagger: 0.055,
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              },
            );
          });

          // Hero brand/title: always sharp and visible — no blur-in tween.
          gsap.utils.toArray<HTMLElement>('[data-reveal="title"]').forEach((el) => {
            gsap.to(el, {
              opacity: 1,
              clipPath: "inset(0 0% 0 0)",
              filter: "blur(0px)",
              duration: 1.5,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
            });
          });

          // Labels and rows: rise 20px and fade (0.8s, stagger 0.05)
          ScrollTrigger.batch('[data-reveal="rise"]', {
            start: "top 92%",
            once: true,
            onEnter: (els) =>
              gsap.to(els, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "power3.out",
                stagger: 0.05,
              }),
          });

          // Divider lines: draw from the left (1.1s)
          gsap.utils.toArray<HTMLElement>('[data-reveal="line"]').forEach((el) => {
            gsap.to(el, {
              scaleX: 1,
              duration: 1.1,
              ease: "power3.inOut",
              scrollTrigger: { trigger: el, start: "top 94%", once: true },
            });
          });

          // Scroll-highlight paragraphs: bold white overlay words fade in as
          // the paragraph scrolls through view (opacity only, no reflow).
          // Honours the Pause animation control via tf:animation-pause.
          gsap.utils.toArray<HTMLElement>("[data-scrub-words]").forEach((el) => {
            const overlays = el.querySelectorAll(".sw-bold");
            if (!overlays.length) return;
            const tween = gsap.to(overlays, {
              opacity: 1,
              ease: "none",
              stagger: 0.05,
              scrollTrigger: {
                trigger: el,
                start: "top 85%",
                end: "bottom 45%",
                scrub: true,
              },
            });
            scrubTweens.push(tween);
          });

          // Home WhatsApp preview sequence: inside a tall CSS-sticky section,
          // scrub 1 -> 2 -> 4 with fade + slight upward slide; native scroll,
          // fully reversible, releases when the section ends. Caption and
          // progress follow scroll progress. Pausable via the shared control.
          gsap.utils.toArray<HTMLElement>("[data-wa-sequence]").forEach((root) => {
            const section = root.closest<HTMLElement>(".wa-seq") || root;
            const imgs = Array.from(root.querySelectorAll<HTMLElement>(".wa-seq-img"));
            if (imgs.length < 2) return;
            const captionEl = root.querySelector<HTMLElement>("[data-wa-caption]");
            const dots = Array.from(root.querySelectorAll<HTMLElement>("[data-wa-dot]"));
            const bar = root.querySelector<HTMLElement>("[data-wa-progress]");
            const captions = imgs.map((img) => img.dataset.caption || "");
            let current = 0;

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "bottom bottom",
                scrub: true,
                onUpdate: (self) => {
                  const p = self.progress;
                  const idx = Math.min(captions.length - 1, Math.floor(p * captions.length));
                  if (idx !== current) {
                    current = idx;
                    if (captionEl && captions[idx]) captionEl.textContent = captions[idx];
                    dots.forEach((dot, i) => {
                      dot.classList.toggle("bg-gold", i === idx);
                      dot.classList.toggle("bg-cream/25", i !== idx);
                    });
                  }
                  if (bar) gsap.set(bar, { scaleX: p });
                },
              },
            });
            tl.to({}, { duration: 0.7 });
            tl.to(imgs[0], { opacity: 0, y: -28, duration: 0.5, ease: "power1.inOut" }, 0.7);
            tl.fromTo(imgs[1], { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.5, ease: "power1.inOut" }, 0.85);
            tl.to({}, { duration: 0.7 }, 1.35);
            tl.to(imgs[1], { opacity: 0, y: -28, duration: 0.5, ease: "power1.inOut" }, 2.05);
            tl.fromTo(imgs[2], { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.5, ease: "power1.inOut" }, 2.2);
            tl.to({}, { duration: 0.7 }, 2.7);
            scrubTweens.push(tl);
          });

          // Vertical line that draws as you scroll (roadmap)
          gsap.utils.toArray<HTMLElement>("[data-draw-line-y]").forEach((el) => {
            gsap.fromTo(
              el,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: el.closest("[data-draw-scope]") || el,
                  start: "top 75%",
                  end: "bottom 55%",
                  scrub: true,
                },
              },
            );
          });

          // Hero scroll fade: applied to a wrapper around the hero content (never the
          // title itself) via fromTo with an explicit autoAlpha 1 start.
          gsap.utils.toArray<HTMLElement>("[data-hero-fade]").forEach((el) => {
            gsap.fromTo(
              el,
              { autoAlpha: 1, immediateRender: false },
              {
                autoAlpha: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: el.closest("[data-pinned]") || el,
                  start: "80% top",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });

          // Pinned sections: content sticks (240vh, CSS sticky), fades out on release.
          // The hero (data-hero) is excluded — its fade is handled by the wrapper above.
          gsap.utils.toArray<HTMLElement>("[data-pinned]").forEach((section) => {
            if (section.hasAttribute("data-hero")) return;
            const inner = section.querySelector<HTMLElement>("[data-pinned-inner]");
            if (!inner) return;
            ScrollTrigger.create({
              trigger: section,
              start: "top top",
              end: "bottom top",
              onUpdate: (self) => {
                const p = self.progress;
                const fade = p > 0.82 ? 1 - (p - 0.82) / 0.18 : 1;
                inner.style.opacity = String(Math.max(0, fade));
              },
            });
          });

          // Footer: fades from transparent to solid
          gsap.utils.toArray<HTMLElement>("[data-footer]").forEach((footer) => {
            gsap.fromTo(
              footer,
              { backgroundColor: "rgba(2,10,8,0)" },
              {
                backgroundColor: "rgba(2,10,8,1)",
                ease: "none",
                scrollTrigger: { trigger: footer, start: "top bottom", end: "top 35%", scrub: true },
              },
            );
          });
        });
      } catch {
        // Animation setup failed — show all content without JS-driven states.
        document.documentElement.classList.remove("anim-ready");
        return;
      }

      cleanup = () => {
        window.removeEventListener("tf:animation-pause", onPauseToggle);
        ctx?.revert();
        document.documentElement.classList.remove("anim-ready");
      };
      void ScrollTrigger.refresh();
    };

    // Wait for the loader on first visit so hero motion plays after it lifts
    const loaderEl = document.querySelector("[data-loader]");
    if (loaderEl && !loaderDoneRef.current) {
      const onDone = () => {
        loaderDoneRef.current = true;
        // Small beat so the sheet has lifted before headline rises
        setTimeout(init, 120);
      };
      window.addEventListener("tf:loader-done", onDone, { once: true });
      const fallback = setTimeout(init, 4000);
      return () => {
        cancelled = true;
        clearTimeout(fallback);
        window.removeEventListener("tf:loader-done", onDone);
        cleanup?.();
      };
    }

    init();
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [pathname]);

  return <>{children}</>;
}
