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
}

export const Cursor: React.FC<CursorProps> = ({
    x,
    y,
    rotation = -20,
    scale = 1,
    opacity = 1,
    isClicking = false,
    color = "#3b82f6",
    showRipple = true,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Click pulse animation
    const clickSpring = spring({
        frame: isClicking ? frame : 0,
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

            {/* Cursor Body */}
            <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{
                    filter: "drop-shadow(0 4px 6px rgba(0, 0, 0, 0.3))",
                }}
            >
                <path
                    d="M3 3L10.07 19.97L12.58 12.58L19.97 10.07L3 3Z"
                    fill={color}
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                />
                
                {/* Visual indicator for "Clicking" status */}
                {isClicking && (
                    <circle cx="10" cy="10" r="4" fill="white" opacity="0.5" />
                )}
            </svg>
        </div>
    );
};
