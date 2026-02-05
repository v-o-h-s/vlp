"use client";

import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaPlay } from "react-icons/fa";

export default function ProductPreview() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Main Container Expansion Animation
      gsap.fromTo(
        containerRef.current,
        {
          scale: 0.9,
          transformOrigin: "center top",
          willChange: "transform", // Optimize for performance
        },
        {
          scale: 1,
          rotation: 0.01, // Force sub-pixel rendering
          ease: "power3.out",
          duration: 1.2, // Slightly smoother duration
          force3D: true, // Force hardware acceleration
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            end: "center center",
            scrub: 1,
          },
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      id="product-demo"
      className="relative mx-2 will-change-transform hero-preview rounded-2xl shadow-2xl overflow-hidden bg-gray-900 border border-white/10 aspect-[21/10] group cursor-pointer px-4"
    >
      {/* Thumbnail Background */}
      <div className="absolute inset-0 bg-linear-to-br from-gray-900 via-blue-900/20 to-gray-900 z-0" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 z-0 mix-blend-overlay" />
      <div className="absolute inset-0 grid-pattern opacity-10 z-0" />

      {/* Play Button Container */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 transition-transform duration-500 group-hover:scale-105">
        <div className="relative flex items-center justify-center">
          {/* Ripple Effect */}
          <div className="absolute w-20 h-20 bg-blue-500/30 rounded-full animate-ping opacity-75" />
          <div className="absolute w-20 h-20 bg-blue-500/20 rounded-full blur-xl" />

          {/* Button */}
          <div className="relative w-20 h-20 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:bg-white/20 group-hover:border-white/40 group-hover:shadow-blue-500/20">
            <FaPlay className="ml-1 text-3xl text-white drop-shadow-md" />
          </div>
        </div>

        <div className="mt-6 text-center">
          <h3 className="text-2xl font-bold text-white tracking-tight mb-2 drop-shadow-lg">
            See Vollio in Action
          </h3>
          <p className="text-blue-200/80 font-medium text-sm tracking-wide uppercase">
            Watch the 2 min demo
          </p>
        </div>
      </div>
    </div>
  );
}
