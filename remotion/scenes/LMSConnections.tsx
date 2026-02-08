import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Img,
  staticFile,
  Easing,
} from "remotion";
import {
  SiGoogleclassroom,
  SiGoogledrive,
  SiMoodle,
  SiCanvas,
} from "react-icons/si";
import { FaChalkboardTeacher, FaGraduationCap } from "react-icons/fa";

interface LMSNode {
  id: string;
  icon: React.ElementType;
  label: string;
  angle: number; // Angle in degrees to position around center
  color: string;
}

const LMS_NODES: LMSNode[] = [
  {
    id: "classroom",
    icon: SiGoogleclassroom,
    label: "Classroom",
    angle: -90,
    color: "#0F9D58",
  }, // Top
  {
    id: "drive",
    icon: SiGoogledrive,
    label: "Drive",
    angle: -30,
    color: "#4285F4",
  }, // Top Right
  {
    id: "canvas",
    icon: SiCanvas,
    label: "Canvas",
    angle: 30,
    color: "#E72F32",
  }, // Bottom Right
  {
    id: "blackboard",
    icon: FaChalkboardTeacher,
    label: "Blackboard",
    angle: 90,
    color: "#262626",
  }, // Bottom
  {
    id: "moodle",
    icon: SiMoodle,
    label: "Moodle",
    angle: 150,
    color: "#F98012",
  }, // Bottom Left
  {
    id: "schoology",
    icon: FaGraduationCap,
    label: "Schoology",
    angle: -150,
    color: "#0677BA",
  }, // Top Left
];

export const LMSConnections: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Scene starts at 0 now (handling timing internally)
  const startFrame = 10;

  // 1. Central Logo Pop (Frame 110-130)
  const logoSpring = spring({
    frame: frame - startFrame,
    fps,
    config: { stiffness: 200, damping: 15 },
  });

  const logoScale = interpolate(logoSpring, [0, 1], [0, 1]);
  const logoOpacity = interpolate(
    frame,
    [startFrame, startFrame + 10],
    [0, 1],
    { extrapolateRight: "clamp" },
  );

  // 2. Lines extend (Frame 125-145)
  const lineProgress = spring({
    frame: frame - (startFrame + 15),
    fps,
    config: { stiffness: 100, damping: 20 },
  });

  // 3. Icons Pop (Frame 135-155)
  const iconsSpring = spring({
    frame: frame - (startFrame + 25),
    fps,
    config: { stiffness: 200, damping: 15 },
  });
  const iconScale = interpolate(iconsSpring, [0, 1], [0, 1]);

  // 4. Exit Animation (Frame 165+)
  const exitFrame = 85;

  // Nodes collapse under logo
  const nodesCollapse = interpolate(
    frame,
    [exitFrame, exitFrame + 15],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    },
  );

  // Logo moves right and disappears
  const logoExitX = interpolate(
    frame,
    [exitFrame + 10, exitFrame + 25],
    [0, width],
    {
      extrapolateLeft: "clamp",
      easing: Easing.in(Easing.exp),
    },
  );

  const logoExitOpacity = interpolate(
    frame,
    [exitFrame + 15, exitFrame + 25],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      easing: Easing.out(Easing.quad),
    },
  );

  const centerX = width / 2;
  const centerY = height / 2;
  const radius = 300; // Distance from center

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 50, // Above blurred content
      }}
    >
      {/* Container for SVG lines */}
      <svg
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          transform: `translateX(${logoExitX}px)`,
          opacity: 1 - nodesCollapse, // Hide lines as nodes collapse
        }}
        viewBox={`0 0 ${width} ${height}`}
      >
        {LMS_NODES.map((node) => {
          const rad = (node.angle * Math.PI) / 180;
          const endX = centerX + Math.cos(rad) * radius;
          const endY = centerY + Math.sin(rad) * radius;

          // Calculate line length for strokeDasharray animation
          const lineLength = Math.sqrt(
            Math.pow(endX - centerX, 2) + Math.pow(endY - centerY, 2),
          );

          return (
            <line
              key={`line-${node.id}`}
              x1={centerX}
              y1={centerY}
              x2={endX}
              y2={endY}
              stroke={node.color}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={lineLength}
              strokeDashoffset={interpolate(
                lineProgress,
                [0, 1],
                [lineLength, 0],
              )}
              opacity={0.6}
            />
          );
        })}
      </svg>

      {/* Surrounding LMS Icons */}
      {LMS_NODES.map((node) => {
        const rad = (node.angle * Math.PI) / 180;

        // Collapse animation: Move from r=300 to r=0
        const currentRadius = interpolate(nodesCollapse, [0, 1], [radius, 0]);
        const scaleCollapse = interpolate(nodesCollapse, [0, 0.8], [1, 0]);

        const x = Math.cos(rad) * currentRadius; // Relative to center
        const y = Math.sin(rad) * currentRadius; // Relative to center

        return (
          <div
            key={node.id}
            style={{
              position: "absolute",
              transform: `translateX(${logoExitX}px) translate(${x}px, ${y}px) scale(${iconScale * scaleCollapse})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
              zIndex: 5, // Below logo
              opacity: 1 - nodesCollapse, // Fade out as they go under
            }}
          >
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                backgroundColor: "white",
                boxShadow:
                  "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: node.color,
                fontSize: 40,
              }}
            >
              <node.icon />
            </div>
            <span
              style={{
                fontFamily: "Outfit, sans-serif",
                fontWeight: 600,
                color: "#1f2937",
                fontSize: 18,
                backgroundColor: "rgba(255,255,255,0.8)",
                padding: "4px 12px",
                borderRadius: 12,
                backdropFilter: "blur(4px)",
              }}
            >
              {node.label}
            </span>
          </div>
        );
      })}

      {/* Central Logo */}
      <div
        style={{
          transform: `translateX(${logoExitX}px) scale(${logoScale})`,
          opacity: logoOpacity * logoExitOpacity,
          width: 140,
          height: 140,
          borderRadius: "50%",
          backgroundColor: "#ffffff",
          boxShadow:
            "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10,
          position: "relative",
        }}
      >
        {/* Using staticFile for public assets in Remotion */}
        <Img
          src={staticFile("logo.png")}
          style={{
            width: "70%",
            height: "70%",
            objectFit: "contain",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
