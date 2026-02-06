import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  Easing,
  useVideoConfig,
} from "remotion";

import DashboardPreview from "../productData/components/DashboardPreview";
import { DashboardSkeleton } from "../components/DashboardSkeleton";

export const ProductionDefinition: React.FC = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();

  // 3D Entrance Animation
  const entranceProgress = interpolate(frame, [0, 30], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

  // Interaction Tilt (Tend Forward then Reset)
  const interactRotateX = interpolate(frame, [60, 90, 100, 115], [0, 5, 5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  const translateY = interpolate(entranceProgress, [0, 1], [height * 0.4, 0]);
  const rotateX =
    interpolate(entranceProgress, [0, 1], [15, 0]) + interactRotateX; // combine entrance and interaction
  const opacity = interpolate(entranceProgress, [0, 0.5], [0, 1]);
  const scale = interpolate(entranceProgress, [0, 1], [0.85, 0.95]); // Scales up slightly but stays floating

  // Content Load Animation
  const contentLoadFrame = 45;
  const contentOpacity = interpolate(
    frame,
    [contentLoadFrame, contentLoadFrame + 15],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const skeletonOpacity = interpolate(
    frame,
    [contentLoadFrame, contentLoadFrame + 10],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Blur Effect
  const blurAmount = interpolate(frame, [100, 115], [0, 8], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Dynamic Browser Items
  const urlText = "dashboard.vollio.xyz";
  const tabName = "New Tab";
  const showNewTabIcon = true;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#030712",
        perspective: "2000px", // Enable 3D space
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "90%",
          height: "85%",
          backgroundColor: "#fff",
          borderRadius: 24,
          boxShadow: "0 40px 100px -20px rgba(0,0,0,0.5)", // Deep shadow for depth
          display: "flex",
          flexDirection: "column",
          transform: `translateY(${translateY}px) rotateX(${rotateX}deg) scale(${scale})`,
          opacity,
          transformStyle: "preserve-3d", // Ensure 3D rendering
          overflow: "hidden", // Clip content to rounded corners
          filter: `blur(${blurAmount}px)`,
        }}
      >
        {/* Browser Header */}
        <div>
          {/* Tab Bar Section */}
          <div
            style={{
              height: 40,
              backgroundColor: "#e5e7eb",
              display: "flex",
              alignItems: "center",
              padding: "0 16px",
              gap: 16,
            }}
          >
            {/* Window Controls */}
            <div style={{ display: "flex", gap: 8 }}>
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  backgroundColor: "#ff5f56",
                }}
              />
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  backgroundColor: "#ffbd2e",
                }}
              />
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  backgroundColor: "#27c93f",
                }}
              />
            </div>

            {/* Single Active Tab */}
            <div
              style={{
                height: 32,
                marginTop: 8,
                backgroundColor: "#fff",
                borderRadius: "8px 8px 0 0",
                padding: "0 24px",
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 13,
                fontWeight: 500,
                color: "#1f2937",
                minWidth: 160,
                boxShadow: "0 -2px 10px rgba(0,0,0,0.03)",
              }}
            >
              {showNewTabIcon ? (
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    backgroundColor: "#3b82f6",
                  }}
                />
              ) : (
                <span style={{ fontSize: 14 }}>📄</span>
              )}

              {tabName}
            </div>
          </div>

          {/* Navigation & Search Bar */}
          <div
            style={{
              height: 50,
              backgroundColor: "#fff",
              borderBottom: "1px solid #e5e7eb",
              display: "flex",
              alignItems: "center",
              padding: "0 16px",
              gap: 16,
            }}
          >
            {/* Nav Icons */}
            <div style={{ display: "flex", gap: 12, color: "#9ca3af" }}>
              <span style={{ fontSize: 18 }}>←</span>
              <span style={{ fontSize: 18, opacity: 0.5 }}>→</span>
              <span style={{ fontSize: 16 }}>↻</span>
            </div>

            {/* Search Bar */}
            <div
              style={{
                flex: 1,
                height: 34,
                backgroundColor: "#f3f4f6",
                borderRadius: 20,
                display: "flex",
                alignItems: "center",
                padding: "0 16px",
                gap: 8,
                fontSize: 14,
                color: "#374151",
              }}
            >
              <span style={{ fontSize: 12, opacity: 0.5 }}>🔒</span>
              <span>{urlText}</span>
            </div>
          </div>
        </div>
        {/* Browser Body */}
        <div
          style={{
            flex: 1,
            position: "relative",
            backgroundColor: "#fff",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Skeleton + Dashboard */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 1,
            }}
          >
            <DashboardSkeleton opacity={skeletonOpacity} />
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: contentOpacity,
                transform: "scale(0.9)", // Scale down to fit nicely or just padding
                transformOrigin: "top center",
                padding: "20px",
                overflowY: "auto",
              }}
            >
              <DashboardPreview />
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
