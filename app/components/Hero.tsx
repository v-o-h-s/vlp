"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { FaPlay, FaArrowRight } from "react-icons/fa";
import ProductPreview from "./ProductPreview";
import AiBadgeAnimation from "./AiBadgeAnimation";

import RippleGrid from "@/components/RippleGrid";
import Hyperspeed from "@/components/Hyperspeed";
import Orb from "@/components/Orb";
import Squares from "@/components/Squares";
import Threads from "@/components/Threads";
import { GridScan } from "@/components/GridScan";
export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Main Entrance Timeline

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        headlineRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
      )
        .fromTo(
          badgeRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
        )
        .fromTo(
          ".hero-title",
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.2",
        )
        .fromTo(
          ".hero-subtitle",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.4",
        )
        .fromTo(
          ".hero-highlight",
          { y: 20, opacity: 0, scale: 0.8 },
          { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)" },
          "-=0.2",
        )
        .fromTo(
          subtextRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.2",
        )
        .fromTo(
          ctaRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.4",
        )
        .fromTo(
          previewRef.current,
          { y: 80, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 1, ease: "power2.out" },
          "-=0.4",
        );

      // Rotating Text Timeline (Infinite Loop)
      const rotateTl = gsap.timeline({ repeat: -1 });

      // Initial delay to let entrance finish
      rotateTl.delay(2.5);

      const steps = [20, 40, 60, 80];

      steps.forEach((stepPercent) => {
        rotateTl.to(".rotating-text-track", {
          y: `-${stepPercent}%`,
          duration: 0.6,
          ease: "power2.inOut",
          delay: 2, // Wait time before moving to next
        });
      });

      // Reset to 0 instantly after the last move (which shows the clone)
      rotateTl.set(".rotating-text-track", { y: "0%" });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-background"
    >
      <div className="absolute inset-0 z-0">
        <Hyperspeed
          effectOptions={{
            distortion: "turbulentDistortion",
            length: 1000,
            roadWidth: 10,
            islandWidth: 2,
            lanesPerRoad: 3,
            fov: 90,
            fovSpeedUp: 100,
            speedUp: 2,
            carLightsFade: 0.4,
            totalSideLightSticks: 50,
            lightPairsPerRoadWay: 50,
            shoulderLinesWidthPercentage: 0.05,
            brokenLinesWidthPercentage: 0.1,
            brokenLinesLengthPercentage: 0.5,
            lightStickWidth: [0.12, 0.5],
            lightStickHeight: [1.3, 1.7],
            movingAwaySpeed: [60, 80],
            movingCloserSpeed: [-120, -160],
            carLightsLength: [20, 60],
            carLightsRadius: [0.05, 0.14],
            carWidthPercentage: [0.3, 0.5],
            carShiftX: [-0.2, 0.2],
            carFloorSeparation: [0.05, 1],
            colors: {
              roadColor: 0xffffff,
              islandColor: 0xe5e4e2,
              background: 0xe5e4e2,
              shoulderLines: 0x2563eb,
              brokenLines: 0x60a5fa,
              leftCars: [0xff0000, 0xdc143c, 0xff4500],
              rightCars: [0x2563eb, 0x3b82f6, 0x60a5fa],
              sticks: 0x2563eb,
            },
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Hero Content */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          {/* Badge */}
          <div
            ref={badgeRef}
            className="group relative inline-flex items-center justify-center mb-8 opacity-0"
          >
            <div className="absolute inset-0 bg-blue-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
            <span className="relative flex items-center gap-3 pr-5 pl-1.5 py-1.5 bg-white/90 backdrop-blur-md border border-blue-100/60 rounded-full shadow-sm shadow-blue-500/5 hover:shadow-blue-500/20 hover:border-blue-200 transition-all duration-300 group-hover:-translate-y-0.5">
              <div className="flex items-center justify-center w-8 h-8 bg-blue-50 border border-blue-100 rounded-full shadow-inner">
                <AiBadgeAnimation />
              </div>
              <span className="font-outfit font-semibold text-sm tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 ">
                powered by AI
              </span>
            </span>
          </div>
          {/* Headline */}
          <h1
            ref={headlineRef}
            className="flex flex-col items-center text-5xl md:text-6xl lg:text-8xl font-black tracking-tighter mb-8 leading-[1.1] text-gray-900 opacity-0"
          >
            <span className="hero-title block font-outfit text-transparent bg-clip-text bg-linear-to-b from-gray-900 to-gray-700 drop-shadow-sm">
              Vollio
            </span>
            <span className="hero-subtitle block font-outfit text-4xl md:text-5xl lg:text-6xl text-gray-400 my-2">
              A Document Viewer
            </span>
            <div className="hero-highlight mt-4 transform hover:scale-105 transition-transform duration-300">
              <span className="relative inline-block overflow-hidden h-[1.2em] w-fit px-8 align-bottom">
                <span className="absolute inset-0 -skew-x-6 rounded-xl border-2 border-blue-100/50 shadow-xl shadow-blue-500/10 bg-blue-50"></span>
                <div className="rotating-text-track relative z-10 flex flex-col items-center">
                  <span className="block px-2 py-2 font-outfit text-blue-600 drop-shadow-lg h-[1.2em] leading-none whitespace-nowrap">
                    ON STEROIDS.
                  </span>
                  <span className="block px-2 py-2 font-outfit text-blue-600 drop-shadow-lg h-[1.2em] leading-none whitespace-nowrap">
                    FROM HEAVEN.
                  </span>
                  <span className="block px-2 py-2 font-outfit text-blue-600 drop-shadow-lg h-[1.2em] leading-none whitespace-nowrap">
                    WITH MAGIC.
                  </span>
                  <span className="block px-2 py-2 font-outfit text-blue-600 drop-shadow-lg h-[1.2em] leading-none whitespace-nowrap">
                    FOR GENIUSES.
                  </span>
                  {/* Clone of the first item for seamless looping */}
                  <span className="block px-2 py-2 font-outfit text-blue-600 drop-shadow-lg h-[1.2em] leading-none whitespace-nowrap">
                    ON STEROIDS.
                  </span>
                </div>
              </span>
            </div>
          </h1>

          {/* Subtext */}
          <p
            ref={subtextRef}
            className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed opacity-0"
          >
            The AI-powered document reader that helps you study smarter with
            intelligent notes, instant explanations, auto-generated quizzes, and
            flashcards.
          </p>

          {/* CTA Buttons */}
          <div
            ref={ctaRef}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0"
          >
            <button className="group relative flex items-center gap-2 px-6 py-2.5 bg-black text-white rounded-full font-medium text-sm border border-transparent overflow-hidden hover:border-black hover:shadow-lg hover:shadow-black/10 cursor-pointer transition-all duration-300">
              {/* Sliding Background from Right */}
              <div className="absolute right-0 top-0 h-full w-0 bg-white transition-all duration-300 ease-out group-hover:w-full"></div>

              <span className="relative z-10 font-outfit group-hover:text-black transition-colors duration-300">
                Try it Free
              </span>
              <FaArrowRight
                size={14}
                className="relative z-10 group-hover:text-black transition-all duration-200 ease-out group-hover:translate-x-1"
              />
            </button>
            <button className="group relative flex items-center gap-2 px-6 py-2.5 bg-white text-blue-600 rounded-full font-medium text-sm border border-gray-200 overflow-hidden transition-all duration-300 hover:border-blue-600 hover:shadow-lg hover:shadow-blue-500/20 cursor-pointer">
              {/* Expanding Background Circle - Centered on the icon approx 30px from left */}
              <div className="absolute left-[30px] top-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 bg-blue-600 rounded-full group-hover:w-[300px] group-hover:h-[300px] transition-all duration-500 ease-out"></div>

              <FaPlay
                size={12}
                className="relative z-10 text-blue-600 group-hover:text-white transition-colors duration-300"
              />
              <span className="relative z-10 text-blue-600 group-hover:text-white transition-colors duration-300">
                Watch Demo
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
