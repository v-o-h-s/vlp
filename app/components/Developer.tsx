"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FaGithub,
  FaTwitter,
  FaLinkedin,
  FaEnvelope,
  FaCode,
} from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

export default function Developer() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        },
      );

      gsap.fromTo(
        imageRef.current,
        { scale: 0.9, opacity: 0, x: 20 },
        {
          scale: 1,
          opacity: 1,
          x: 0,
          duration: 0.8,
          delay: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="developer"
      className="relative py-24 bg-white border-t border-gray-100 overflow-hidden"
    >
      {/* Subtle Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-linear-to-l from-gray-50 to-transparent skew-x-12 opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-50/50 rounded-full blur-3xl mix-blend-multiply pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 lg:gap-20">
          {/* Developer Content */}
          <div
            ref={contentRef}
            className="w-full md:w-3/5 text-center md:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <FaCode size={12} /> Meet the Maker
            </div>

            <h2 className="text-4xl font-bold text-gray-900 mb-2 tracking-tight">
              Crafted with precision by{" "}
              <span className="relative inline-block">
                <span className="relative z-10 gradient-text-primary">
                  Gyro
                </span>
                <span className="absolute bottom-1 left-0 w-full h-3 bg-indigo-100 -z-10 -rotate-1 rounded-sm"></span>
              </span>
            </h2>
            <p className="text-lg text-indigo-600 font-medium mb-8">
              Full Stack Engineer & UI Architect
            </p>

            <blockquote className="relative mb-10 pl-6 border-l-4 border-indigo-200 text-gray-600 italic leading-relaxed text-lg">
              "I built Vollio with a single mission: to empower students with
              tools that not only work flawlessly but feel magical to use.
              Quality software should inspire."
            </blockquote>

            <div className="flex items-center justify-center md:justify-start gap-5">
              <SocialLink
                href="https://github.com"
                icon={<FaGithub size={22} />}
                label="GitHub"
                color="hover:bg-gray-900 hover:border-gray-900"
              />
              <SocialLink
                href="https://twitter.com"
                icon={<FaTwitter size={22} />}
                label="Twitter"
                color="hover:bg-sky-500 hover:border-sky-500"
              />
              <SocialLink
                href="https://linkedin.com"
                icon={<FaLinkedin size={22} />}
                label="LinkedIn"
                color="hover:bg-blue-700 hover:border-blue-700"
              />
              <SocialLink
                href="mailto:contact@vollio.app"
                icon={<FaEnvelope size={20} />}
                label="Email"
                color="hover:bg-red-500 hover:border-red-500"
              />
            </div>
          </div>

          {/* Developer Image */}
          <div
            ref={imageRef}
            className="w-full md:w-2/5 flex justify-center md:justify-end cursor-grab active:cursor-grabbing"
          >
            <div className="relative group perspective-1000">
              {/* Decorative Frame */}
              <div className="absolute inset-4 border-2 border-dashed border-gray-300 rounded-3xl -rotate-6 transition-transform duration-500 group-hover:rotate-0" />
              <div className="absolute inset-0 bg-indigo-600 rounded-3xl rotate-3 opacity-10 transition-transform duration-500 group-hover:rotate-6" />

              {/* Main Card */}
              <div className="relative w-72 h-80 bg-white rounded-3xl shadow-2xl overflow-hidden transform transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-indigo-200/50">
                {/* Gradient Pattern instead of Photo (since we don't have one) */}
                <div className="absolute inset-0 bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500 opacity-90" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />

                {/* Initials / Avatar Placeholder */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                  <div className="w-24 h-24 rounded-full border-4 border-white/30 bg-white/10 backdrop-blur-md flex items-center justify-center mb-4 shadow-inner">
                    <span className="text-4xl font-bold">G</span>
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] opacity-80">
                    London, UK
                  </span>
                  <div className="mt-8 flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-xs font-medium">
                      Available for work
                    </span>
                  </div>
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
      className={`w-12 h-12 flex items-center justify-center rounded-full bg-white text-gray-500 border border-gray-200 hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg hover:-translate-y-1 ${color}`}
      aria-label={label}
    >
      {icon}
    </a>
  );
}
