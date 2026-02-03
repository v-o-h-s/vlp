"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BiMouse,
  BiMessageDetail,
  BiEdit,
  BiLayer,
  BiFolder,
  BiBarChart,
} from "react-icons/bi";
import { HiSparkles } from "react-icons/hi";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: BiMouse,
    title: "Smart Text Interaction",
    description:
      'Select any text to instantly copy, tag, or add notes. Hover to reveal the AI "Explain" button for instant understanding.',
    gradient: "icon-gradient-1",
    highlights: ["Copy & Tag", "Inline Notes", "Quick Actions"],
  },
  {
    icon: BiMessageDetail,
    title: "AI Study Assistant",
    description:
      "Get context-aware explanations from a side panel chatbot that understands your document and answers your questions.",
    gradient: "icon-gradient-2",
    highlights: ["Context-Aware", "Document Q&A", "Smart Explanations"],
  },
  {
    icon: BiEdit,
    title: "Notes & Tags System",
    description:
      "Create inline notes directly on highlights. Use a powerful side editor similar to Notion with rich formatting.",
    gradient: "icon-gradient-3",
    highlights: ["Inline Notes", "Rich Editor", "Tagged Highlights"],
  },
  {
    icon: BiLayer,
    title: "Quizzes & Flashcards",
    description:
      "AI automatically generates high-quality quizzes and flashcards from your documents for effective study sessions.",
    gradient: "icon-gradient-4",
    highlights: ["Auto-Generated", "Spaced Repetition", "Progress Tracking"],
  },
  {
    icon: BiFolder,
    title: "LMS & File Management",
    description:
      "Organize your documents with a clean file explorer. Import directly from Google Classroom and other platforms.",
    gradient: "icon-gradient-1",
    highlights: ["File Explorer", "Google Classroom", "Smart Folders"],
  },
  {
    icon: BiBarChart,
    title: "Study Analytics",
    description:
      "Track your reading progress, study time, and comprehension. Get insights to optimize your learning strategy.",
    gradient: "icon-gradient-2",
    highlights: ["Progress Tracking", "Study Insights", "Performance Reports"],
  },
];

export default function Features() {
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="features"
      className="relative py-32 bg-transparent"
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
            Everything you need to{" "}
            <span className="gradient-text-primary">study smarter</span>
          </h2>
          <p className="section-subtitle">
            Vollio combines AI intelligence with intuitive design to transform
            how you read, understand, and retain information from your
            documents.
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
                className="group sticky top-32 bg-white/90 backdrop-blur-xl border border-gray-200 shadow-[0_-5px_30px_rgba(0,0,0,0.08),0_10px_30px_rgba(0,0,0,0.1)] rounded-[2.5rem] overflow-hidden transition-all duration-500"
                style={{
                  top: `calc(120px + ${index * 24}px)`,
                  minHeight: "700px",
                }}
              >
                <div className="grid md:grid-cols-2 gap-8 md:gap-12 h-full p-8 md:p-12 items-center">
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
                      <p className="text-lg text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {feature.highlights.map((highlight, i) => (
                        <span
                          key={i}
                          className="px-4 py-1.5 text-sm font-medium rounded-full bg-gray-100/80 text-gray-700 border border-transparent group-hover:border-primary/20 group-hover:bg-primary/5 group-hover:text-primary transition-all duration-300"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Visual / Graphic Placeholder */}
                  <div
                    className={`relative w-full aspect-square md:aspect-auto md:h-full min-h-[300px] rounded-3xl overflow-hidden bg-gray-50 flex items-center justify-center p-8 ${!isEven ? "md:order-1" : ""}`}
                  >
                    {/* Abstract decorative background */}
                    <div
                      className={`absolute inset-0 opacity-30 ${feature.gradient} blur-3xl`}
                    />

                    {/* Central Icon Illustration */}
                    <div className="relative z-10 p-8 rounded-full bg-white shadow-2xl shadow-blue-900/5 group-hover:scale-110 transition-transform duration-500 ease-out">
                      <Icon size={80} className="text-primary opacity-90" />
                    </div>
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
