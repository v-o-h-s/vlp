import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { HiSparkles, HiDocumentText } from "react-icons/hi";

export const VollioIntroduction: React.FC = () => {
  const frame = useCurrentFrame();

  const backgroundWipe = interpolate(frame, [0, 25], [100, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.exp),
  });

  // Logo Animation (Frame 25-50)
  const logoScale = interpolate(frame, [25, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(2)),
  });

  const logoOpacity = interpolate(frame, [25, 35], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Typing Animation for "Vollio" (Frame 50-75)
  const brandName = "Vollio";
  const charsShown = Math.floor(
    interpolate(frame, [50, 70], [0, brandName.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const currentTypedName = brandName.substring(0, charsShown);

  // Tagline Entrance (Frame 75-95)
  const taglineOpacity = interpolate(frame, [75, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const taglineTranslateY = interpolate(frame, [75, 90], [20, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "white" }}>
      {/* Dark Background Wipe */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "#030712",
          clipPath: `inset(0 0 0 ${backgroundWipe - 2}%)`,
        }}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          flexDirection: "column",
          gap: 30,
          zIndex: 1,
        }}
      >
        {/* Brand Name with Typing Effect */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              color: "white",
              fontSize: 100,
              fontWeight: 800,
              fontFamily: "Outfit, sans-serif",
              margin: "20px 0 0 0",
              textAlign: "center",
              lineHeight: 1.2,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "0 25px",
              maxWidth: 1400,
            }}
          >
            {"transform the way you interact with your "
              .split(" ")
              .filter(Boolean)
              .map((word, i) => {
                const wordDelay = i * 4;
                const wordOpacity = interpolate(
                  frame - wordDelay,
                  [0, 15],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                );
                const wordY = interpolate(frame - wordDelay, [0, 15], [20, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.quad),
                });

                return (
                  <span
                    key={i}
                    style={{
                      opacity: wordOpacity,
                      transform: `translateY(${wordY}px)`,
                      display: "inline-block",
                    }}
                  >
                    {word}
                  </span>
                );
              })}
            {(() => {
              const i = 7; // Index for "documents"
              const wordDelay = i * 4;
              const wordOpacity = interpolate(
                frame - wordDelay,
                [0, 15],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              );
              const wordY = interpolate(frame - wordDelay, [0, 15], [20, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.quad),
              });
              return (
                <span
                  key="documents-icon"
                  style={{
                    opacity: wordOpacity,
                    transform: `translateY(${wordY}px)`,
                    display: "flex",
                    alignItems: "center",
                    color: "#3b82f6",
                  }}
                >
                  <HiDocumentText size={100} />
                </span>
              );
            })()}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
