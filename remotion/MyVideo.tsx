import React from "react";
import { Series, AbsoluteFill } from "remotion";
import { StuckScene } from "./scenes/StuckScene";
import { BrowserScene } from "./scenes/BrowserScene";
import { GlobalCursor } from "./scenes/GlobalCursor";
import { TextOverlayScene } from "./scenes/TextOverlayScene";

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
      <Series.Sequence durationInFrames={285}>
        <TextOverlayScene />
      </Series.Sequence>
    </Series>
  );
};
