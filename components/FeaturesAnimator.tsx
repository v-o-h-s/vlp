"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIsMobile } from "@/hooks/useIsMobile";

export default function FeaturesAnimator({ sectionId }: { sectionId: string }) {
  const isMobile = useIsMobile();

  useEffect(() => {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(section);

      gsap.fromTo(
        q(".section-header"),
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: q(".section-header"),
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        },
      );

      q(".feature-card").forEach((card: Element) => {
        const highlights = card.querySelectorAll(".highlight-text");
        if (highlights.length === 0) return;
        gsap.to(highlights, {
          backgroundSize: "100% 100%",
          duration: 1,
          ease: "power4.out",
          stagger: 0.5,
          scrollTrigger: {
            trigger: card,
            start: "top 60%",
            toggleActions: "play reverse play reverse",
          },
        });
      });
    }, section);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [sectionId]);

  // Apply overflow class on mobile via a side effect
  useEffect(() => {
    const section = document.getElementById(sectionId);
    if (!section) return;
    if (isMobile) {
      section.classList.add("overflow-x-hidden");
    } else {
      section.classList.remove("overflow-x-hidden");
    }
  }, [isMobile, sectionId]);

  return null;
}
