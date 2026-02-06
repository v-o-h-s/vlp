import React from "react";
import { Series, AbsoluteFill } from "remotion";
import { StuckScene } from "./scenes/StuckScene";
import { BrowserScene } from "./scenes/BrowserScene";
import { GlobalCursor } from "./scenes/GlobalCursor";
import { TextOverlayScene } from "./scenes/TextOverlayScene";
import { VollioIntroduction } from "./scenes/VollioIntroduction";

export const MyVideo: React.FC = () => {
  return (
    <Series>
      <Series.Sequence durationInFrames={45}>
        <StuckScene />
      </Series.Sequence>
      <Series.Sequence durationInFrames={170}>
        <AbsoluteFill>
          <BrowserScene />
          <GlobalCursor />
        </AbsoluteFill>
      </Series.Sequence>
      <Series.Sequence durationInFrames={140}>
        <TextOverlayScene />
      </Series.Sequence>
      <Series.Sequence durationInFrames={150}>
        <VollioIntroduction />
      </Series.Sequence>
    </Series>
  );
};
