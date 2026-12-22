"use client";

import { useEffect, useRef } from "react";

type ParallaxOptions = {
  /** Travel in percent of the element height. */
  strength?: number;
  /** Optional extra scale applied while scrolling. */
  scale?: boolean;
};

/**
 * Scroll-driven parallax powered by GSAP ScrollTrigger.
 * Loaded lazily on the client and fully skipped for reduced-motion users.
 */
export function useGsapParallax<T extends HTMLElement>({
  strength = 12,
  scale = false,
}: ParallaxOptions = {}) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let context: { revert: () => void } | undefined;
    let cancelled = false;

    (async () => {
      const [gsapModule, scrollTriggerModule] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      const gsap = gsapModule.default ?? gsapModule;
      const ScrollTrigger = scrollTriggerModule.ScrollTrigger;
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      context = gsap.context(() => {
        gsap.fromTo(
          element,
          { yPercent: -strength, scale: scale ? 1.08 : 1 },
          {
            yPercent: strength,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: element.parentElement ?? element,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }, element);
    })();

    return () => {
      cancelled = true;
      context?.revert();
    };
  }, [strength, scale]);

  return ref;
}
