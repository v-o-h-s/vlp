import React from "react";
import {
    AbsoluteFill,
    interpolate,
    spring,
    useCurrentFrame,
    useVideoConfig,
    Easing,
} from "remotion";
import { Cursor } from "../components/Cursor";

export const BrowserScene: React.FC = () => {
    const frame = useCurrentFrame();
    const { width, height, fps } = useVideoConfig();

    // Scene entrance animation
    const panelScale = interpolate(frame, [0, 15], [0.95, 1], {
        easing: Easing.out(Easing.quad),
        extrapolateRight: "clamp",
    });
    
    const panelOpacity = interpolate(frame, [0, 10], [0, 1], {
        extrapolateRight: "clamp",
    });

    // Cursor Movement logic
    // We want the cursor to move between tabs
    const cursorX = interpolate(
        frame,
        [0, 35, 45, 75, 85, 115],
        [width / 2, width / 2 - 100, width / 2 - 100, width / 2, width / 2, width / 2 + 100],
        { easing: Easing.inOut(Easing.quad), extrapolateRight: "clamp" }
    );

    const cursorY = interpolate(
        frame,
        [0, 35, 45, 115],
        [height / 2, height / 2 - 300, height / 2 - 300, height / 2 - 300],
        { easing: Easing.inOut(Easing.quad), extrapolateRight: "clamp" }
    );

    const isClicking = (frame >= 35 && frame <= 40) || (frame >= 75 && frame <= 80);

    // Tab switching logic (Total duration: 4 seconds = 120 frames at 30fps)
    // 0-40: Document Viewer (Start)
    // 40-80: ChatGPT
    // 80-120: Notion
    const activeTab = frame < 40 ? 0 : frame < 80 ? 1 : 2;

    const tabs = ["Document Viewer", "ChatGPT", "Notion"];

    return (
        <AbsoluteFill
            style={{
                backgroundColor: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 40,
            }}
        >
            {/* Browser Window */}
            <div
                style={{
                    width: "85%",
                    height: "80%",
                    backgroundColor: "#171717",
                    borderRadius: 24,
                    border: "1px solid rgba(0, 0, 0, 0.1)",
                    boxShadow: "0 40px 100px -20px rgba(0, 0, 0, 0.3)",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    zIndex: 1,
                    transform: `scale(${panelScale})`,
                    opacity: panelOpacity,
                }}
            >
                {/* Header / Tabs */}
                <div
                    style={{
                        height: 60,
                        backgroundColor: "#262626",
                        display: "flex",
                        alignItems: "center",
                        padding: "0 20px",
                        gap: 12,
                        borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
                    }}
                >
                    {/* Window Controls */}
                    <div style={{ display: "flex", gap: 8, marginRight: 20 }}>
                        <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#ff5f56" }} />
                        <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#ffbd2e" }} />
                        <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#27c93f" }} />
                    </div>

                    {/* Tabs */}
                    {tabs.map((tab, i) => (
                        <div
                            key={tab}
                            style={{
                                padding: "8px 20px",
                                borderRadius: "8px 8px 0 0",
                                backgroundColor: activeTab === i ? "#171717" : "transparent",
                                color: activeTab === i ? "white" : "#a3a3a3",
                                fontSize: 16,
                                fontWeight: 500,
                                transform: `translateY(${activeTab === i ? "2px" : "0px"})`,
                                border: activeTab === i ? "1px solid rgba(255, 255, 255, 0.1)" : "none",
                                borderBottom: activeTab === i ? "2px solid #171717" : "none",
                                transition: "all 0.2s ease",
                                fontFamily: "Outfit, sans-serif",
                            }}
                        >
                            {tab}
                        </div>
                    ))}
                </div>

                {/* Content Area */}
                <div style={{ flex: 1, position: "relative", backgroundColor: "#0f0f0f" }}>
                    {/* Scene 2a: Document Viewer */}
                    <div style={{ 
                        position: "absolute", 
                        inset: 0, 
                        opacity: activeTab === 0 ? 1 : 0,
                        display: "flex", 
                        flexDirection: "column",
                        padding: 40,
                        gap: 20
                    }}>
                         <div style={{ width: "60%", height: 30, backgroundColor: "#333", borderRadius: 4 }} />
                         <div style={{ width: "90%", height: 20, backgroundColor: "#222", borderRadius: 4 }} />
                         <div style={{ width: "85%", height: 20, backgroundColor: "#222", borderRadius: 4 }} />
                         <div style={{ width: "40%", height: 20, backgroundColor: "#222", borderRadius: 4 }} />
                         <div style={{ marginTop: 40, width: "100%", flex: 1, backgroundColor: "rgba(59, 130, 246, 0.05)", borderRadius: 12, border: "1px dashed rgba(59, 130, 246, 0.2)" }} />
                    </div>

                    {/* Scene 2b: ChatGPT */}
                    <div style={{ 
                        position: "absolute", 
                        inset: 0, 
                        opacity: activeTab === 1 ? 1 : 0,
                        backgroundColor: "#050505",
                        display: "flex", 
                        flexDirection: "column",
                        padding: 40,
                        gap: 20
                    }}>
                         <div style={{ alignSelf: "flex-end", padding: "12px 20px", backgroundColor: "#262626", borderRadius: 20, color: "#ccc", maxWidth: "70%" }}>
                             Explain this document to me please.
                         </div>
                         <div style={{ alignSelf: "flex-start", display: "flex", gap: 15, width: "80%" }}>
                             <div style={{ width: 32, height: 32, borderRadius: 4, backgroundColor: "#10a37f" }} />
                             <div style={{ flex: 1, height: 100, backgroundColor: "#1a1a1a", borderRadius: 8 }} />
                         </div>
                    </div>

                    {/* Scene 2c: Notion */}
                    <div style={{ 
                        position: "absolute", 
                        inset: 0, 
                        opacity: activeTab === 2 ? 1 : 0,
                        backgroundColor: "#ffffff",
                        display: "flex", 
                        flexDirection: "column",
                        padding: 60,
                        gap: 15
                    }}>
                         <div style={{ fontSize: 40, fontWeight: "bold", color: "black", marginBottom: 20, fontFamily: "serif" }}>Untitled Document</div>
                         <div style={{ width: "100%", height: 2, backgroundColor: "#eee" }} />
                         <div style={{ width: "100%", height: 20, backgroundColor: "#f5f5f5", borderRadius: 2 }} />
                         <div style={{ width: "90%", height: 20, backgroundColor: "#f5f5f5", borderRadius: 2 }} />
                         <div style={{ width: "95%", height: 20, backgroundColor: "#f5f5f5", borderRadius: 2 }} />
                    </div>
                </div>
            </div>

            {/* Cinematic Cursor */}
            <Cursor 
                x={cursorX} 
                y={cursorY} 
                isClicking={isClicking}
                color="#3b82f6"
            />
        </AbsoluteFill>
    );
};
