import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { Cursor } from "../components/Cursor";

export const TopLightCursor: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const x = interpolate(
    frame,
    [0, 40],
    [
      width / 2, // Start
      width / 2 + 250, // Move to start of "highlighting"
    ],
    { easing: Easing.bezier(0.25, 1, 0.5, 1), extrapolateRight: "clamp" },
  );

  const y = interpolate(
    frame,
    [0, 40],
    [
      height + 200, // Off-screen
      height / 4+100, // Align with text vertical center
    ],
    { easing: Easing.bezier(0.25, 1, 0.5, 1), extrapolateRight: "clamp" },
  );

  const isClicking = frame >= 40 && frame <= 50; // Clicking at frame 40

  const opacity = interpolate(frame, [0, 10], [0, 1]);

  return (
    <AbsoluteFill>
      <Cursor
        x={x}
        y={y}
        isClicking={isClicking}
        clickStartFrame={40}
        variant="tailless"
        fill="white"
      />
    </AbsoluteFill>
  );
};
