"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaStar, FaQuoteRight, FaUserGraduate } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Medical Student, Stanford",
    avatar: "SC",
    rating: 5,
    text: "Vollio completely changed how I study for exams. The AI explanations save me hours of Googling concepts, and the auto-generated flashcards are incredibly accurate.",
    gradient: "from-primary to-pink-600",
  },
  {
    name: "Marcus Johnson",
    role: "Law Student, NYU",
    avatar: "MJ",
    rating: 5,
    text: "I process hundreds of pages of case law every week. The smart highlighting and note system keeps everything organized. It's like having a research assistant.",
    gradient: "from-secondary to-purple-600",
  },
  {
    name: "Emily Rodriguez",
    role: "Engineering Student, MIT",
    avatar: "ER",
    rating: 5,
    text: "The quiz generation feature is genius. I upload my lecture notes and have a comprehensive study quiz ready in seconds. My grades have improved significantly.",
    gradient: "from-cyan-400 to-blue-500",
  },
  {
    name: "David Kim",
    role: "PhD Candidate, Berkeley",
    avatar: "DK",
    rating: 5,
    text: "Managing research papers used to be a nightmare. Vollio's tagging and folder system, combined with the AI chat, makes literature review so much faster.",
    gradient: "from-purple-500 to-indigo-600",
  },
  {
    name: "Aisha Patel",
    role: "Business Student, Wharton",
    avatar: "AP",
    rating: 5,
    text: "I was skeptical about another study app, but Vollio delivers. The interface is beautiful, and features like instant explanations feel like magic.",
    gradient: "from-primary to-cyan-400",
  },
  {
    name: "James Wilson",
    role: "Pre-Med Student, Duke",
    avatar: "JW",
    rating: 5,
    text: "Studying for the MCAT with Vollio has been a game-changer. The spaced repetition flashcards and contextual AI help me retain information better than ever.",
    gradient: "from-secondary to-pink-500",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const track1Ref = useRef<HTMLDivElement>(null);
  const track2Ref = useRef<HTMLDivElement>(null);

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

      // Row 1 (Leftward)
      gsap.set(track1Ref.current, { xPercent: 0 });
      gsap.to(track1Ref.current, {
        xPercent: -50,
        ease: "none",
        duration: 30,
        repeat: -1,
      });

      // Row 2 (Rightward)
      gsap.set(track2Ref.current, { xPercent: -50 });
      gsap.to(track2Ref.current, {
        xPercent: 0,
        ease: "none",
        duration: 35, // Slightly different speed for organic feel
        repeat: -1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="testimonials relative py-32 overflow-hidden bg-white/50"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-transparent" />
      <div className="absolute inset-0 grid-pattern opacity-100 mix-blend-soft-light" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 mb-16">
        {/* Section Header */}
        <div ref={headerRef} className="section-header text-center">
          <span className="section-label justify-center">
            <FaUserGraduate size={14} className="mr-2" />
            Student Reviews
          </span>
          <h2 className="section-title">
            Loved by <span className="gradient-text-primary">10,000+</span>{" "}
            students
          </h2>
          <p className="section-subtitle mx-auto">
            See what students from top universities are saying about their
            Vollio experience.
          </p>
        </div>
      </div>

      {/* Marquee Tracks Container with Fade Mask */}
      <div
        className="relative w-full overflow-hidden py-10 space-y-8"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 25%, black 75%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 25%, black 75%, transparent)",
        }}
      >
        {/* Row 1: Leftward */}
        <div
          ref={track1Ref}
          className="flex gap-8 w-max testimonial-track pl-8"
          onMouseEnter={() =>
            gsap.to(track1Ref.current, {
              timeScale: 0.5,
              duration: 0.5,
              overwrite: true,
            })
          }
          onMouseLeave={() =>
            gsap.to(track1Ref.current, {
              timeScale: 1,
              duration: 0.5,
              overwrite: true,
            })
          }
        >
          {/* First set of items */}
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={`a1-${index}`} testimonial={testimonial} />
          ))}
          {/* Second set for seamless loop */}
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={`b1-${index}`} testimonial={testimonial} />
          ))}
        </div>

        {/* Row 2: Rightward */}
        <div
          ref={track2Ref}
          className="flex gap-8 w-max testimonial-track pl-8"
          // Start from somewhat offset position visually if needed, but animation handles xPercent
          onMouseEnter={() =>
            gsap.to(track2Ref.current, {
              timeScale: 0.5,
              duration: 0.5,
              overwrite: true,
            })
          }
          onMouseLeave={() =>
            gsap.to(track2Ref.current, {
              timeScale: 1,
              duration: 0.5,
              overwrite: true,
            })
          }
        >
          {/* First set of items */}
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={`a2-${index}`} testimonial={testimonial} />
          ))}
          {/* Second set for seamless loop */}
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={`b2-${index}`} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial }: { testimonial: any }) {
  return (
    <div className="relative w-[400px] shrink-0 bg-white border border-gray-100 shadow-xl shadow-gray-100/50 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300">
      {/* Quote Icon */}
      <FaQuoteRight
        size={24}
        className="absolute top-6 right-6 text-gray-100"
      />

      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <FaStar key={i} size={14} className="text-yellow-400" />
        ))}
      </div>

      {/* Text */}
      <p className="text-gray-600 leading-relaxed mb-6 text-sm font-medium line-clamp-4">
        &ldquo;{testimonial.text}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-xl bg-linear-to-br ${testimonial.gradient} flex items-center justify-center shadow-md`}
        >
          <span className="text-sm font-bold text-white">
            {testimonial.avatar}
          </span>
        </div>
        <div>
          <div className="font-bold text-gray-900 text-sm">
            {testimonial.name}
          </div>
          <div className="text-xs text-gray-400">{testimonial.role}</div>
        </div>
      </div>
    </div>
  );
}
