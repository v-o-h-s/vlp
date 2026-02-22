"use client";

import { useEffect } from "react";
import { gsap } from "@/lib/gsap";

export default function IntegrationsAnimator({
  sectionId,
}: {
  sectionId: string;
}) {
  useEffect(() => {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll(".connection-line"),
        { strokeDashoffset: 1000 },
        {
          strokeDashoffset: 0,
          duration: 2,
          ease: "power2.inOut",
          force3D: true,
          scrollTrigger: { trigger: section, start: "top 60%" },
        },
      );

      gsap.fromTo(
        section.querySelectorAll(".integration-icon"),
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: "back.out(1.7)",
          delay: 0.5,
          scrollTrigger: { trigger: section, start: "top 60%" },
        },
      );

      gsap.to(section.querySelectorAll(".connection-pulse"), {
        strokeDashoffset: -200,
        repeat: -1,
        duration: 3,
        ease: "linear",
        force3D: true,
      });
    }, section);

    return () => ctx.revert();
  }, [sectionId]);

  return null;
}
