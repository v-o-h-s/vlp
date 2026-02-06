import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface CursorProps {
  x: number;
  y: number;
  rotation?: number;
  scale?: number;
  opacity?: number;
  isClicking?: boolean;
  color?: string;
  showRipple?: boolean;
  variant?: "default" | "tailless" | "grabbing";
  clickStartFrame?: number;
}

export const Cursor: React.FC<CursorProps> = ({
  x,
  y,
  rotation = 0,
  scale = 1,
  opacity = 1,
  isClicking = false,
  color = "#3b82f6",
  showRipple = true,
  variant = "default",
  clickStartFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Click pulse animation
  const springFrame =
    clickStartFrame !== undefined
      ? frame - clickStartFrame
      : isClicking
        ? frame
        : 0;

  const clickSpring = spring({
    frame: springFrame,
    fps,
    config: {
      stiffness: 300,
      damping: 20,
    },
  });

  const clickScale = interpolate(clickSpring, [0, 0.5, 1], [1, 0.8, 1]);

  // Ripple animation for clicks
  const rippleScale = interpolate(clickSpring, [0.1, 1], [1, 4], {
    extrapolateRight: "clamp",
  });
  const rippleOpacity = interpolate(clickSpring, [0.1, 0.5, 1], [0, 0.4, 0], {
    extrapolateRight: "clamp",
  });

  const renderCursorIcon = () => {
    switch (variant) {
      case "grabbing":
        return (
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              filter: "drop-shadow(0 4px 6px rgba(0, 0, 0, 0.2))",
            }}
          >
            <path
              d="M18 11V6C18 4.89543 17.1046 4 16 4C14.8954 4 14 4.89543 14 6V8H10V6C10 4.89543 9.10457 4 8 4C6.89543 4 6 4.89543 6 6V11"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M6 11V16C6 18.2091 7.79086 20 10 20H14C16.2091 20 18 18.2091 18 16V11"
              stroke="white"
              strokeWidth="2"
              fill="#171717"
            />
            <path
              d="M12 11V4C12 2.89543 11.1046 2 10 2C8.89543 2 8 2.89543 8 4V11"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              fill="#171717"
            />
            {/* Simplified Hand Grabbing Icon - using a generic grab shape */}
            <path
              d="M7 11V6C7 5.44772 7.44772 5 8 5C8.55228 5 9 5.44772 9 6V11"
              fill="#171717"
              stroke="white"
              strokeWidth="1.5"
            />
            <path
              d="M9 11V4C9 3.44772 9.44772 3 10 3C10.5523 3 11 3.44772 11 4V11"
              fill="#171717"
              stroke="white"
              strokeWidth="1.5"
            />
            <path
              d="M11 11V5C11 4.44772 11.4477 4 12 4C12.5523 4 13 4.44772 13 5V11"
              fill="#171717"
              stroke="white"
              strokeWidth="1.5"
            />
            <path
              d="M13 11V7C13 6.44772 13.4477 6 14 6C14.5523 6 15 6.44772 15 7V11C15 13.5 13 16 11 16H8.5L6 13.5L7 11"
              fill="#171717"
              stroke="white"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        );
      case "tailless":
      case "default":
      default:
        return (
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              filter: "drop-shadow(0 4px 6px rgba(0, 0, 0, 0.2))",
            }}
          >
            <path
              d="M5 3L11.5 21L14.5 13.5L22 10.5L5 3Z"
              fill="#171717"
              stroke="white"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        );
    }
  };

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        transform: `translate(${x}px, ${y}px) rotate(${rotation}deg) scale(${scale * clickScale})`,
        opacity,
        zIndex: 1000,
        pointerEvents: "none",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "flex-start",
      }}
    >
      {/* Click Ripple */}
      {showRipple && isClicking && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 24,
            height: 24,
            borderRadius: "50%",
            backgroundColor: color,
            transform: `translate(-50%, -50%) scale(${rippleScale})`,
            opacity: rippleOpacity,
          }}
        />
      )}

      {renderCursorIcon()}
    </div>
  );
};
