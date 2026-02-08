import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
  random,
} from "remotion";
import { TextHighlightToolbar } from "../productData/components/dashboard-preview/TextHighlightToolbar";
import { Particle } from "../components/Particle";

export const TopLightSceneSecond: React.FC = () => {
  const frame = useCurrentFrame();

  // Pulse effect for the light
  const pulse = interpolate(Math.sin(frame / 10), [-1, 1], [0.8, 1]);
  const toolbarOpacity = interpolate(frame, [0, 60, 70], [0, 0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const toolbarTranslateY = interpolate(frame, [0, 60, 70], [20, 20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const screenScale = interpolate(frame, [0, 60, 80], [1, 1, 2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const screenTranslateX = interpolate(frame, [0, 60, 80], [0, 0, -200], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const screenTranslateY = interpolate(frame, [0, 60, 80], [0, 0, 20], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        transform: `scale(${screenScale}) translateY(${screenTranslateY}px) translateX(${screenTranslateX}px)`,

        backgroundColor: "#030712",
      }}
    >
      {/* Background Glow */}
      <div
        style={{
          position: "absolute",
          top: "-20%",
          left: "50%",
          transform: `translateX(-50%) scale(${pulse})`,
          width: "120%",
          height: "100%",
          background:
            "radial-gradient(ellipse at top, rgba(59, 130, 246, 0.2) 0%, rgba(3, 7, 18, 0) 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Main Spotlight Beam */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "60%",
          height: "100%",
          background:
            "linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 0%, rgba(3, 7, 18, 0) 80%)",
          clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)",
          filter: "blur(40px)",
          opacity: 0.5,
        }}
      />

      {/* Top Flare */}
      <div
        style={{
          position: "absolute",
          top: -50,
          left: "50%",
          transform: "translateX(-50%)",
          width: "40%",
          height: 100,
          background:
            "radial-gradient(circle, rgba(255, 255, 255, 0.2) 0%, rgba(59, 130, 246, 0.1) 40%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />

      {/* Dust Particles in the Beam */}
      {[...Array(20)].map((_, i) => (
        <Particle
          key={i}
          delay={i * -15}
          startX={40 + random(`x-${i}`) * 20}
          startY={20 + random(`y-${i}`) * 60}
          size={2 + random(`s-${i}`) * 3}
        />
      ))}

      {/* Text Overlay */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 10,
          textAlign: "center",
          width: "100%",
        }}
      >
        <h1
          className="text-white text-7xl font-bold tracking-tight"
          style={{
            textShadow: "0 4px 30px rgba(255, 255, 255, 0.5)",
            fontFamily: "var(--font-sans)",
          }}
        >
          {"Increase your highlighting cap".split(" ").map((word, i) => {
            const delay = i * 10;
            const textOpacity = interpolate(
              frame,
              [delay, delay + 20],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              },
            );
            const textTranslateY = interpolate(
              frame,
              [delay, delay + 30],
              [20, 0],
              {
                easing: Easing.out(Easing.ease),
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              },
            );

            return (
              <React.Fragment key={i}>
                {word === "cap" && <br />}
                <span
                  style={{
                    display: "inline-block",
                    color: "white",
                    fontSize: "72px",
                    fontWeight: "900",
                    opacity: textOpacity,
                    transform: `translateY(${textTranslateY}px)`,
                    marginRight: i === 3 ? 0 : "0.3em",
                    position: "relative",
                  }}
                >
                  {word === "highlighting" && (
                    <>
                      <div
                        style={{
                          position: "absolute",
                          bottom: 0,
                          left: 0,
                          height: "100%",
                          width: "100%",
                          backgroundColor: "#facc15",
                          opacity: 0.8,
                          zIndex: -1,
                          transform: `scaleX(${interpolate(
                            frame,
                            [40, 60],
                            [0, 1],
                            {
                              extrapolateLeft: "clamp",
                              extrapolateRight: "clamp",
                              easing: Easing.out(Easing.ease),
                            },
                          )})`,
                          transformOrigin: "left",
                          borderRadius: "4px",
                        }}
                      />
                      <div
                        style={{
                          opacity: toolbarOpacity,
                          transform: `translateY(${toolbarTranslateY}px)`,
                        }}
                      >
                        <TextHighlightToolbar />
                      </div>
                    </>
                  )}
                  {word}
                </span>
              </React.Fragment>
            );
          })}
        </h1>
      </div>
      {/* White Screen Transition */}
      <AbsoluteFill
        style={{
          backgroundColor: "white",
          zIndex: 100,
          opacity: interpolate(frame, [110, 120], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
    </AbsoluteFill>
  );
};
