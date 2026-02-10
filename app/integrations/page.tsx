"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  SiGoogleclassroom,
  SiMoodle,
  SiCanvas,
  SiNotion,
  SiSlack,
} from "react-icons/si";
import {
  FaGoogleDrive,
  FaChalkboard,
  FaArrowLeft,
  FaCheck,
  FaPlug,
  FaArrowRight,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi2";

gsap.registerPlugin(ScrollTrigger);

interface Integration {
  icon: React.ElementType;
  name: string;
  description: string;
  color: string;
  bgGradient: string;
  iconBg: string;
  status: "available" | "coming-soon";
  features: string[];
}

const integrations: Integration[] = [
  {
    icon: SiGoogleclassroom,
    name: "Google Classroom",
    description:
      "Import course materials, PDFs, and assignments from Google Classroom directly into Vollio for enhanced reading and studying.",
    color: "text-green-600",
    bgGradient: "from-green-50 to-emerald-50",
    iconBg: "bg-green-100",
    status: "available",
    features: [
      "Import PDFs and documents from classes",
      "Access course materials easily",
      "AI-powered reading and highlights",
      "Auto-generate quizzes from materials",
    ],
  },
  {
    icon: FaGoogleDrive,
    name: "Google Drive",
    description:
      "Import PDFs, documents, and study materials directly from your Google Drive into Vollio's AI-powered reading environment.",
    color: "text-blue-500",
    bgGradient: "from-blue-50 to-sky-50",
    iconBg: "bg-blue-100",
    status: "available",
    features: [
      "Browse & import PDFs directly",
      "Supports multiple document formats",
      "Instant AI explanations on import",
      "Generate flashcards automatically",
    ],
  },
  {
    icon: SiMoodle,
    name: "Moodle",
    description:
      "Import lecture notes, PDFs, and course materials from Moodle into Vollio for better reading and studying.",
    color: "text-orange-500",
    bgGradient: "from-orange-50 to-amber-50",
    iconBg: "bg-orange-100",
    status: "coming-soon",
    features: [
      "Import course PDFs",
      "Access lecture materials",
      "AI-powered study tools",
    ],
  },
  {
    icon: SiCanvas,
    name: "Canvas",
    description:
      "Import syllabi, lecture PDFs, and course documents from Canvas into Vollio's enhanced reading interface.",
    color: "text-red-600",
    bgGradient: "from-red-50 to-rose-50",
    iconBg: "bg-red-100",
    status: "coming-soon",
    features: [
      "Import course documents",
      "Access PDFs easily",
      "AI study features",
    ],
  },
  {
    icon: FaChalkboard,
    name: "Blackboard",
    description:
      "Import course materials and PDFs from Blackboard into Vollio for enhanced reading with AI-powered features.",
    color: "text-gray-800",
    bgGradient: "from-gray-50 to-slate-50",
    iconBg: "bg-gray-100",
    status: "coming-soon",
    features: ["Import course PDFs", "Access materials", "AI reading tools"],
  },
  {
    icon: SiNotion,
    name: "Notion",
    description:
      "Export AI-generated flashcards, highlights, and study notes from Vollio directly to your Notion workspace.",
    color: "text-gray-900",
    bgGradient: "from-gray-50 to-neutral-50",
    iconBg: "bg-gray-200",
    status: "coming-soon",
    features: ["Export flashcards", "Sync highlights", "Share notes"],
  },
  {
    icon: SiSlack,
    name: "Slack",
    description:
      "Share AI-generated summaries, key highlights, and study notes with your study group via Slack.",
    color: "text-purple-600",
    bgGradient: "from-purple-50 to-violet-50",
    iconBg: "bg-purple-100",
    status: "coming-soon",
    features: ["Share highlights", "Export summaries", "Collaborate easily"],
  },
];

export default function IntegrationsPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero text animation
      gsap.fromTo(
        ".integrations-hero-content > *",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          delay: 0.2,
        },
      );

      // Active integration cards
      gsap.fromTo(
        ".integration-card-active",
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: "power3.out",
          delay: 0.5,
        },
      );

      // Coming soon cards
      gsap.fromTo(
        ".integration-card-soon",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".coming-soon-section",
            start: "top 75%",
          },
        },
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const activeIntegrations = integrations.filter(
    (i) => i.status === "available",
  );
  const comingSoonIntegrations = integrations.filter(
    (i) => i.status === "coming-soon",
  );

  return (
    <main ref={pageRef} className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-50/60 via-white to-white" />
          <div
            className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
            style={{
              background: "radial-gradient(circle, #818cf8, transparent)",
            }}
          />
          <div
            className="absolute top-20 right-1/4 w-72 h-72 rounded-full opacity-15 blur-3xl"
            style={{
              background: "radial-gradient(circle, #34d399, transparent)",
            }}
          />
        </div>

        <div className="relative max-w-5xl mx-auto px-6 text-center integrations-hero-content">
          <Link
            href="/#integrations"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors mb-8 group"
          >
            <FaArrowLeft className="text-xs group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
            <FaPlug className="text-[10px]" /> Integrations
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
            Import Documents{" "}
            <span className="gradient-text-primary">From Anywhere</span>
          </h1>

          <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Connect Vollio with your learning platforms to import PDFs, lecture
            notes, and study materials into one powerful reading environment.
          </p>
        </div>
      </section>

      {/* Available Integrations */}
      <section className="relative py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
            <h2 className="text-2xl font-bold text-gray-900">Available Now</h2>
            <span className="text-sm font-medium text-gray-400">
              ({activeIntegrations.length} integrations)
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {activeIntegrations.map((integration) => (
              <div
                key={integration.name}
                className={`integration-card-active group relative bg-gradient-to-br ${integration.bgGradient} border border-gray-100 rounded-3xl p-8 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-500 hover:-translate-y-1`}
              >
                {/* Status Badge */}
                <div className="absolute top-6 right-6">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                    <FaCheck className="text-[8px]" />
                    Connected
                  </span>
                </div>

                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-2xl ${integration.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <integration.icon
                    className={`text-3xl ${integration.color}`}
                  />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {integration.name}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {integration.description}
                </p>

                {/* Features List */}
                <ul className="space-y-3 mb-8">
                  {integration.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                        <FaCheck className="text-[8px] text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700 font-medium">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Action */}
                <button className="inline-flex items-center gap-2 px-6 py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-xl hover:bg-gray-800 transition-colors group/btn">
                  Configure
                  <FaArrowRight className="text-[10px] group-hover/btn:translate-x-0.5 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="coming-soon-section relative py-20 bg-gray-50/80">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-10">
            <HiSparkles className="text-indigo-500 text-lg" />
            <h2 className="text-2xl font-bold text-gray-900">Coming Soon</h2>
            <span className="text-sm font-medium text-gray-400">
              ({comingSoonIntegrations.length} planned)
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {comingSoonIntegrations.map((integration) => (
              <div
                key={integration.name}
                className="integration-card-soon group relative bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg hover:shadow-gray-100/50 transition-all duration-300"
              >
                {/* Status Badge */}
                <div className="absolute top-5 right-5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-gray-100 text-gray-500 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    Soon
                  </span>
                </div>

                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl ${integration.iconBg} flex items-center justify-center mb-4 opacity-60 group-hover:opacity-100 transition-opacity duration-300`}
                >
                  <integration.icon
                    className={`text-xl ${integration.color}`}
                  />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {integration.name}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">
                  {integration.description}
                </p>

                {/* Features preview */}
                <div className="flex flex-wrap gap-1.5">
                  {integration.features.map((feature, j) => (
                    <span
                      key={j}
                      className="text-[10px] font-medium text-gray-400 bg-gray-50 px-2.5 py-1 rounded-full border border-gray-100"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-white overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-10 blur-3xl"
            style={{
              background: "radial-gradient(circle, #6366f1, transparent)",
            }}
          />
        </div>
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Need a specific integration?
          </h2>
          <p className="text-lg text-gray-500 mb-8">
            We're always adding new integrations. Let us know which tools you'd
            like to see connected to Vollio.
          </p>
          <button className="btn-primary px-8 py-3 text-base">
            Request an Integration
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
