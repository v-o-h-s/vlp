import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
  random,
} from "remotion";

const Particle: React.FC<{
  delay: number;
  startX: number;
  startY: number;
  size: number;
}> = ({ delay, startX, startY, size }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame + delay, [0, 50, 100], [0, 0.4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const y = interpolate(frame + delay, [0, 100], [startY, startY - 100]);

  return (
    <div
      style={{
        position: "absolute",
        left: `${startX}%`,
        top: `${y}%`,
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: "white",
        opacity,
      }}
    />
  );
};

export const TopLightScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Pulse effect for the light
  const pulse = interpolate(Math.sin(frame / 10), [-1, 1], [0.8, 1]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#030712",
      }}
    >
      {/* Background Glow */}
      <div
        style={{
          position: "absolute",
          top: "-20%",
          left: "50%",
          transform: `translateX(-50%) scale(${pulse})`,
          width: "120%",
          height: "100%",
          background:
            "radial-gradient(ellipse at top, rgba(59, 130, 246, 0.2) 0%, rgba(3, 7, 18, 0) 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Main Spotlight Beam */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "60%",
          height: "100%",
          background:
            "linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 0%, rgba(3, 7, 18, 0) 80%)",
          clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)",
          filter: "blur(40px)",
          opacity: 0.5,
        }}
      />

      {/* Top Flare */}
      <div
        style={{
          position: "absolute",
          top: -50,
          left: "50%",
          transform: "translateX(-50%)",
          width: "40%",
          height: 100,
          background:
            "radial-gradient(circle, rgba(255, 255, 255, 0.2) 0%, rgba(59, 130, 246, 0.1) 40%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />

      {/* Dust Particles in the Beam */}
      {[...Array(20)].map((_, i) => (
        <Particle
          key={i}
          delay={i * -15}
          startX={40 + random(`x-${i}`) * 20}
          startY={20 + random(`y-${i}`) * 60}
          size={2 + random(`s-${i}`) * 3}
        />
      ))}
    </AbsoluteFill>
  );
};
