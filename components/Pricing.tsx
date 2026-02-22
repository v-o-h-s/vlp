"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { IoTicket, IoSparkles } from "react-icons/io5";
import { FaCheck } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";
import { toast } from "sonner";

const plans = [
  {
    name: "Free",
    icon: IoTicket,
    description: "Perfect for trying out Vollio",
    price: "$0",
    period: "forever",
    features: [
      "3 Documents included",
      "3 AI-Generated quizzes",
      "3 Smart flashcard sets",
      "3 AI chat messages",
    ],
    cta: "Get Started for Free",
    highlighted: false,
    color: "gray",
    accent: "text-gray-900",
    link: "https://app.vollio.xyz",
  },
  {
    name: "Pro",
    icon: IoSparkles,
    description: "For serious students who want top grades",
    price: "$7",
    period: "per month",
    features: [
      "Unlimited document library",
      "Unlimited AI explanations",
      "Latest AI model access",
      "Unlimited quizzes & flashcards",
      "Full LMS integrations",
      "Priority 24/7 support",
    ],
    cta: "Start Pro Trial",
    highlighted: true,
    color: "indigo",
    accent: "text-indigo-600",
    link: "",
  },
];

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "monthly",
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        ".section-header",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          force3D: true,
          scrollTrigger: {
            trigger: ".section-header",
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );

      // Cards animation
      gsap.fromTo(
        ".pricing-card",
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, sectionRef);

    // Force a refresh after mount
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
  }, []);

  const handleCtaClick = () => {
    toast.info("Coming Soon!", {
      description:
        "We are putting the final touches on our payment systems. Stay tuned!",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="relative py-32 overflow-hidden bg-gray-50/30"
    >
      {/* Background - Clean & Subtle */}
      <div className="absolute inset-0 top-1/2 bg-linear-to-b from-transparent to-white pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-96 bg-linear-to-t from-white via-white/80 to-transparent z-0" />

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8 z-10">
        {/* Section Header */}
        <div ref={headerRef} className="section-header mb-16">
          <span className="section-label">
            <HiSparkles size={16} />
            Flexible Pricing
          </span>
          <h2 className="section-title">
            Choose your <span className="gradient-text-primary">plan</span>
          </h2>
          <p className="section-subtitle">
            Start free and upgrade as you need. All plans include core features
            with no hidden fees.
          </p>

          {/* Billing Toggle - Premium Segment Control */}
          <div className="flex items-center justify-center mt-10">
            <div className="relative p-1 bg-gray-100 rounded-full inline-flex items-center shadow-inner">
              {/* Sliding Pill */}
              <div
                className={`absolute inset-y-1 w-[100px] bg-white rounded-full shadow-sm transition-all duration-300 ease-spring ${
                  billingCycle === "monthly" ? "left-1" : "left-[108px]"
                }`}
              />

              <button
                onClick={() => setBillingCycle("monthly")}
                className={`cursor-pointer relative z-10 w-[100px] py-2 text-sm font-semibold rounded-full transition-colors ${
                  billingCycle === "monthly"
                    ? "text-gray-900"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle("yearly")}
                className={`cursor-pointer relative z-10 w-[100px] py-2 text-sm font-semibold rounded-full transition-colors ${
                  billingCycle === "yearly"
                    ? "text-gray-900"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Yearly
              </button>
            </div>

            <div className="ml-4 px-3 py-1 bg-green-100/80 text-green-700 text-xs font-bold rounded-full border border-green-200">
              Save 20%
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div ref={cardsRef} className="grid md:grid-cols-2 gap-8 items-start">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            const displayPrice =
              billingCycle === "yearly" && plan.price !== "$0"
                ? `$5`
                : plan.price;

            const isPro = plan.highlighted;

            return (
              <div
                key={index}
                className={`pricing-card relative flex flex-col p-8 rounded-3xl transition-all duration-300 ${
                  isPro
                    ? "bg-white border-2 border-indigo-600 shadow-2xl scale-[1.02] z-10"
                    : "bg-white border border-gray-100 shadow-xl shadow-gray-100/50 hover:border-gray-200"
                }`}
              >
                {/* Glow Effect for Pro */}
                {isPro && (
                  <div className="absolute inset-0 bg-indigo-600/5 blur-3xl -z-10 rounded-3xl" />
                )}

                {/* Popular Badge */}
                {isPro && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 text-xs font-bold uppercase tracking-wider bg-indigo-600 text-white rounded-full shadow-lg shadow-indigo-200">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className={`text-xl font-bold ${plan.accent} mb-1`}>
                      {plan.name}
                    </h3>
                    <p className="text-sm text-gray-500 font-medium">
                      {plan.description}
                    </p>
                  </div>
                  <div
                    className={`p-3 rounded-2xl ${isPro ? "bg-indigo-50 text-indigo-600" : "bg-gray-50 text-gray-400"}`}
                  >
                    <Icon size={24} />
                  </div>
                </div>

                {/* Price */}
                <div className="mb-8 p-4 bg-gray-50/50 rounded-2xl border border-gray-100/50 text-center">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-extrabold text-gray-900 tracking-tight">
                      {displayPrice}
                    </span>
                    <span className="text-gray-500 font-medium text-sm">
                      /{plan.period}
                    </span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8 flex-1">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div
                        className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                          isPro
                            ? "bg-indigo-100 text-indigo-600"
                            : "bg-gray-100 text-gray-400"
                        }`}
                      >
                        <FaCheck size={10} />
                      </div>
                      <span className="text-sm text-gray-600 font-medium leading-tight pt-0.5">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={
                    isPro
                      ? handleCtaClick
                      : () => window.open("https://app.vollio.xyz", "_blank")
                  }
                  className={`cursor-pointer w-full py-4 rounded-xl font-bold text-sm transition-all duration-300 shadow-sm hover:shadow-md ${
                    isPro
                      ? "bg-indigo-600 text-white hover:bg-indigo-700 ring-4 ring-indigo-50"
                      : "bg-white text-gray-900 border border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
