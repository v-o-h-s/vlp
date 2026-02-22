"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export default function CTAAnimator({ sectionId }: { sectionId: string }) {
  useEffect(() => {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const contentEl = section.querySelector<HTMLElement>(".cta-content");

    const ctx = gsap.context(() => {
      if (contentEl) {
        gsap.fromTo(
          contentEl,
          { y: 60, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: "expo.out",
            force3D: true,
            scrollTrigger: { trigger: section, start: "top 80%" },
          },
        );
      }
    }, section);

    const timer = setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
  }, [sectionId]);

  return null;
}
