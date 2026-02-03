"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaArrowRight } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 60, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={contentRef}
          className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-indigo-900/20"
        >
          {/* Background Gradient - Pure Black */}
          <div className="absolute inset-0 bg-black" />

          {/* Noise Texture */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light" />

          {/* Animated Glow Effects */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-900/40 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 opacity-50" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-900/40 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2 opacity-50" />

          {/* Content */}
          <div className="relative z-10 px-8 py-20 md:px-16 md:py-28 text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 mb-8">
              <span className="px-4 py-1.5 rounded-full bg-white/10 text-indigo-100 border border-white/20 text-sm font-semibold flex items-center gap-2 backdrop-blur-md shadow-lg">
                <HiSparkles size={14} className="text-yellow-300" />
                Start Learning Smarter
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 max-w-4xl mx-auto leading-tight text-white tracking-tight">
              Ready to transform how you{" "}
              <span className="bg-clip-text text-transparent bg-linear-to-r from-indigo-200 to-white">
                study?
              </span>
            </h2>

            <p className="text-xl text-indigo-100/80 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
              Join thousands of students who are already reading faster,
              understanding deeper, and retaining more with Vollio.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="group relative flex items-center gap-2 px-8 py-4 bg-linear-to-r from-indigo-500 to-purple-600 text-white rounded-full font-bold text-lg shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-1 transition-all duration-300">
                <span>Get Started Free</span>
                <FaArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform text-indigo-100"
                />
              </button>
              <button className="px-8 py-4 rounded-full bg-white/5 text-white font-semibold hover:bg-white/10 transition-all border border-white/10 hover:border-white/30 text-lg backdrop-blur-sm">
                Schedule a Demo
              </button>
            </div>

            <p className="mt-10 text-sm text-indigo-200/60 font-medium tracking-wide">
              No credit card required • Free forever plan available
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
