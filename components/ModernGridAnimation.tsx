"use client";

import React, { useEffect, useRef, useState } from "react";

export default function ModernGridAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [snappedPos, setSnappedPos] = useState({ x: 0, y: 0 });
  const [isMounted, setIsMounted] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      setHasMoved(true);
      const { clientX, clientY } = e;
      const { left, top, width, height } = container.getBoundingClientRect();

      const relativeX = clientX - left;
      const relativeY = clientY - top;

      const xPercent = (relativeX / width) * 100;
      const yPercent = (relativeY / height) * 100;

      container.style.setProperty("--mouse-x", `${xPercent}%`);
      container.style.setProperty("--mouse-y", `${yPercent}%`);

      setMousePos({ x: relativeX, y: relativeY });

      // Snap to 64px grid cells
      const gridSize = 64;
      setSnappedPos({
        x: Math.floor(relativeX / gridSize) * gridSize,
        y: Math.floor(relativeY / gridSize) * gridSize,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
      style={
        {
          "--mouse-x": "50%",
          "--mouse-y": "50%",
          "--grid-color": "rgba(26, 115, 232, 0.08)",
          "--primary-blue": "rgba(26, 115, 232, 1)",
        } as React.CSSProperties
      }
    >
      {/* Base Grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--grid-color) 1px, transparent 1px),
            linear-gradient(to bottom, var(--grid-color) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />

      {/* Grid Highlight Spotlight (Radial) */}
      <div
        className="absolute inset-0 opacity-40 transition-opacity duration-500"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--primary) 1.5px, transparent 1.5px),
            linear-gradient(to bottom, var(--primary) 1.5px, transparent 1.5px)
          `,
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(circle at var(--mouse-x) var(--mouse-y), black 0%, transparent 200px)",
          WebkitMaskImage:
            "radial-gradient(circle at var(--mouse-x) var(--mouse-y), black 0%, transparent 200px)",
        }}
      />

      {/* Snapped Square Highlight */}
      {hasMoved && (
        <div
          className="absolute w-16 h-16 bg-primary/10 border border-primary/30 transition-all duration-150 ease-out"
          style={{
            left: `${snappedPos.x}px`,
            top: `${snappedPos.y}px`,
            boxShadow: "0 0 20px rgba(26, 115, 232, 0.1)",
          }}
        >
          <div className="absolute inset-0 bg-primary/5 animate-pulse" />
        </div>
      )}

      {/* Floating Sparkles & Depth */}
      <div className="absolute inset-0">
        {isMounted &&
          [...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-primary/20 blur-[1px] animate-grid-glow"
              style={{
                height: i % 2 === 0 ? "1.5px" : "100%",
                width: i % 2 === 0 ? "100%" : "1.5px",
                top: i % 2 === 0 ? `${Math.random() * 100}%` : 0,
                left: i % 2 === 0 ? 0 : `${Math.random() * 100}%`,
                opacity: 0.1,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${15 + Math.random() * 20}s`,
              }}
            />
          ))}
      </div>

      {/* Soft Vignette/Glows */}
      <div className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-transparent via-transparent to-background/50" />

      <style jsx>{`
        @keyframes grid-glow {
          0%,
          100% {
            opacity: 0;
            transform: scale(0.8);
          }
          50% {
            opacity: 0.2;
            transform: scale(1);
          }
        }
        .animate-grid-glow {
          animation: grid-glow ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
