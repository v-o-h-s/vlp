import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";
import { FocusLossAnimation } from "../components/FocusLossAnimation";

export const StatusText: React.FC<{ panelOpacity?: number }> = ({
  panelOpacity,
}) => {
  const frame = useCurrentFrame();
  const opacity =
    panelOpacity ??
    interpolate(frame, [0, 5, 50, 60], [0, 1, 1, 0], {
      extrapolateRight: "clamp",
    });

  // Logic for the transition at Frame 33
  // We swap the text content at frame 33.
  // We animate opacity/blur around it to hide the swap.
  const isAfterSwap = frame >= 33;
  const currentFrom = isAfterSwap ? "Notes" : "Docs";
  const currentTo = isAfterSwap ? "AI Chat" : "Notes";
  // Cinematic Blur Swap
  // 29-33: Fade Out + Blur
  // 33-37: Fade In + De-blur
  const swapProgress = interpolate(frame, [29, 33, 37], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  const contentOpacity = interpolate(swapProgress, [0, 1], [1, 0]);
  const contentBlur = interpolate(swapProgress, [0, 1], [0, 10]);
  const activeTab = frame < 5 ? 0 : isAfterSwap ? 2 : 1;
  const renderBadge = (name: string, animate = false) => {
    let bg = "#f3f4f6";
    let color = "#1f2937";
    if (name === "Notes") {
      bg = "#000000";
      color = "#ffffff";
    } else if (name === "AI Chat") {
      bg = "#3b82f6";
      color = "#ffffff";
    } else if (name === "Docs") {
      bg = "#e5e7eb";
      color = "#1f2937";
    }
    // Apply animation styles if this badge is part of the swapping pair
    const style: React.CSSProperties = {
      backgroundColor: bg,
      color: color,
      padding: "2px 16px",
      borderRadius: 12,
      fontSize: 70,
      fontWeight: 700,
      display: "inline-block",
      lineHeight: 1.1,
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      transition: "background-color 0.3s, color 0.3s", // Smooth theme swap if name stays same (rare here)
    };
    if (animate) {
      style.opacity = contentOpacity;
      style.filter = `blur(${contentBlur}px)`;
      // Add a slight scale effect for dynamic feel
      const scale = interpolate(swapProgress, [0, 1], [1, 0.9]);
      style.transform = `scale(${scale})`;
    }
    return <span style={style}>{name}</span>;
  };
  return (
    <FocusLossAnimation
      activeTab={activeTab}
      opacity={opacity}
      currentFrom={currentFrom}
      currentTo={currentTo}
      renderBadge={renderBadge}
    />
  );
};
