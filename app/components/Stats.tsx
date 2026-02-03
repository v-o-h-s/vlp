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

      // 2. Vertical Snake/Wave Animation
      // Using a timeline to ensure it runs immediately and loops
      const tl = gsap.timeline({ repeat: -1, yoyo: true });

      gsap.to(".snake-icon", {
        y: 20,
        duration: 2,
        ease: "sine.inOut",
        stagger: {
          each: 0.15,
          yoyo: true,
          repeat: -1,
          from: "start",
        },
      });

      // Initial fade in
      gsap.from(".snake-icon", {
        opacity: 0,
        y: 50,
        duration: 1,
        stagger: 0.05,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      });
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
          className="flex items-center gap-16 md:gap-24 min-w-max px-10 pl-[10vw]"
        >
          {icons.map((Icon, index) => (
            <div
              key={index}
              className="snake-icon relative flex flex-col items-center justify-center p-4"
            >
              <Icon
                size={42}
                className="text-gray-400 hover:text-primary transition-colors duration-300"
                style={{ strokeWidth: 2 }} // Ensure brand icons aren't too thick if they support it, mostly affects SVG stroke
              />
            </div>
          ))}
          {/* Duplicate set for length */}
          {icons.map((Icon, index) => (
            <div
              key={`dup-${index}`}
              className="snake-icon relative flex flex-col items-center justify-center p-4 md:hidden"
            >
              <Icon
                size={42}
                className="text-gray-400 hover:text-primary transition-colors duration-300"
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
