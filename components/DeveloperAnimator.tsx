"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export default function DeveloperAnimator({
  sectionId,
}: {
  sectionId: string;
}) {
  useEffect(() => {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const contentEl = section.querySelector<HTMLElement>(".dev-content");
    const imageEl = section.querySelector<HTMLElement>(".dev-image");

    const ctx = gsap.context(() => {
      if (contentEl) {
        gsap.fromTo(
          contentEl,
          { x: -50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power4.out",
            force3D: true,
            scrollTrigger: { trigger: section, start: "top 80%" },
          },
        );
      }
      if (imageEl) {
        gsap.fromTo(
          imageEl,
          { scale: 0.8, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.2,
            ease: "expo.out",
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
