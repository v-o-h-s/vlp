"use client";

import { useEffect } from "react";
import { gsap } from "@/lib/gsap";

export default function TestimonialsAnimator({
  sectionId,
}: {
  sectionId: string;
}) {
  useEffect(() => {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const ctx = gsap.context(() => {
      const header = section.querySelector(".section-header");
      const track1 = section.querySelector<HTMLElement>(".testimonial-track-1");
      const track2 = section.querySelector<HTMLElement>(".testimonial-track-2");

      if (header) {
        gsap.fromTo(
          header,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            force3D: true,
            scrollTrigger: {
              trigger: header,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        );
      }

      if (track1) {
        gsap.set(track1, { xPercent: 0, force3D: true });
        gsap.to(track1, {
          xPercent: -50,
          ease: "none",
          duration: 30,
          force3D: true,
          repeat: -1,
        });
      }

      if (track2) {
        gsap.set(track2, { xPercent: -50, force3D: true });
        gsap.to(track2, {
          xPercent: 0,
          ease: "none",
          duration: 35,
          force3D: true,
          repeat: -1,
        });
      }
    }, section);

    return () => ctx.revert();
  }, [sectionId]);

  return null;
}
