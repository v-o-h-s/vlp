"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap,ScrollTrigger } from "@/lib/gsap";
import {
  PiBookOpenLight,
  PiBrainLight,
  PiFileTextLight,
  PiGraduationCapLight,
  PiLaptopLight,
  PiLightbulbLight,
  PiPencilSimpleLight,
  PiMagnifyingGlassLight,
  PiDatabaseLight,
  PiCloudLight,
  PiRobotLight,
  PiCodeLight,
} from "react-icons/pi";
import { SiOpenai, SiNotion, SiGoogleclassroom } from "react-icons/si";

const icons = [
  PiBookOpenLight,
  SiOpenai,
  PiBrainLight,
  PiFileTextLight,
  SiNotion,
  PiGraduationCapLight,
  PiLaptopLight,
  SiGoogleclassroom,
  PiLightbulbLight,
  PiPencilSimpleLight,
  PiMagnifyingGlassLight,
  PiDatabaseLight,
  PiCloudLight,
  PiRobotLight,
  PiCodeLight,
];

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    // Ensure the element exists
    if (!trackRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Horizontal Scroll Movement (Right to Left) - Keep this as it's scroll-triggered
      gsap.fromTo(
        trackRef.current,
        { x: "0%" },
        {
          x: "-20%",
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        },
      );
    }, sectionRef);

    // Force a refresh after a small delay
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
      className="relative py-24 overflow-hidden bg-white/50 border-y border-gray-100"
    >
      {/* Container for the scrolling track */}
      <div className="relative w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex items-center gap-16 py-4 md:gap-24 min-w-max px-10 pl-[10vw]"
        >
          {icons.map((Icon, index) => (
            <div
              key={index}
              className="snake-icon relative flex flex-col items-center justify-center p-4"
              style={{
                animation: `float 2s ease-in-out infinite`,
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <Icon
                size={42}
                className="text-gray-400 hover:text-primary transition-colors duration-300"
                style={{ strokeWidth: 2 }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Side gradients */}
      <div className="absolute top-0 left-0 w-32 h-full bg-linear-to-r from-white to-transparent z-20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-32 h-full bg-linear-to-l from-white to-transparent z-20 pointer-events-none" />
    </section>
  );
}
