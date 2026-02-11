"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import Image from "next/image";
import {
  FaGithub,
  FaTwitter,
  FaLinkedin,
  FaEnvelope,
  FaCode,
  FaExternalLinkAlt,
} from "react-icons/fa";

export default function Developer() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Content animation
      gsap.fromTo(
        contentRef.current,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power4.out",
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        },
      );

      // Image animation
      gsap.fromTo(
        imageRef.current,
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: "expo.out",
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
      id="developer"
      className="relative py-24 bg-gray-50/50 overflow-hidden developer"
    >
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-100/20 rounded-full blur-[100px] -mr-64 -mt-32 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-100/20 rounded-full blur-[100px] -ml-48 -mb-32 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8">
        {/* The Card */}
        <div className="relative bg-white rounded-[3rem] p-10 md:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden group">
          {/* Subtle Inner Glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

          <div className="relative flex flex-col md:flex-row items-center gap-12 lg:gap-16">
            {/* Left Column: Smaller Avatar */}
            <div ref={imageRef} className="shrink-0">
              <div className="relative">
                {/* Decorative Spinning Ring */}
                <div className="absolute -inset-4 border border-dashed border-indigo-200 rounded-full animate-[spin_30s_linear_infinite] opacity-60" />

                {/* Avatar Frame */}
                <div className="relative w-32 h-32 md:w-36 md:h-36 bg-white rounded-full p-1.5 shadow-xl border border-gray-100 overflow-hidden">
                  <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white shadow-inner bg-gray-50">
                    <Image
                      src="/assets/chud.jpg"
                      alt="Developer"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 128px, 144px"
                      priority
                    />
                  </div>
                  {/* Status Dot */}
                  <div className="absolute bottom-2 right-2 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-white">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Content */}
            <div ref={contentRef} className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 border border-indigo-100/50">
                <FaCode className="animate-pulse" /> Meet the Developer
              </div>

              <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight tracking-tight">
                Crafted with <br className="hidden md:block" />
                <span className="gradient-text-primary">Passion.</span>
              </h2>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed font-medium max-w-2xl">
                I built this platform because, as a student, I found it
                unproductive and frustrating to switch between AI, notes, and
                documents just to understand something or capture thoughts. My
                study workflow was disorganized, which is why I created Vollio—a
                platform to solve this problem once and for all.
              </p>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                <button
                  className="cursor-pointer group relative flex items-center gap-3 px-8 py-3.5 bg-gray-900 text-white rounded-2xl font-bold transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/20 hover:-translate-y-1"
                  onClick={() =>
                    (window.location.href = "mailto:dilmiabderrahmane9@gmail.com")
                  }
                >
                  <FaEnvelope size={18} />
                  Contact
                  <FaExternalLinkAlt
                    size={10}
                    className="opacity-50 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </button>

                <div className="flex items-center gap-1">
                  <SocialLink
                    href="https://github.com/gyro-mc"
                    icon={<FaGithub size={18} />}
                    label="GitHub"
                    color="hover:bg-gray-900"
                  />
                  <SocialLink
                    href="https://twitter.com"
                    icon={<FaTwitter size={18} />}
                    label="Twitter"
                    color="hover:bg-sky-500"
                  />
                  <SocialLink
                    href="https://www.linkedin.com/in/dilmi-abderrahmane-861366390/"
                    icon={<FaLinkedin size={18} />}
                    label="LinkedIn"
                    color="hover:bg-blue-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialLink({
  href,
  icon,
  label,
  color,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  color: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`w-10 h-10 flex items-center justify-center rounded-xl bg-white text-gray-400 border border-gray-100 hover:text-white transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${color}`}
      aria-label={label}
    >
      {icon}
    </a>
  );
}
