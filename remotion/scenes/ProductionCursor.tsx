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

  const targetX = width * 0.5; // Approx location of Connect LMS button
  const targetY = height * 0.32;

  const x = interpolate(
    frame,
    [55, 90, 150, 165, 290, 295],
    [startX, targetX, targetX, targetX, targetX, width * 0.28],
    {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const y = interpolate(
    frame,
    [55, 90, 150, 165, 250, 255, 265, 270, 290, 295],
    [
      startY,
      targetY,
      targetY,
      height * 0.2,
      height * 0.2,
      height * 0.35,
      height * 0.57,
      height * 0.57,
      height * 0.57,
      height *0.6,
    ],
    {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Variant default
  const variant = "default";

  // Click effect logic
  // We need to determine which "click event" is active to set the correct start frame for the spring animation
  let activeClickStartFrame = 90;

  // Logic must be descending to catch the latest event first
  if (frame >= 290) {
    activeClickStartFrame = 295;
  } else if (frame >= 250) {
    activeClickStartFrame = 255;
  } else if (frame >= 160) {
    activeClickStartFrame = 164;
  }

  const isClicking =
    (frame >= 90 && frame <= 100) ||
    frame === 164 ||
    (frame >= 255 && frame <= 260) ||
    (frame >= 295 && frame <= 300);

  return (
    <Cursor
      x={x}
      y={y}
      variant={variant}
      isClicking={isClicking}
      clickStartFrame={activeClickStartFrame}
      color="#171717" // Black ripple
    />
  );
};

