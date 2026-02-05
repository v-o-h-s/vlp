import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";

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
    [0, 15, 33, 50, 60],
    [0, -5, -5, 5, 8], // Lean left on clicks, right on expanding content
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

  const tabs = ["Documents", "Notes", "AI Chat"];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: "30%",
        perspective: "1200px", // Enable 3D space
      }}
    >
      {/* Status Text */}

      {/* Browser Window */}
      <div
        style={{
          width: "85%",
          height: "90%",
          backgroundColor: "#ffffff",
          borderRadius: 24,
          border: "1px solid rgba(0, 0, 0, 0.1)",
          boxShadow: "0 40px 100px -20px rgba(0, 0, 0, 0.15)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          zIndex: 1,
          transform: `scale(${panelScale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          opacity: panelOpacity,
          maskImage: "linear-gradient(to bottom, black 70%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 70%, transparent 100%)",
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
            borderBottom: "1px solid rgba(0, 0, 0, 0.06)",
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
                {/* User */}
                <div
                  style={{
                    alignSelf: "flex-end",
                    display: "flex",
                    gap: 12,
                    maxWidth: "80%",
                  }}
                >
                  <div
                    style={{
                      padding: "16px 20px",
                      backgroundColor: "#f3f4f6",
                      borderRadius: "20px 20px 4px 20px",
                      color: "#1f2937",
                      fontSize: 16,
                      lineHeight: 1.5,
                    }}
                  >
                    Can you explain the Heisenberg Uncertainty Principle simply?
                  </div>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      backgroundColor: "#dbeafe",
                    }}
                  />
                </div>

                {/* AI */}
                <div
                  style={{
                    alignSelf: "flex-start",
                    display: "flex",
                    gap: 12,
                    maxWidth: "80%",
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 6,
                      backgroundColor: "#10a37f",
                    }}
                  />
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: "#1f2937",
                      }}
                    >
                      ChatGPT
                    </div>
                    <div
                      style={{
                        color: "#374151",
                        fontSize: 16,
                        lineHeight: 1.6,
                      }}
                    >
                      Sure! Imagine you're taking a photo of a moving car.
                      <br />
                      <br />
                      If you use a fast shutter speed, you freeze the car's
                      position perfectly (you know <b>where</b> it is), but it
                      looks like it's standing still (you lose info on its{" "}
                      <b>speed</b>).
                    </div>
                    <div
                      style={{
                        width: "90%",
                        height: 12,
                        backgroundColor: "#f3f4f6",
                        borderRadius: 2,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Input Area */}
              <div
                style={{ padding: "20px 40px", borderTop: "1px solid #f3f4f6" }}
              >
                <div
                  style={{
                    width: "100%",
                    height: 50,
                    border: "1px solid #e5e7eb",
                    borderRadius: 12,
                    padding: 12,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.02)",
                  }}
                >
                  <div style={{ color: "#9ca3af", fontSize: 14 }}>
                    Send a message...
                  </div>
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      backgroundColor: "#e5e7eb",
                      borderRadius: 6,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#6b7280",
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
