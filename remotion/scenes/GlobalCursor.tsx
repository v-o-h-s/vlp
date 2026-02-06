import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { Cursor } from "../components/Cursor";

export const GlobalCursor: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Keyframes
  // 0-40: Browser interaction

  const x = interpolate(
    frame,
    [0, 10, 25, 35, 50, 60,80,90],
    [
      width / 4, // Start
      width / 5 + 100, // Tab 1 (left)
      width / 5 + 100, // Hold Tab 1
      width / 5 + 200, // Tab 2
      width / 5 + 200, // Tab 3 from 35 to 50
      width / 5 + 100, // Tab 4 from 50 to 60
      width / 5 + 100, // Tab 5 from 60 to 70
      width / 1.09+70, // from 70 to 80
      
    ],
    { easing: Easing.out(Easing.cubic), extrapolateRight: "clamp" },
  );

  const y = interpolate(
    frame,
    [0, 10, 25, 35, 50, 60],
    [
      height / 1.1, // Start
      height / 1.2 - 300, // Tabs height
      height / 1.2 - 300, // Hold
      height / 1.2 - 300, // Stay
      height / 1.2 - 300, // Stay
      height / 1.2 -80, // Stay
    ],
    { easing: Easing.out(Easing.cubic), extrapolateRight: "clamp" },
  );

  const isClicking =
    (frame >= 12 && frame <= 15) ||
    (frame >= 37 && frame <= 40) ||
    (frame >= 58 && frame <= 62);

  return <Cursor x={x} y={y} isClicking={isClicking} />;
};
