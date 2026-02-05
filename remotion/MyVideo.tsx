import React from "react";
import { Series, AbsoluteFill } from "remotion";
import { StuckScene } from "./scenes/StuckScene";
import { BrowserScene } from "./scenes/BrowserScene";
import { GlobalCursor } from "./scenes/GlobalCursor";
import { StatusText } from "./scenes/StatusText";

export const MyVideo: React.FC = () => {
  return (
    <Series>
      <Series.Sequence durationInFrames={45}>
        <StuckScene />
      </Series.Sequence>
      <Series.Sequence durationInFrames={90}>
        <AbsoluteFill>
          <BrowserScene />
          <GlobalCursor />
          <StatusText />
        </AbsoluteFill>
      </Series.Sequence>
    </Series>
  );
};
