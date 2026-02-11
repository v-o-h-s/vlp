"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { FaArrowRight } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";
import { BiRocket } from "react-icons/bi";

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "expo.out",
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        },
      );
    }, sectionRef);

    // Refresh ScrollTrigger
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 overflow-hidden bg-white"
    >
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={contentRef}
          className="relative rounded-[3rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.1)] bg-gray-900 border border-white/5"
        >
          {/* Subtle Noise/Texture */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />

          {/* Decorative Premium Glows */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />

          {/* Content */}
          <div className="relative z-10 px-8 py-24 md:px-16 md:py-32 text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 mb-10">
              <span className="px-5 py-2 rounded-full bg-white/5 text-indigo-200 border border-white/10 text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2 backdrop-blur-xl shadow-2xl">
                <HiSparkles size={16} className="text-primary animate-pulse" />
                Stop the context switching
              </span>
            </div>

            <h2 className="text-5xl md:text-7xl font-black mb-8 max-w-4xl mx-auto leading-[1.05] text-white tracking-tight text-balance">
              Ready to study <br />
              <span className="gradient-text-primary">
                without the friction?
              </span>
            </h2>

            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-14 leading-relaxed font-medium">
              Join students who have replaced their messy tabs with
              Vollio&apos;s all-in-one cognitive workspace. One tool, total
              mastery.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <button className="cursor-pointer group relative flex items-center gap-3 px-10 py-5 bg-white text-gray-900 rounded-2xl font-black text-lg transition-all duration-300 hover:shadow-[0_20px_40px_rgba(255,255,255,0.1)] hover:-translate-y-1">
                <BiRocket size={20} className="text-primary" />
                <span>Get Started Free</span>
                <FaArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform opacity-50"
                />
              </button>

              <button className="cursor-pointer px-10 py-5 rounded-2xl bg-white/5 text-white font-black text-lg hover:bg-white/10 transition-all border border-white/10 hover:border-white/20 backdrop-blur-md">
                View Demo Project
              </button>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-white/30 font-bold text-[10px] uppercase tracking-[0.2em]">
              <span className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500/50" />
                No credit card required
              </span>
              <span className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                Free forever tier
              </span>
              <span className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500/50" />
                Instant setup
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
