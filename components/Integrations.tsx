"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import {
  SiGoogleclassroom,
  SiMoodle,
  SiCanvas,
  SiNotion,
} from "react-icons/si";
import { FaGraduationCap, FaChalkboard, FaGoogleDrive } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";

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
          force3D: true,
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
        force3D: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const integrations = [
    {
      icon: SiGoogleclassroom,
      name: "Google Classroom",
      description:
        "Import assignments and course materials directly from your classes.",
      color: "text-green-600",
      bg: "bg-green-50",
      x: -180,
      y: -80,
    },
    {
      icon: SiMoodle,
      name: "Moodle",
      description:
        "Sync course materials and lecture notes from your Moodle courses.",
      color: "text-orange-500",
      bg: "bg-orange-50",
      x: 180,
      y: -80,
    },
    {
      icon: SiCanvas,
      name: "Canvas",
      description:
        "Import assignments, readings, and course documents from Canvas.",
      color: "text-red-600",
      bg: "bg-red-50",
      x: -220,
      y: 40,
    },
    {
      icon: FaChalkboard,
      name: "Blackboard",
      description: "Connect your Blackboard courses to import study materials.",
      color: "text-gray-800",
      bg: "bg-gray-50",
      x: 220,
      y: 40,
    },
    {
      icon: FaGoogleDrive,
      name: "Google Drive",
      description:
        "Access and import your PDFs and documents from Google Drive.",
      color: "text-blue-500",
      bg: "bg-blue-50",
      x: 0,
      y: 140,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="integrations"
      className="relative py-24 bg-white overflow-x-hidden"
    >
      <div className="absolute inset-0 bg-gray-50/50" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Desktop: Two-column layout with animated graph */}
        <div className="hidden md:grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column: Text Content */}
          <div className="text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <FaGraduationCap /> Integrations
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 leading-tight">
              Import Your Documents{" "}
              <span className="gradient-text-primary">From Anywhere</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Connect Vollio with your favorite platforms to seamlessly import
              lecture notes, PDFs, and study materials. Keep all your documents
              in one powerful reading environment.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "Import assignments & materials from the LMS your university uses",
                "Upload PDFs, documents, and lecture notes directly",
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

            <Link
              href="/integrations"
              className="inline-block px-8 py-3 bg-white border border-gray-200 text-gray-900 font-semibold rounded-xl hover:bg-gray-50 transition-colors shadow-xs"
            >
              View All Integrations
            </Link>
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
                  src="/logo.png"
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

        {/* Mobile: Card-based grid layout */}
        <div className="md:hidden py-12">
          <div className="text-center mb-8">
            <h2 className="text-balance text-3xl font-semibold">
              Import Your Documents From Anywhere
            </h2>
            <p className="text-gray-600 mt-4">
              Connect Vollio with your favorite platforms to seamlessly import
              lecture notes, PDFs, and study materials.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {integrations.map((item, i) => (
              <IntegrationCard
                key={i}
                title={item.name}
                description={item.description}
                link="/integrations"
              >
                <item.icon className={`${item.color} size-10`} />
              </IntegrationCard>
            ))}

            {/* Add Notion for mobile */}
            <IntegrationCard
              title="Notion"
              description="Import your notes and documents from Notion for AI-powered reading."
              link="/integrations"
            >
              <SiNotion className="text-gray-900 size-10" />
            </IntegrationCard>
          </div>
        </div>
      </div>
    </section>
  );
}

const IntegrationCard = ({
  title,
  description,
  children,
  link = "/integrations",
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  link?: string;
}) => {
  return (
    <Card className="p-6">
      <div className="relative">
        <div className="*:size-10">{children}</div>

        <div className="space-y-2 py-6">
          <h3 className="text-base font-medium">{title}</h3>
          <p className="text-muted-foreground line-clamp-2 text-sm">
            {description}
          </p>
        </div>

        <div className="flex gap-3 border-t border-dashed pt-6">
          <Button
            asChild
            variant="secondary"
            size="sm"
            className="gap-1 pr-2 shadow-none"
          >
            <Link href={link}>
              Learn More
              <ChevronRight className="ml-0 size-3.5! opacity-50" />
            </Link>
          </Button>
        </div>
      </div>
    </Card>
  );
};
