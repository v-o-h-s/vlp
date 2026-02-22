"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export default function StatsAnimator({
  sectionId,
  trackId,
}: {
  sectionId: string;
  trackId: string;
}) {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const section = document.getElementById(sectionId);
    const track = document.getElementById(trackId);
    if (!track || !section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        track,
        { x: "0%" },
        {
          x: "-20%",
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        },
      );
    });

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [sectionId, trackId]);

  return null;
}
