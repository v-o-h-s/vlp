"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function AiBadgeAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create a timeline for a continuous sparkle effect
      const tl = gsap.timeline({ repeat: -1, yoyo: true });

      tl.to(".ai-sparkle-main", {
        scale: 1.2,
        rotation: 15,
        duration: 1.5,
        ease: "sine.inOut",
          force3D: true,
      });

      gsap.to(".ai-sparkle-sub", {
        scale: 0.8,
        opacity: 0.6,
        duration: 1,
        stagger: {
          each: 0.5,
          yoyo: true,
          repeat: -1,
        },
        ease: "sine.inOut",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-5 h-5 flex items-center justify-center relative"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full text-blue-600"
      >
        {/* Main Star */}
        <path
          className="ai-sparkle-main origin-center"
          d="M12 2L14.366 9.634L22 12L14.366 14.366L12 22L9.634 14.366L2 12L9.634 9.634L12 2Z"
          fill="currentColor"
        />
        {/* Sub Sparkle top-right */}
        <path
          className="ai-sparkle-sub origin-center"
          d="M18 4L18.8 6.8L21.6 7.6L18.8 8.4L18 11.2L17.2 8.4L14.4 7.6L17.2 6.8L18 4Z"
          fill="#60A5FA" // blue-400
          style={{ transformBox: "fill-box" }}
        />
        {/* Sub Sparkle bottom-left */}
        <path
          className="ai-sparkle-sub origin-center"
          d="M6 16L6.8 18.8L9.6 19.6L6.8 20.4L6 23.2L5.2 20.4L2.4 19.6L5.2 18.8L6 16Z"
          fill="#818CF8" // indigo-400
          style={{ transformBox: "fill-box" }}
        />
      </svg>
    </div>
  );
}
