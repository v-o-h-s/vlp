import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";

export const TextOverlayScene: React.FC = () => {
  const frame = useCurrentFrame();

  const renderFloatingText = (
    text: string,
    start: number,
    duration: number,
    type: "vibrate" | "messy" | "heavy" | "glow" = "vibrate",
  ) => {
    const relativeFrame = frame - start;
    if (relativeFrame < 0 || relativeFrame > duration) return null;

    const enter = interpolate(relativeFrame, [0, 6], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    });
    const exit = interpolate(relativeFrame, [duration - 6, duration], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.quad),
    });

    const opacity = enter * (1 - exit);
    let transform = "";
    let extraStyle: React.CSSProperties = {};

    const exitScale = interpolate(exit, [0, 1], [1, 1.05], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    if (type === "vibrate") {
      const vibrateX = Math.sin(frame * 2) * 2 * (1 - exit);
      const translateY = interpolate(enter, [0, 1], [20, 0]);
      transform = `translateY(${translateY}px) translateX(${vibrateX}px) scale(${exitScale})`;
    }

    if (type === "heavy") {
      const scale = interpolate(enter, [0, 1], [1.5, 1], {
        easing: Easing.out(Easing.back(1.5)),
      });
      const shakeY = Math.sin(frame * 0.5) * 2;
      transform = `scale(${scale * exitScale}) translateY(${shakeY}px)`;
      extraStyle = {
        textShadow: "0 10px 20px rgba(0,0,0,0.2)",
      };
    }

    if (type === "glow") {
      const glowPulse = interpolate(Math.sin(frame * 0.1), [-1, 1], [10, 25]);
      extraStyle = {
        color: "#2563eb",
        textShadow: `0 0 ${glowPulse}px rgba(59, 130, 246, 0.4)`,
      };
      const translateY = interpolate(enter, [0, 1], [15, 0]);
      transform = `translateY(${translateY}px) scale(${exitScale})`;
    }

    if (type === "messy") {
      const exitScale = interpolate(exit, [0, 1], [1, 1.1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      return (
        <div
          style={{
            position: "absolute",
            top: "45%",
            width: "100%",
            textAlign: "center",
            fontSize: 120,
            fontWeight: 900,
            color: "#111827",
            fontFamily: "Outfit, sans-serif",
            zIndex: 200,
            display: "flex",
            justifyContent: "center",
            gap: "2px",
            opacity: 1 - exit,
            transform: `scale(${exitScale})`,
          }}
        >
          {text.split("").map((char, i) => {
            const charDelay = i * 1.5;
            const charRelativeFrame = relativeFrame - charDelay;
            const charEnter = interpolate(charRelativeFrame, [0, 8], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.back(1.5)),
            });

            const charOpacity = charEnter;
            const charDrift = Math.sin(frame * 0.1 + i) * 5;

            return (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  opacity: charOpacity,
                  transform: `translateY(${charDrift}px)`,
                  whiteSpace: char === " " ? "pre" : "normal",
                }}
              >
                {char}
              </span>
            );
          })}
        </div>
      );
    }

    return (
      <div
        style={{
          position: "absolute",
          top: "45%",
          width: "100%",
          textAlign: "center",
          fontSize: 120,
          fontWeight: 900,
          color: "#111827",
          opacity,
          transform,
          fontFamily: "Outfit, sans-serif",
          zIndex: 200,
          ...extraStyle,
        }}
      >
        {text}
      </div>
    );
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "white" }}>
      {renderFloatingText("AI needs Context.", 0, 25, "vibrate")}
      {renderFloatingText("no organized notes", 30, 35, "messy")}
      {renderFloatingText("less productive", 70, 35, "heavy")}
      {renderFloatingText("what is the solution?", 110, 20, "glow")}
    </AbsoluteFill>
  );
};
