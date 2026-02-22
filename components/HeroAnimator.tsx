"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export default function HeroAnimator() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const hero = document.getElementById("product");
    if (!hero) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(".hero-headline", { opacity: 0 }, { opacity: 1, duration: 0.6 })
        .fromTo(
          ".hero-badge",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
        )
        .fromTo(
          ".hero-title",
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.2",
        )
        .fromTo(
          ".hero-subtitle",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.4",
        )
        .fromTo(
          ".hero-highlight",
          { y: 20, opacity: 0, scale: 0.8 },
          { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)" },
          "-=0.2",
        )
        .fromTo(
          ".hero-subtext",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.2",
        )
        .fromTo(
          ".hero-cta",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.4",
        )
        .fromTo(
          ".hero-preview",
          { y: 80, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 1, ease: "power2.out" },
          "-=0.4",
        );

      // Rotating Text Timeline (Infinite Loop)
      const rotateTl = gsap.timeline({ repeat: -1 });
      rotateTl.delay(2.5);
      [25, 50, 75].forEach((stepPercent) => {
        rotateTl.to(".rotating-text-track", {
          y: `-${stepPercent}%`,
          duration: 0.6,
          ease: "power2.inOut",
          delay: 2,
        });
      });
      rotateTl.set(".rotating-text-track", { y: "0%" });
    }, hero);

    return () => ctx.revert();
  }, []);

  return null;
}
