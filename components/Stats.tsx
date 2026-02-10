"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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

gsap.registerPlugin(ScrollTrigger);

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
  const iconsLength = icons.length;
  useEffect(() => {
    // Ensure the element exists
    if (!trackRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Horizontal Scroll Movement (Right to Left)
      gsap.fromTo(
        trackRef.current,
        { x: "0%" },
        {
          x: "-20%", // More subtle horizontal move
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        },
      );
      for (let i = 0; i <= iconsLength; i++) {
        const delay = i * 0.3;
        gsap.fromTo(
          `#snake-icon-${i}`,
          { y: 20 },
          {
            y: 0,
            duration:1,
            delay: delay,
            ease: "power2.out",
            scrollTrigger: { trigger: `#snake-icon-${i}`, start: "top 85%" },
            yoyo: true,
            repeat: -1,
          },
        );
      }

      // 2. Vertical Snake/Wave Animation
      // Using a timeline to ensure it runs immediately and loops
      const tl = gsap.timeline({ repeat: -1, yoyo: true });
    }, sectionRef);

    return () => ctx.revert();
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
              id={`snake-icon-${index}`}
            >
              <Icon
                size={42}
                className="text-gray-400 hover:text-primary transition-colors duration-300"
                style={{ strokeWidth: 2 }} // Ensure brand icons aren't too thick if they support it, mostly affects SVG stroke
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
