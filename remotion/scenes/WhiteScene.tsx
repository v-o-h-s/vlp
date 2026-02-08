import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Easing,
  spring,
  useVideoConfig,
} from "remotion";

export const WhiteScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 3D Camera Movement
  // Subtle rotation and zoom to simulate camera movement
  const rotateX = interpolate(frame, [0, 120], [2, -2], {
    easing: Easing.inOut(Easing.ease),
  });
  const rotateY = interpolate(frame, [0, 120], [-3, 14], {
    easing: Easing.inOut(Easing.ease),
  });
  const translateZ = interpolate(frame, [0, 120], [-50, 50], {
    easing: Easing.inOut(Easing.ease),
  });

  // Dynamic Word Logic
  const interval = 40;
  const dynamicWords = ["notes", "AI", "quizzes", "flashcards"];
  const index = Math.floor(frame / interval) % dynamicWords.length;
  // Use modulo for infinite cycling if frame > 100
  const currentDynamicWord = dynamicWords[index];

  // Dynamic Word Animation (within each interval)
  const timeInInterval = frame % interval;
  const dynamicOpacity = interpolate(
    timeInInterval,
    [0, 5, interval - 5, interval],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const dynamicTranslateY = interpolate(
    timeInInterval,
    [0, 5, interval - 5, interval],
    [20, 0, 0, -20],
    {
      easing: Easing.out(Easing.ease),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const dynamicBlur = interpolate(
    timeInInterval,
    [0, 5, interval - 5, interval],
    [10, 0, 0, 10],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Split sentence into words for individual animation
  // "Brought Document Viewer and your <DYNAMIC> | in one place"
  // Using explicit BREAK for line break
  const sentence = ["Brought", "Document", "Viewer", "and", "your", "DYNAMIC", "BREAK", "in", "one", "place"];

  // Collapse Animation Details
  // Adjusted for 165 frame duration
  const collapseStart = 135;
  const isCollapsing = frame >= collapseStart;
  const timeFalling = Math.max(0, frame - collapseStart);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "white",
        perspective: "1000px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          // Apply camera movement to container
          transform: `translate(-50%, -50%) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(${translateZ}px)`,
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: "0.8em",
            maxWidth: "80%",
            transformStyle: "preserve-3d",
          }}
        >
          {sentence.map((word, i) => {
            // Handle Line Break
            if (word === "BREAK") {
                 return <div key={`break-${i}`} style={{ flexBasis: "100%", height: 0 }} />;
            }

            // Calculate Falling per word
            const fallDistance = isCollapsing
              ? Math.pow(timeFalling, 2.5) * 0.5 + i * 20 // Added stagger a bit
              : 0;
            const fallRotation = isCollapsing
              ? interpolate(timeFalling, [0, 20], [0, i % 2 === 0 ? 45 : -45])
              : 0;
            const collapseOpacity = isCollapsing
              ? interpolate(timeFalling, [0, 10], [1, 0])
              : 1;

            if (word === "DYNAMIC") {
              return (
                <span
                  key={`dynamic-${index}`} // Re-mount on word change? No, animate props.
                  style={{
                    display: "inline-block",
                    color: "#3b82f6", // Blue
                    fontSize: 70,
                    fontFamily: "var(--font-sans)",
                    fontWeight: 800,
                    minWidth: "250px",
                    textAlign: "center",
                    opacity: dynamicOpacity * collapseOpacity,
                    transform: `translateY(${dynamicTranslateY + fallDistance}px) rotate(${fallRotation}deg)`,
                    filter: `blur(${dynamicBlur}px)`,
                  }}
                >
                  {currentDynamicWord}
                </span>
              );
            }

            // Static word entry animation
            const delay = i * 4;
            const wordSpring = spring({
              frame: frame - delay,
              fps,
              config: { damping: 14, stiffness: 100 },
            });
            const wordEntryTranslateY = interpolate(wordSpring, [0, 1], [40, 0]);
            const wordEntryOpacity = interpolate(wordSpring, [0, 1], [0, 1]);
            const wordRotateX = interpolate(wordSpring, [0, 1], [90, 0]);

            return (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  color: "#111827", // Dark gray/black
                  fontSize: 70,
                  fontFamily: "var(--font-sans)",
                  fontWeight: 800,
                  opacity: wordEntryOpacity * collapseOpacity,
                  transform: `translateY(${wordEntryTranslateY + fallDistance}px) rotateX(${wordRotateX}deg) rotate(${fallRotation}deg)`,
                  transformOrigin: "bottom center",
                  backfaceVisibility: "hidden",
                }}
              >
                {word}
              </span>
            );
          })}
        </div>
      </div>

      {/* New Text: Try Vollio for free now */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "100%",
          textAlign: "center",
          opacity: interpolate(frame, [145, 160], [0, 1]),
          transform: `translate(-50%, -50%) scale(${interpolate(
            frame,
            [145, 160],
            [0.8, 1],
            { extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.5)) },
          )})`,
        }}
      >
        <span
          style={{
            fontSize: 80,
            fontWeight: 900,
            color: "#111827",
            fontFamily: "var(--font-sans)",
          }}
        >
          Try{" "}
        </span>
        <span
          style={{
            fontSize: 80,
            fontWeight: 900,
            color: "#3b82f6",
            fontFamily: "var(--font-sans)",
          }}
        >
          Vollio{" "}
        </span>
        <span
          style={{
            fontSize: 80,
            fontWeight: 900,
            color: "#111827",
            fontFamily: "var(--font-sans)",
          }}
        >
          for free now
        </span>
      </div>
    </AbsoluteFill>
  );
};
