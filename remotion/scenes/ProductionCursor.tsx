import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { Cursor } from "../components/Cursor";

export const ProductionCursor: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Animation Timeline
  // 0-60: Hidden / Start position at bottom
  // 60-90: Move to Connect LMS button (roughly width * 0.7, height * 0.3)
  // 90-100: Hover/Click interaction with browser "tending forward"

  const startX = width * 0.5;
  const startY = height + 100; // Offscreen bottom

  const targetX = width * 0.50; // Approx location of Connect LMS button
  const targetY = height * 0.30;

  const x = interpolate(frame, [55, 90], [startX, targetX], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const y = interpolate(frame, [55, 90], [startY, targetY], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Variant default
  const variant = "default";

  // Click effect when arriving
  const isClicking = frame >= 90 && frame <= 100;

  return (
    <Cursor
      x={x}
      y={y}
      variant={variant}
      isClicking={isClicking}
      clickStartFrame={90}
      color="#171717" // Black ripple
    />
  );
};
