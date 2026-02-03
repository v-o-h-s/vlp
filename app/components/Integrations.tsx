"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  SiGoogleclassroom,
  SiMoodle,
  SiCanvas,
  SiNotion,
  SiSlack,
} from "react-icons/si";
import { FaGraduationCap, FaChalkboard } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

export default function Integrations() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate connections
      gsap.fromTo(
        ".connection-line",
        { strokeDashoffset: 1000 },
        {
          strokeDashoffset: 0,
          duration: 2,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          },
        },
      );

      // Animate icons
      gsap.fromTo(
        ".integration-icon",
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: "back.out(1.7)",
          delay: 0.5,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          },
        },
      );

      // Pulse Animation for lines
      gsap.to(".connection-pulse", {
        strokeDashoffset: -200,
        repeat: -1,
        duration: 3,
        ease: "linear",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const integrations = [
    {
      icon: SiGoogleclassroom,
      name: "Google Classroom",
      color: "text-green-600",
      bg: "bg-green-50",
      x: -180,
      y: -80,
    },
    {
      icon: SiMoodle,
      name: "Moodle",
      color: "text-orange-500",
      bg: "bg-orange-50",
      x: 180,
      y: -80,
    },
    {
      icon: SiCanvas,
      name: "Canvas",
      color: "text-red-600",
      bg: "bg-red-50",
      x: -220,
      y: 40,
    },
    {
      icon: FaChalkboard,
      name: "Blackboard",
      color: "text-gray-800",
      bg: "bg-gray-50",
      x: 220,
      y: 40,
    },
    {
      icon: SiNotion,
      name: "Notion",
      color: "text-gray-900",
      bg: "bg-gray-100",
      x: -120,
      y: 140,
    },
    {
      icon: SiSlack,
      name: "Slack",
      color: "text-purple-600",
      bg: "bg-purple-50",
      x: 120,
      y: 140,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-24 bg-white overflow-hidden"
    >
      <div className="absolute inset-0 bg-gray-50/50" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Text Content */}
          <div className="text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <FaGraduationCap /> Ecocystem
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 leading-tight">
              Seamlessly Syncs with Your{" "}
              <span className="gradient-text-primary">Campus Tools</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Don't change how you work. Vollio integrates directly with the
              platforms you use every day, ensuring your study materials are
              always where you need them.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "One-click import from Google Classroom",
                "Auto-sync grades to Canvas & Blackboard",
                "Export flashcards directly to Notion",
                "Share study guides via Slack",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="3"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-gray-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <button className="px-8 py-3 bg-white border border-gray-200 text-gray-900 font-semibold rounded-xl hover:bg-gray-50 transition-colors shadow-xs">
              View All Integrations
            </button>
          </div>

          {/* Right Column: Connection Graph */}
          <div
            ref={containerRef}
            className="relative h-[500px] w-full flex items-center justify-center"
          >
            {/* Graph Container */}
            <div className="relative w-full h-full flex items-center justify-center">
              {/* SVG Connections Layer */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{ overflow: "visible" }}
              >
                <g
                  transform="translate(50%, 50%)"
                  className="translate-x-1/2 translate-y-1/2"
                >
                  {/* Note: React JSX transform origin is tricky with percentages in SVG, better to center the group via CSS or explicit center coordinates if known. 
                        Since we are in a flexible div, let's assume the center of the SVG is 0,0 for the lines if we translate the group to center.
                        Actually, easier: Let's assume standard coordinates and center visually.
                    */}
                </g>
                {/* 
                        Re-implementation:
                        We need the lines to originate from the distinct center of this column's container.
                        We will use absolute positioning for everything relative to the container center.
                    */}
              </svg>

              {/* Drawn Connections (Visual) */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="-250 -250 500 500"
              >
                {integrations.map((item, i) => (
                  <g key={i}>
                    {/* Static Line: Center to Icon */}
                    <line
                      x1="0"
                      y1="0"
                      x2={item.x * 0.8}
                      y2={item.y * 0.8} // Stop early
                      className="connection-line stroke-indigo-100"
                      strokeWidth="2"
                    />
                    {/* Pulse moving OUTWARD */}
                    <circle r="3" fill="#6366f1">
                      <animateMotion
                        dur={`${2 + (i % 2)}s`}
                        repeatCount="indefinite"
                        path={`M 0 0 L ${item.x * 0.8} ${item.y * 0.8}`} // Outward path
                        keyPoints="0;1"
                        keyTimes="0;1"
                      />
                    </circle>
                  </g>
                ))}
              </svg>

              {/* Central Hub: Vollio Logo */}
              <div className="relative z-30 w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center animate-blob">
                <div className="absolute inset-0 bg-indigo-500/10 blur-xl rounded-full" />
                {/* Logo Image */}
                <img
                  src="/logo-icon.png"
                  alt="Vollio"
                  className="w-12 h-12 object-contain relative z-10"
                />
              </div>

              {/* Satellite Icons */}
              {integrations.map((item, i) => (
                <div
                  key={i}
                  className="integration-icon absolute z-20 flex flex-col items-center gap-2"
                  style={{
                    transform: `translate(${item.x}px, ${item.y}px)`,
                  }}
                >
                  <div
                    className={`w-14 h-14 rounded-2xl ${item.bg} border-2 border-white shadow-lg flex items-center justify-center transition-transform hover:scale-110 duration-300`}
                  >
                    <item.icon className={`text-2xl ${item.color}`} />
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 bg-white/90 px-2 py-0.5 rounded-full shadow-xs border border-gray-100">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
