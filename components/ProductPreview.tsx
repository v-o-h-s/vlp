"use client";

import { useRef, useLayoutEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ProductPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);

  // ... (useLayoutEffect remains the same)
  useLayoutEffect(() => {
    // ... GSAP code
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
      className="relative mx-2 will-change-transform hero-preview rounded-2xl shadow-2xl overflow-hidden bg-gray-950 border border-white/10 aspect-video group cursor-pointer"
      onClick={() => {
        setIsPlaying(true);
        videoRef.current?.play();
      }}
    >
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          src="/saas.mp4"
          width={1920}
          height={1080}
          loop
          playsInline
          controls={isPlaying}
        />
      </div>

      {!isPlaying && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-black/40 backdrop-blur-sm transition-opacity duration-500 group-hover:bg-black/20">
          <div className="relative flex items-center justify-center">
            {/* Ripple Effect */}
            <div className="absolute w-20 h-20 bg-blue-500/30 rounded-full animate-ping opacity-75" />
            <div className="absolute w-20 h-20 bg-blue-500/20 rounded-full blur-xl" />

            {/* Play Button */}
            <div className="relative w-20 h-20 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:bg-white/20 group-hover:border-white/40 group-hover:shadow-blue-500/20">
              <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1" />
            </div>
          </div>

          <div className="mt-6 text-center">
            <h3 className="text-2xl font-bold text-white tracking-tight mb-2 drop-shadow-lg">
              Explore Vollio
            </h3>
            <p className="text-blue-200/80 font-medium text-sm tracking-wide uppercase">
              Interact with the demo
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
