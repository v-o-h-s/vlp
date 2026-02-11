"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { HiSparkles } from "react-icons/hi";
import { steps } from "@/lib/lib";
export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only run on client
    if (!sectionRef.current) return;

    const ctx = gsap.context((self) => {
      const q = gsap.utils.selector(sectionRef);

      // Header animation
      gsap.fromTo(
        q(".section-header"),
        { y: 30, opacity: 0 },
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

      // Card animations and scroll tracking
      const cards = q(".how-it-works-card");
      cards.forEach((card, index) => {
        // Active Step Tracking
        ScrollTrigger.create({
          trigger: card,
          start: "top 40%", // Trigger slightly above center for better UX
          end: "bottom 40%",
          onEnter: () => setActiveStep(index),
          onEnterBack: () => setActiveStep(index),
        });

        // Entrance Animation
        gsap.fromTo(
          card,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    }, sectionRef);

    // Initial refresh to ensure correct positions
    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  const scrollToStep = (index: number) => {
    const element = document.getElementById("step-card-" + index);
    if (element) {
      // Offset for comfortable viewing
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="how-it-works relative py-32 bg-white" // Removed global overflow-hidden so sticky works
    >
      {/* Background Container - Handles Overflow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-transparent" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-linear-to-br from-secondary/10 to-cyan-400/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="section-header mb-20 md:mb-32 text-center md:text-left"
        >
          <span className="section-label justify-center md:justify-start">
            <HiSparkles size={16} />
            Simple Workflow
          </span>
          <h2 className="section-title">
            How <span className="gradient-text-primary">Vollio</span> works
          </h2>
          <p className="section-subtitle md:mx-0">
            From upload to mastery in four simple steps.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 relative">
          {/* LEFT SIDEBAR - Sticky Navigation Steps */}
          <div className="hidden lg:block lg:w-1/3">
            <div className="sticky top-[20vh] flex flex-col gap-4">
              {steps.map((s, i) => {
                const isActive = activeStep === i;
                return (
                  <div
                    key={i}
                    onClick={() => scrollToStep(i)}
                    className={`group cursor-pointer p-6 rounded-2xl border-l-[6px] transition-all duration-300 ease-out  
                          
                      ${
                        isActive
                          ? ` ${s.border} shadow-xl  shadow-gray-100 scale-105 z-10 
                            bg-linear-to-r from-indigo-600 to-indigo-600
                            bg-no-repeat bg-[position:0_100%] bg-[length:0%_100%]
                            transition-all duration-500 hover:bg-[length:100%_100%] 
                          `
                          : "border-transparent opacity-60 hover:opacity-100 hover:bg-gray-50 hover:pl-7"
                      }`}
                  >
                    <div className="flex items-center justify-between mb-2 ">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold ${
                            isActive
                              ? `${s.bg} ${s.color}`
                              : "bg-gray-100 text-gray-500 "
                          }`}
                        >
                          {s.step}
                        </span>
                        <h3
                          className={`text-xl font-bold transition-colors ${
                            isActive
                              ? "text-gray-900 group-hover:text-white"
                              : "text-gray-500"
                          }`}
                        >
                          {s.navTitle}
                        </h3>
                      </div>
                      {isActive && (
                        <HiSparkles
                          className={`${s.color} group-hover:text-white`}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT CONTENT - Scrolling Explanations */}
          <div className="lg:w-2/3 flex flex-col gap-32 pb-32">
            {steps.map((s, i) => {
              const StepComponent = s.component;
              return (
                <div
                  key={i}
                  id={"step-card-" + i}
                  className="how-it-works-card min-h-[60vh] flex flex-col justify-center scroll-mt-32"
                >
                  {/* Visual Preview Card */}
                  <div
                    className={`relative aspect-video rounded-3xl overflow-hidden bg-white border border-gray-100 ${s.shadow} shadow-2xl mb-10 group transition-transform duration-500 hover:scale-[1.02]`}
                  >
                    {/* Animated Step Component */}
                    <div
                      className={`absolute inset-0 ${s.bg} flex items-center justify-center relative overflow-hidden`}
                    >
                      <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
                      {StepComponent && <StepComponent />}
                    </div>
                  </div>

                  {/* Text Explanation */}
                  <div className="pl-4 border-l-4 border-gray-100">
                    <span className="lg:hidden text-sm font-bold uppercase tracking-wider text-gray-400 mb-2 block">
                      Step {s.step}
                    </span>
                    <h3 className="text-3xl md:text-3xl font-bold text-gray-900 mb-4">
                      {s.title}
                    </h3>
                    <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl">
                      {s.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
