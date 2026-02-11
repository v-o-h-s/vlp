"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { features } from "@/lib/lib";
import { HiSparkles } from "react-icons/hi";
import { useIsMobile } from "@/hooks/useIsMobile";
import { cn } from "@/lib/utils";
export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const isMobile = useIsMobile();
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { currentTarget, clientX, clientY } = e;
    const { left, top } = currentTarget.getBoundingClientRect();
    const x = clientX - left;
    const y = clientY - top;
    currentTarget.style.setProperty("--mouse-x", `${x}px`);
    currentTarget.style.setProperty("--mouse-y", `${y}px`);
  };

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(sectionRef);

      // Header animation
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

      // Highlight text animation
      cardsRef.current.forEach((card) => {
        if (!card) return;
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
    }, sectionRef);

    // Initial refresh to ensure correct positions
    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="features"
      className={cn(
        "relative py-32 bg-transparent  ",
        isMobile ? "overflow-x-hidden" : "",
      )}
    >
      {/* Background - Silver sheen */}
      <div className="absolute inset-0 bg-transparent" />
      <div className="absolute inset-0 grid-pattern opacity-100 mix-blend-soft-light" />

      {/* Accent Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-linear-to-r from-primary/10 via-secondary/10 to-cyan-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headerRef} className="section-header mb-32">
          <span className="section-label">
            <HiSparkles size={16} />
            Powerful Features
          </span>
          <h2 className="section-title">
            Your all-in-one productivity suite for{" "}
            <span className="gradient-text-primary">studying.</span>
          </h2>
          <p className="section-subtitle">
            Stop switching apps. Vollio pairs an AI document viewer with a
            modular note-taking system. Read smarter, capture instantly.
          </p>
        </div>

        {/* Stacking Cards Container */}
        <div className="flex flex-col gap-12 pb-32">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            // Alternate layout for visual variety
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                ref={(el) => {
                  cardsRef.current[index] = el;
                }}
                onMouseMove={handleMouseMove}
                className="group sticky top-32 bg-white/90 backdrop-blur-xl border border-gray-200 shadow-[0_-5px_30px_rgba(0,0,0,0.08),0_10px_30px_rgba(0,0,0,0.1)] rounded-[2.5rem] overflow-hidden transition-all duration-500 flex flex-row items-center"
                style={{
                  top: `calc(120px + ${index * 24}px)`,
                  minHeight: "700px",
                }}
              >
                <div
                  className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(59, 130, 246, 0.1), transparent 40%)`,
                  }}
                />
                <div className="grid md:grid-cols-2 gap-8 md:gap-12 h-full p-8 md:p-12 items-center relative z-10">
                  {/* Text Content */}
                  <div
                    className={`flex flex-col items-start gap-6 ${!isEven ? "md:order-2" : ""}`}
                  >
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center ${feature.gradient} text-primary shadow-sm`}
                    >
                      <Icon size={32} />
                    </div>

                    <div>
                      <h3 className="text-3xl font-semibold text-gray-900 mb-4 tracking-tight">
                        {feature.title}
                      </h3>
                      <p className="text-lg text-gray-600 leading-relaxed min-h-[84px] transition-all duration-300">
                        {feature.description.map((segment, i) => (
                          <span
                            key={i}
                            className={
                              segment.highlight
                                ? "highlight-text bg-linear-to-r from-blue-200/60 to-blue-200/60 bg-no-repeat bg-left-bottom bg-[length:0%_100%] text-gray-900 px-0.5 rounded-sm transition-[background-size]"
                                : ""
                            }
                          >
                            {segment.text}
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>

                  {/* Visual / Component */}
                  <div
                    className={`relative w-full aspect-square md:aspect-auto md:h-full min-h-[300px] rounded-3xl overflow-hidden bg-gray-50 flex items-center justify-center ${!isEven ? "md:order-1" : ""}`}
                  >
                    <feature.component gradient={feature.gradient} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
