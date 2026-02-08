import React from "react";
import { Series } from "remotion";
import { StuckScene } from "./scenes/StuckScene";
import { BrowserScene } from "./scenes/BrowserScene";

export const MyVideo: React.FC = () => {
  return (
    <Series>
      <Series.Sequence durationInFrames={45}>
        <StuckScene />
      </Series.Sequence>
      <Series.Sequence durationInFrames={120}>
        <BrowserScene />
      </Series.Sequence>
    </Series>
  );
};
