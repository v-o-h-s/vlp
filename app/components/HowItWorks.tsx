"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BiCloudUpload, BiHighlight, BiBulb, BiLayer } from "react-icons/bi";
import { HiSparkles } from "react-icons/hi";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    id: "upload",
    step: "01",
    icon: BiCloudUpload,
    navTitle: "Upload",
    title: "Upload Your Document",
    description:
      "Drag and drop PDFs, docs, or lecture slides. Vollio instantly processes them, ready for deep analysis.",
    color: "text-indigo-600",
    bg: "bg-gray-50",
    border: "border-indigo-600",
    shadow: "shadow-gray-200",
  },
  {
    id: "open",
    step: "02",
    icon: BiLayer,
    navTitle: "Open",
    title: "Open in Viewer",
    description:
      "Your file opens in our distraction-free reader. Clean, fast, and optimized for focus.",
    color: "text-indigo-600",
    bg: "bg-gray-50",
    border: "border-indigo-600",
    shadow: "shadow-gray-200",
  },
  {
    id: "highlight",
    step: "03",
    icon: BiHighlight,
    navTitle: "Highlight",
    title: "Highlight Text",
    description:
      "Select any text you simply want to remember or don't understand. Highlights are synced and searchable.",
    color: "text-indigo-600",
    bg: "bg-gray-50",
    border: "border-indigo-600",
    shadow: "shadow-gray-200",
  },
  {
    id: "explain",
    step: "04",
    icon: BiBulb,
    navTitle: "Explain",
    title: "Explain with AI",
    description:
      "Stuck? Click 'Explain' on your selection. Our AI breaks down complex concepts into simple terms instantly.",
    color: "text-indigo-600",
    bg: "bg-gray-50",
    border: "border-indigo-600",
    shadow: "shadow-gray-200",
  },
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );

      // Card Scroll Triggers
      const cards = gsap.utils.toArray<HTMLElement>(".how-it-works-card");
      cards.forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top center", // Trigger when top of card hits center of screen
          end: "bottom center",
          onEnter: () => setActiveStep(index),
          onEnterBack: () => setActiveStep(index),
        });

        // Card entrance animation
        gsap.fromTo(
          card,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
            },
          },
        );
      });
    }, sectionRef);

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
      className="relative py-32 bg-white" // Removed global overflow-hidden so sticky works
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
                    className={`group cursor-pointer p-6 rounded-2xl border-l-[6px] transition-all duration-300 ease-out ${
                      isActive
                        ? `bg-white ${s.border} shadow-xl shadow-gray-100 scale-105 z-10`
                        : "border-transparent opacity-60 hover:opacity-100 hover:bg-gray-50 hover:pl-7"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold ${
                            isActive
                              ? `${s.bg} ${s.color}`
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {s.step}
                        </span>
                        <h3
                          className={`text-xl font-bold transition-colors ${
                            isActive ? "text-gray-900" : "text-gray-500"
                          }`}
                        >
                          {s.navTitle}
                        </h3>
                      </div>
                      {isActive && <HiSparkles className={s.color} />}
                    </div>

                    {/* Expandable description for active step only */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ${isActive ? "max-h-20 mt-2 opacity-100" : "max-h-0 opacity-0"}`}
                    >
                      <p className="text-sm text-gray-500 leading-relaxed">
                        {s.description.split(".")[0]}.
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT CONTENT - Scrolling Explanations */}
          <div className="lg:w-2/3 flex flex-col gap-32 pb-32">
            {steps.map((s, i) => {
              const Icon = s.icon;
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
                    {/* Content Placeholder */}
                    <div
                      className={`absolute inset-0 pt-10 ${s.bg} flex items-center justify-center relative overflow-hidden`}
                    >
                      <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />

                      {/* Animated Step-Specific Visuals */}
                      <div className="relative z-10 flex flex-col items-center gap-6 p-8 text-center transform transition-all duration-500 group-hover:scale-110">
                        <div
                          className={`w-24 h-24 rounded-3xl bg-white shadow-xl flex items-center justify-center ${s.color}`}
                        >
                          <Icon size={48} />
                        </div>
                        <div className="w-48 h-2 bg-gray-200/50 rounded-full" />
                        <div className="w-32 h-2 bg-gray-200/50 rounded-full delay-75" />
                      </div>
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
