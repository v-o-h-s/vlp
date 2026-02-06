import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { StatusText } from "./StatusText";
import { HiSparkles } from "react-icons/hi";

export const BrowserScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  // Scene entrance animation
  const panelScale = interpolate(frame, [0, 8], [0.95, 1], {
    easing: Easing.out(Easing.quad),
    extrapolateRight: "clamp",
  });

  const panelOpacity = interpolate(frame, [0, 5], [0, 1], {
    extrapolateRight: "clamp",
  });

  // 3D Tilt Logic
  // When cursor is right (frame > 50), browser tilts right (positive rotateY)
  // When clicking tabs (frame 15 & 33), tight tilt to top-left (negative rotateX, negative rotateY)

  const rotateY = interpolate(
    frame,
    [0, 15, 33, 50, 60, 75],
    [0, -5, -5, 5, 8, 0], // Lean left on clicks, right on expanding content, then straight for typing
    { easing: Easing.inOut(Easing.quad), extrapolateRight: "clamp" },
  );

  const rotateX = interpolate(
    frame,
    [0, 15, 33, 50],
    [0, 5, 5, 0], // Lean "back/up" when clicking top tabs
    { easing: Easing.inOut(Easing.quad), extrapolateRight: "clamp" },
  );

  const activeTab = frame < 15 ? 0 : frame < 33 ? 1 : 2;

  // Text Transition Animation
  // 1. Tab 0 -> 1 at frame 15
  // 2. Tab 1 -> 2 at frame 33
  // Exit: -100px (Up), Enter: +100px (Down)

  // New animations for AI Chat transition at frame 33
  const browserTranslateY = interpolate(
    frame,
    [45, 60],
    [30, 5], // Move up by 180px
    {
      easing: Easing.inOut(Easing.quad),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const maskGradientStop = interpolate(
    frame,
    [33, 45],
    [85, 120], // Move gradient stop from 85% to 120% (effectively removing mask)
    {
      easing: Easing.inOut(Easing.quad),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  // Frame 60+: Focus on Input & Typing
  const inputFocusScale = interpolate(
    frame,
    [60, 75, 90, 105],
    [1, 1.4, 1.4, 1],
    {
      easing: Easing.inOut(Easing.quad),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const inputFocusTranslateY = interpolate(
    frame,
    [60, 75, 90, 105],
    [0, -150, -150, 0],
    {
      easing: Easing.inOut(Easing.quad),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const inputBorderColor = interpolate(
    frame,
    [60, 65],
    [0, 1], // 0: #e5e7eb, 1: #3b82f6
    { extrapolateRight: "clamp" },
  );

  const activeBorder = inputBorderColor >= 0.5 ? "#3b82f6" : "#e5e7eb";
  const activeShadow =
    inputBorderColor >= 0.5
      ? "0 0 0 4px rgba(59, 130, 246, 0.2)"
      : "0 2px 6px rgba(0,0,0,0.02)";

  // Typing Effect
  const typingText = "why did it happen?";
  const charsToShow = Math.floor(
    interpolate(frame, [65, 85], [0, typingText.length], {
      extrapolateRight: "clamp",
      extrapolateLeft: "clamp",
    }),
  );
  const currentTypedText =
    frame > 90 ? "" : typingText.substring(0, charsToShow);

  // Chat Interaction Logic
  const showUserMessage = frame > 90;
  // 90 (start) + 30 (1s wait) = 120
  const aiResponseFrame = 120;
  const showThinking = frame > 95 && frame < aiResponseFrame;
  const showAiResponse = frame >= aiResponseFrame;

  const aiResponseScale = spring({
    frame: frame - aiResponseFrame,
    fps,
    config: {
      damping: 15,
      mass: 0.1,
      stiffness: 200,
    },
  });

  const submitButtonBgInterpolation = interpolate(
    frame,
    [65, 70, 90, 95],
    [0, 1, 1, 0],
    {
      extrapolateRight: "clamp",
      extrapolateLeft: "clamp",
    },
  );

  const submitButtonBg =
    submitButtonBgInterpolation > 0.5 ? "#3b82f6" : "#e5e7eb";
  const submitButtonColor =
    submitButtonBgInterpolation > 0.5 ? "#ffffff" : "#6b7280";

  const tabs = ["Documents", "Notes", "AI Chat"];

  // Collapse in pieces logic (Starts at frame 125)
  const collapseStart = 125;
  const getPieceTransform = (f: number, delay: number, side: number = 1) => {
    const p = interpolate(
      f,
      [collapseStart + delay, collapseStart + delay + 45],
      [0, 1],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.in(Easing.exp),
      },
    );
    return {
      y: p * 1200,
      r: p * 45 * side,
      x: p * 100 * side,
      o: 1 - p,
    };
  };

  const pHeader = getPieceTransform(frame, 0, -1);
  const pSidebar = getPieceTransform(frame, 15, -0.5);
  const pInput = getPieceTransform(frame, 5, 0.8);
  const pWelcome = getPieceTransform(frame, 25, -1.2);
  const pUserMsg = getPieceTransform(frame, 35, 1.1);
  const pAiMsg = getPieceTransform(frame, 45, -0.9);
  const pWindow = getPieceTransform(frame, 0, 0.2); // Initial window fall

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: `${browserTranslateY}%`,
        perspective: "1200px", // Enable 3D space
        zIndex: 10,
      }}
    >
      {/* Status Text */}
      <StatusText />

      {/* Browser Window */}
      <div
        style={{
          width: "85%",
          height: "100vh",
          backgroundColor: "#ffffff",
          borderRadius: 24,
          border: "1px solid rgba(0, 0, 0, 0.1)",
          boxShadow: "0 40px 100px -20px rgba(0, 0, 0, 0.15)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          zIndex: 4,
          transform: `scale(${panelScale * inputFocusScale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(${inputFocusTranslateY + pWindow.y}px) translateX(${pWindow.x}px) rotate(${pWindow.r}deg)`,
          opacity: panelOpacity * pWindow.o,
          maskImage: `linear-gradient(to bottom, black ${maskGradientStop}%, transparent 100%)`,
          WebkitMaskImage: `linear-gradient(to bottom, black ${maskGradientStop}%, transparent 100%)`,
          transformStyle: "preserve-3d", // Better rendering
        }}
      >
        {/* Header / Tabs */}
        <div
          style={{
            height: 60,
            backgroundColor: "#f3f4f6", // gray-100
            display: "flex",
            alignItems: "center",
            padding: "0 20px",
            gap: 12,
            zIndex: 100,
            borderBottom: "1px solid rgba(0, 0, 0, 0.06)",
            transform: `translateY(${pHeader.y}px) translateX(${pHeader.x}px) rotate(${pHeader.r}deg)`,
            opacity: pHeader.o,
          }}
        >
          {/* Window Controls */}
          <div style={{ display: "flex", gap: 8, marginRight: 20 }}>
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

          {/* Tabs */}
          {tabs.map((tab, i) => (
            <div
              key={tab}
              style={{
                padding: "12px 28px",
                borderRadius: "8px 8px 0 0",
                backgroundColor: activeTab === i ? "#ffffff" : "transparent",
                color: activeTab === i ? "#111827" : "#6b7280",
                fontSize: 18,
                fontWeight: 500,
                transform: `translateY(${activeTab === i ? "2px" : "0px"})`,
                border:
                  activeTab === i ? "1px solid rgba(0, 0, 0, 0.08)" : "none",
                borderBottom: activeTab === i ? "2px solid #ffffff" : "none",
                transition: "all 0.2s ease",
                fontFamily: "Outfit, sans-serif",
              }}
            >
              {tab}
            </div>
          ))}
        </div>

        {/* Content Area */}
        {/* Content Area */}
        <div
          style={{ flex: 1, position: "relative", backgroundColor: "#ffffff" }}
        >
          {/* Scene 2a: Documents (Detailed) */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: activeTab === 0 ? 1 : 0,
              display: "flex",
            }}
          >
            {/* Sidebar */}
            <div
              style={{
                width: 220,
                borderRight: "1px solid #e5e7eb",
                backgroundColor: "#f9fafb",
                padding: 20,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#9ca3af",
                  marginBottom: 4,
                }}
              >
                FILES
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 12px",
                  backgroundColor: "#e5e7eb",
                  borderRadius: 6,
                  color: "#1f2937",
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                <div
                  style={{
                    width: 14,
                    height: 14,
                    backgroundColor: "#60a5fa",
                    borderRadius: 3,
                  }}
                />
                Physics_Intro.pdf
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 12px",
                  color: "#4b5563",
                  fontSize: 13,
                }}
              >
                <div
                  style={{
                    width: 14,
                    height: 14,
                    backgroundColor: "#d1d5db",
                    borderRadius: 3,
                  }}
                />
                Week 2 Notes.docx
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 12px",
                  color: "#4b5563",
                  fontSize: 13,
                }}
              >
                <div
                  style={{
                    width: 14,
                    height: 14,
                    backgroundColor: "#d1d5db",
                    borderRadius: 3,
                  }}
                />
                Lab_Report_Final.pdf
              </div>
            </div>

            {/* Main Content */}
            <div
              style={{
                flex: 1,
                padding: 40,
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 10,
                }}
              >
                <div
                  style={{ fontSize: 24, fontWeight: 700, color: "#111827" }}
                >
                  Physics_Intro.pdf
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 6,
                      border: "1px solid #e5e7eb",
                    }}
                  />
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 6,
                      border: "1px solid #e5e7eb",
                    }}
                  />
                </div>
              </div>
              <div
                style={{ width: "100%", height: 1, backgroundColor: "#e5e7eb" }}
              />

              {/* Mock PDF Content */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  opacity: 0.7,
                }}
              >
                <div
                  style={{
                    width: "60%",
                    height: 24,
                    backgroundColor: "#e2e8f0",
                    borderRadius: 4,
                  }}
                />
                <div
                  style={{
                    width: "95%",
                    height: 16,
                    backgroundColor: "#f1f5f9",
                    borderRadius: 4,
                    marginTop: 8,
                  }}
                />
                <div
                  style={{
                    width: "90%",
                    height: 16,
                    backgroundColor: "#f1f5f9",
                    borderRadius: 4,
                  }}
                />
                <div
                  style={{
                    width: "92%",
                    height: 16,
                    backgroundColor: "#f1f5f9",
                    borderRadius: 4,
                  }}
                />
                <div
                  style={{
                    width: "88%",
                    height: 16,
                    backgroundColor: "#f1f5f9",
                    borderRadius: 4,
                  }}
                />

                <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
                  <div
                    style={{
                      flex: 1,
                      height: 100,
                      backgroundColor: "#f8fafc",
                      borderRadius: 8,
                      border: "1px dashed #cbd5e1",
                    }}
                  />
                  <div
                    style={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        height: 16,
                        backgroundColor: "#f1f5f9",
                        borderRadius: 4,
                      }}
                    />
                    <div
                      style={{
                        width: "90%",
                        height: 16,
                        backgroundColor: "#f1f5f9",
                        borderRadius: 4,
                      }}
                    />
                    <div
                      style={{
                        width: "80%",
                        height: 16,
                        backgroundColor: "#f1f5f9",
                        borderRadius: 4,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scene 2b: Notes (Notion-style) */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: activeTab === 1 ? 1 : 0,
              backgroundColor: "#ffffff",
              display: "flex",
              flexDirection: "column",
              padding: "40px 60px",
              gap: 20,
            }}
          >
            {/* Cover & Icon */}
            <div
              style={{
                width: "100%",
                height: 120,
                background:
                  "linear-gradient(90deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)",
                borderRadius: "12px 12px 0 0",
                marginBottom: -40,
                opacity: 0.5,
              }}
            />
            <div
              style={{
                fontSize: 48,
                marginBottom: 10,
                marginLeft: 20,
                zIndex: 10,
              }}
            >
              📝
            </div>

            <div
              style={{
                fontSize: 32,
                fontWeight: 700,
                color: "#1f2937",
                marginTop: 10,
              }}
            >
              Quantum Physics Study Guide
            </div>

            <div
              style={{
                display: "flex",
                gap: 8,
                fontSize: 14,
                color: "#6b7280",
                marginBottom: 20,
              }}
            >
              <div
                style={{
                  padding: "4px 8px",
                  backgroundColor: "#f3f4f6",
                  borderRadius: 4,
                }}
              >
                Last edited today
              </div>
              <div
                style={{
                  padding: "4px 8px",
                  backgroundColor: "#f3f4f6",
                  borderRadius: 4,
                }}
              >
                Physics
              </div>
            </div>

            {/* Blocks */}
            <div
              style={{
                padding: 16,
                backgroundColor: "#f0fdf4",
                border: "1px solid #bbf7d0",
                borderRadius: 6,
                color: "#166534",
                fontSize: 15,
                display: "flex",
                gap: 10,
                alignItems: "center",
              }}
            >
              <span>💡</span> Don't forget to review the wave function formulas!
            </div>

            <div
              style={{
                marginTop: 10,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div
                  style={{
                    width: 18,
                    height: 18,
                    border: "2px solid #d1d5db",
                    borderRadius: 4,
                  }}
                />
                <div style={{ fontSize: 16, color: "#374151" }}>
                  Review Schrödinger's equation
                </div>
              </div>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div
                  style={{
                    width: 18,
                    height: 18,
                    backgroundColor: "#3b82f6",
                    border: "2px solid #3b82f6",
                    borderRadius: 4,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontSize: 12,
                  }}
                >
                  ✓
                </div>
                <div
                  style={{
                    fontSize: 16,
                    color: "#9ca3af",
                    textDecoration: "line-through",
                  }}
                >
                  Complete practice problems
                </div>
              </div>
            </div>
          </div>

          {/* Scene 2c: AI Chat (ChatGPT-style) */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: activeTab === 2 ? 1 : 0,
              backgroundColor: "#ffffff",
              display: "flex",
            }}
          >
            {/* Sidebar */}
            <div
              style={{
                width: 240,
                backgroundColor: "#f9fafb",
                borderRight: "1px solid #e5e7eb",
                padding: 16,
                display: "flex",
                flexDirection: "column",
                transform: `translateY(${pSidebar.y}px) translateX(${pSidebar.x}px) rotate(${pSidebar.r}deg)`,
                opacity: pSidebar.o,
              }}
            >
              <div
                style={{
                  padding: "10px 16px",
                  backgroundColor: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: 6,
                  fontSize: 14,
                  fontWeight: 500,
                  color: "#374151",
                  marginBottom: 20,
                  boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                }}
              >
                + New Chat
              </div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#9ca3af",
                  marginBottom: 8,
                  paddingLeft: 8,
                }}
              >
                Today
              </div>
              <div
                style={{
                  padding: "8px 12px",
                  backgroundColor: "#e5e7eb",
                  borderRadius: 6,
                  fontSize: 13,
                  color: "#1f2937",
                  marginBottom: 4,
                }}
              >
                Physics Explanation
              </div>
              <div
                style={{
                  padding: "8px 12px",
                  borderRadius: 6,
                  fontSize: 13,
                  color: "#4b5563",
                }}
              >
                Essay brainstorming
              </div>
            </div>

            {/* Main Chat */}
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                position: "relative",
                height: "100%",
              }}
            >
              <div
                style={{
                  flex: 1,
                  padding: 40,
                  display: "flex",
                  flexDirection: "column",
                  gap: 30,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 24,
                    marginTop: 40,
                    transform: `translateY(${pWelcome.y}px) translateX(${pWelcome.x}px) rotate(${pWelcome.r}deg)`,
                    opacity: pWelcome.o,
                  }}
                >
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 32,
                      color: "#030712",
                    }}
                  >
                    <HiSparkles />
                  </div>
                  <div
                    style={{
                      fontSize: 28,
                      fontWeight: 700,
                      color: "#1f2937",
                      textAlign: "center",
                    }}
                  >
                    How can I help you today?
                  </div>
                </div>

                {/* Chat History - User Message */}
                {showUserMessage && (
                  <div
                    style={{
                      alignSelf: "flex-end",
                      backgroundColor: "#f3f4f6",
                      padding: "12px 16px",
                      borderRadius: "12px 12px 0 12px",
                      maxWidth: "80%",
                      fontSize: 15,
                      color: "#1f2937",
                      marginTop: 20,
                      boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                      transform: `translateY(${pUserMsg.y}px) translateX(${pUserMsg.x}px) rotate(${pUserMsg.r}deg)`,
                      opacity: pUserMsg.o,
                    }}
                  >
                    why did it happen?
                  </div>
                )}

                {/* AI Thinking Bubble */}
                {showThinking && (
                  <div
                    style={{
                      alignSelf: "flex-start",
                      display: "flex",
                      gap: 4,
                      padding: "16px 20px",
                      backgroundColor: "#ffffff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "12px 12px 12px 0",
                      marginTop: 10,
                      boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
                    }}
                  >
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        style={{
                          width: 8,
                          height: 8,
                          backgroundColor: "#9ca3af",
                          borderRadius: "50%",
                          animation: `bounce 1.4s infinite ease-in-out both`,
                          animationDelay: `${i * 0.16}s`,
                          opacity: interpolate(
                            frame % 30,
                            [0, 15, 30],
                            [0.3, 1, 0.3], // simple manual pulse if keyframes aren't available
                          ),
                        }}
                      />
                    ))}
                  </div>
                )}

                {/* AI Response */}
                {showAiResponse && (
                  <div
                    style={{
                      alignSelf: "flex-start",
                      padding: "12px 16px",
                      backgroundColor: "#ffffff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "12px 12px 12px 0",
                      maxWidth: "80%",
                      fontSize: 15,
                      color: "#1f2937",
                      marginTop: 10,
                      boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      transform: `scale(${aiResponseScale}) translateY(${pAiMsg.y}px) translateX(${pAiMsg.x}px) rotate(${pAiMsg.r}deg)`,
                      transformOrigin: "bottom left",
                      opacity: pAiMsg.o,
                    }}
                  >
                    nothing ever happens bro, go touch some grass.
                  </div>
                )}
              </div>

              {/* Input Area */}
              <div
                style={{
                  padding: "20px 40px",
                  borderTop: "1px solid #f3f4f6",
                  display: "flex",
                  justifyContent: "center",
                  flexDirection: "column",
                  alignItems: "center",
                  transform: `translateY(${pInput.y}px) translateX(${pInput.x}px) rotate(${pInput.r}deg)`,
                  opacity: pInput.o,
                }}
              >
                <div
                  style={{
                    width: "80%",
                    height: 50,
                    border: `1px solid ${activeBorder}`,
                    borderRadius: 12,
                    padding: 12,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    boxShadow: activeShadow,
                    transition: "border-color 0.2s, box-shadow 0.2s",
                  }}
                >
                  <div
                    style={{
                      color: currentTypedText ? "#1f2937" : "#9ca3af",
                      fontSize: 14,
                    }}
                  >
                    {currentTypedText || "Send a message..."}
                    {frame > 60 && frame % 10 < 5 && (
                      <span
                        style={{
                          borderRight: "2px solid #3b82f6",
                          marginLeft: 2,
                        }}
                      ></span>
                    )}
                  </div>
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      backgroundColor: submitButtonBg,
                      borderRadius: 6,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: submitButtonColor,
                      transition: "background-color 0.2s, color 0.2s",
                    }}
                  >
                    ↑
                  </div>
                </div>
                <div
                  style={{
                    textAlign: "center",
                    fontSize: 11,
                    color: "#9ca3af",
                    marginTop: 8,
                  }}
                >
                  ChatGPT can make mistakes. Consider checking important
                  information.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
