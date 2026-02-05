import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";

const DroppingWord: React.FC<{
  text: string;
  triggerFrame: number;
  delay?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ text, triggerFrame, delay = 0, color, style }) => {
  const f = useCurrentFrame();
  const start = triggerFrame + delay;
  const progress = interpolate(f, [start, start + 12], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });
  const y = interpolate(progress, [0, 1], [-50, 0]);
  const o = interpolate(progress, [0, 1], [0, 1]);
  return (
    <span
      style={{
        display: "inline-block",
        transform: `translateY(${y}px)`,
        opacity: o,
        color,
        marginRight: "0.2em",
        ...style,
      }}
    >
      {text}
    </span>
  );
};

interface FocusLossAnimationProps {
  activeTab: number;
  opacity: number;
  currentFrom: string;
  currentTo: string;
  renderBadge: (name: string, animate?: boolean) => React.ReactNode;
}

export const FocusLossAnimation: React.FC<FocusLossAnimationProps> = ({
  activeTab,
  opacity,
  currentFrom,
  currentTo,
  renderBadge,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 150,
        left: 0,
        width: "100%",
        fontFamily: "Outfit, sans-serif",
        fontSize: 90,
        fontWeight: 900,
        color: "#374151",
        textAlign: "center",
        zIndex: 2,
        textShadow: "0 10px 30px rgba(0,0,0,0.15)",
        opacity: opacity,
      }}
    >
      {activeTab !== 0 && (
        <>
          <DroppingWord
            text="Losing"
            triggerFrame={5}
            delay={0}
            color="#ef4444"
          />
          <DroppingWord
            text="focus"
            triggerFrame={5}
            delay={3}
            color="#ef4444"
          />
          <DroppingWord text="switching" triggerFrame={5} delay={6} />
          <br />
          <DroppingWord text="from" triggerFrame={5} delay={9} />
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              gap: 30,
              marginTop: 10,
            }}
          >
            {/* From Badge */}
            {renderBadge(currentFrom, true)}
            <DroppingWord
              text="to"
              triggerFrame={5}
              delay={12}
              style={{
                fontSize: 50,
                color: "#9ca3af",
                fontWeight: 900,
                paddingTop: 10,
              }}
            />
            {/* To Badge */}
            {renderBadge(currentTo, true)}
          </div>
        </>
      )}
    </div>
  );
};
