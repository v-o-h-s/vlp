import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
  spring,
  Img,
  staticFile,
} from "remotion";
import { HiDocumentText, HiLightningBolt, HiPlus } from "react-icons/hi";
import { SiNotion } from "react-icons/si";
import { Cursor } from "../components/Cursor";

export const VollioIntroduction: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = 30;

  const backgroundWipe = interpolate(frame, [0, 15], [100, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.exp),
  });

  const words = [
    "transform",
    "the",
    "way",
    "you",
    "interact",
    "with",
    "your",
    "icon",
  ];

  const START_FRAME = 20;
  const WORD_DURATION = 15;

  // Formula Timing
  const FORMULA_START = 145;
  const step = 20;

  // Formula Items: [Icon/Text, Type]
  const formulaItems = [
    {
      component: <HiDocumentText />,
      label: "Doc",
      start: FORMULA_START,
      color: "#3b82f6",
    },
    {
      component: <HiPlus />,
      label: "+",
      start: FORMULA_START + step,
      color: "#4b5563",
    },
    {
      component: <HiLightningBolt />,
      label: "AI",
      start: FORMULA_START + step * 2,
      color: "#fbbf24", // Lightning Yellow
    },
    {
      component: <HiPlus />,
      label: "+",
      start: FORMULA_START + step * 3,
      color: "#4b5563",
    },
    {
      component: <SiNotion />,
      label: "Notion",
      start: FORMULA_START + step * 4,
      color: "#fff",
    },
    {
      component: <span style={{ fontSize: 80 }}>=</span>,
      label: "=",
      start: FORMULA_START + step * 5,
      color: "#4b5563",
    },
    {
      component: <Img src={staticFile("logo.png")} style={{ height: 180 }} />,
      label: "Logo",
      start: FORMULA_START + step * 6,
      color: "#fff",
    },
  ];

  // Background Waves Logic
  const waveCount = 8;
  const drift = interpolate(frame, [0, 300], [0, -200], {
    easing: Easing.out(Easing.quad),
    extrapolateRight: "clamp",
  });

  // Cursor Animation Timing
  const CURSOR_START = FORMULA_START + step * 6 + 10;
  const CLICK_FRAME = CURSOR_START + 25;

  const cursorY = interpolate(frame, [CURSOR_START, CLICK_FRAME], [1200, 540], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  const cursorX = interpolate(frame, [CURSOR_START, CLICK_FRAME], [960, 1550], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  // Dynamic Scale: Zooms out (pulls back) as each new part of the formula appears
  const formulaScale = interpolate(
    frame,
    [
      FORMULA_START,
      FORMULA_START + step * 2,
      FORMULA_START + step * 4,
      FORMULA_START + step * 6,
    ],
    [1.4, 1.3, 1.2, 1.1], // Reduced zoom-out intensity
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    },
  );

  const isClicking = frame >= CLICK_FRAME && frame <= CLICK_FRAME + 5;

  const clickScale = spring({
    frame: frame - CLICK_FRAME,
    fps,
    config: { stiffness: 300, damping: 20 },
  });

  const logoClickEffect = interpolate(clickScale, [0, 1], [1, 1.2]);

  return (
    <AbsoluteFill style={{ backgroundColor: "white" }}>
      {/* Dark Background Wipe */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#030712",
          clipPath: `inset(0 0 0 ${backgroundWipe - 2}%)`,
          zIndex: 0,
        }}
      />

      {/* Word-by-word sequence (Fades out before formula starts) */}
      <AbsoluteFill
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1,
          opacity: interpolate(
            frame,
            [FORMULA_START - 10, FORMULA_START],
            [1, 0],
            { extrapolateRight: "clamp" },
          ),
        }}
      >
        {words.map((word, i) => {
          const wordStart = START_FRAME + i * WORD_DURATION;
          const relativeFrame = frame - wordStart;
          if (relativeFrame < 0 || relativeFrame >= WORD_DURATION) return null;

          const enterProgress = spring({
            frame: relativeFrame,
            fps,
            config: { stiffness: 100, damping: 15 },
          });
          const exitTime = WORD_DURATION - 5;
          const exitProgress = interpolate(
            relativeFrame,
            [exitTime, WORD_DURATION],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );

          const scale =
            interpolate(enterProgress, [0, 1], [0.8, 1]) + exitProgress * 0.2;
          const opacity =
            interpolate(enterProgress, [0, 1], [0, 1]) * (1 - exitProgress);

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
                height: "100%",
                opacity,
                transform: `scale(${scale})`,
              }}
            >
              {word === "icon" ? (
                <div style={{ color: "#3b82f6", fontSize: 260 }}>
                  <HiDocumentText />
                </div>
              ) : (
                <h2
                  style={{
                    color: "white",
                    fontSize: 220,
                    fontWeight: 900,
                    fontFamily: "Outfit, sans-serif",
                    textAlign: "center",
                    textTransform: "uppercase",
                    letterSpacing: -8,
                  }}
                >
                  {word}
                </h2>
              )}
            </div>
          );
        })}
      </AbsoluteFill>

      {/* Formula Animation */}
      <AbsoluteFill
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 2,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 50,
            transform: `scale(${formulaScale})`,
            padding: "0 100px",
          }}
        >
          {formulaItems.map((item, i) => {
            const relFrame = frame - item.start;
            if (relFrame < 0) return null;

            const springEnter = spring({
              frame: relFrame,
              fps,
              config: { stiffness: 120, damping: 12 },
            });

            const isLast = i === formulaItems.length - 1;

            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 15,
                  opacity: interpolate(springEnter, [0, 1], [0, 1]),
                  transform: `scale(${springEnter * (isLast ? logoClickEffect : 1)})`,
                  color: "white",
                  fontFamily: "Outfit, sans-serif",
                }}
              >
                <div style={{ fontSize: 120, color: item.color }}>
                  {item.component}
                </div>
                {item.label !== "+" &&
                  item.label !== "=" &&
                  item.label !== "Logo" && (
                    <span
                      style={{ fontSize: 32, fontWeight: 700, opacity: 0.8 }}
                    >
                      {item.label}
                    </span>
                  )}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>

      {/* Pulsing Waves - Centered */}
      <AbsoluteFill
        style={{
          zIndex: 0,
          pointerEvents: "none",
          opacity: interpolate(
            frame,
            [FORMULA_START - 10, FORMULA_START],
            [1, 0],
            { extrapolateRight: "clamp" },
          ),
        }}
      >
        {[...Array(waveCount)].map((_, i) => {
          const waveFrame = (frame - i * 20) % 150;
          const waveScale = interpolate(waveFrame, [0, 150], [0.5, 4], {
            extrapolateRight: "clamp",
          });
          const waveOpacity = interpolate(
            waveFrame,
            [0, 40, 150],
            [0, 0.15, 0],
            {
              extrapolateRight: "clamp",
            },
          );

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: "400px",
                height: "400px",
                borderRadius: "50%",
                border: "2px solid rgba(59, 130, 246, 0.3)",
                boxShadow: "0 0 60px rgba(59, 130, 246, 0.2)",
                transform: `translate(-50%, -50%) scale(${waveScale})`,
                opacity: waveOpacity,
              }}
            />
          );
        })}
      </AbsoluteFill>

      {/* Cursor Animation */}
      {frame > CURSOR_START && (
        <Cursor x={cursorX} y={cursorY} isClicking={isClicking} color="white" />
      )}
    </AbsoluteFill>
  );
};
