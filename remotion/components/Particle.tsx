import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

export const Particle: React.FC<{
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
