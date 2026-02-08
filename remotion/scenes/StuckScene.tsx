import React from "react";
import {
    AbsoluteFill,
    interpolate,
    spring,
    useCurrentFrame,
    useVideoConfig,
    Easing,
} from "remotion";

export const StuckScene: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const text = "Stuck with a basic viewer?";
    const words = text.split(" ");

    // Drastic horizontal drift (45 frames = 1.5 seconds)
    const drift = interpolate(frame, [0, 45], [0, -1000], {
        easing: Easing.out(Easing.quad),
        extrapolateRight: "clamp",
    });
    // Continuous leftward drift while text appears
    const textMoveX = interpolate(frame, [0, 35], [100, 0], {
        easing: Easing.out(Easing.quad),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Zoom out happens as an "exit" after words are fully settled
    const textScale = interpolate(frame, [35, 45], [1, 0.7], {
        easing: Easing.in(Easing.quad),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    

    // Wave configuration
    const waveCount = 8;

    return (
        <AbsoluteFill
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#030712",
                overflow: "hidden",
            }}
        >
            {/* Sun at Top Right - Deep Dark Ink Glow */}
            <div
                style={{
                    position: "absolute",
                    top: "-1000px",
                    right: "-600px",
                    width: "1600px",
                    height: "1600px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(30, 58, 138, 0.5) 0%, rgba(30, 58, 138, 0.4) 10%, rgba(30, 58, 138, 0.3) 20%, rgba(30, 58, 138, 0.2) 35%, rgba(30, 58, 138, 0.15) 50%, rgba(30, 58, 138, 0.1) 70%, transparent 90%)",
                    filter: "blur(80px)",
                    zIndex: 1,
                    transform: `translateX(${drift}px)`,
                }}
            />

            {/* Pulsing Waves from Sun */}
            {[...Array(waveCount)].map((_, i) => {
                const waveFrame = (frame - i * 20) % 100;
                const waveScale = interpolate(waveFrame, [0, 100], [0.2, 5], {
                    extrapolateRight: "clamp",
                });
                const waveOpacity = interpolate(waveFrame, [0, 30, 100], [0, 0.2, 0], {
                    extrapolateRight: "clamp",
                });

                return (
                    <div
                        key={i}
                        style={{
                            position: "absolute",
                            top: "0px",
                            right: "0px",
                            width: "1px",
                            height: "10px",
                            borderRadius: "50%",
                            boxShadow: `0 0 100px 2px rgba(30, 58, 138, 0.4)`,
                            transform: `translateX(${drift}px) scale(${waveScale * 200}) translate(50%, -50%)`,
                            opacity: waveOpacity,
                            zIndex: 0,

                        }}
                    />
                );
            })}

            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    gap: "0.4em",
                    fontSize: 130,
                    lineHeight: 1.1,
                    fontWeight: 900,
                    color: "white",
                    fontFamily: "Outfit, GeistSans, sans-serif",
                    textAlign: "center",
                    textShadow: "0 10px 40px rgba(0, 0, 0, 0.5)",
                    maxWidth: "90%",
                    transform: `translateX(${textMoveX}px) scale(${textScale})`,
                }}
            >
                {words.map((word, i) => {
                    const isBasic = word.toLowerCase().includes("basic");
                    const delay = i * 2.5; // Even faster entrance for 2s duration

                    const wordProgress = spring({
                        frame: frame - delay,
                        fps,
                        config: {
                            stiffness: 80,
                            damping: 12,
                            mass: 0.8,
                        },
                    });

                    const translateY = interpolate(wordProgress, [0, 1], [60, 0]);
                    const wordOpacity = interpolate(wordProgress, [0, 1], [0, 1]);

                    return (
                        <span
                            key={i}
                            style={{
                                display: "inline-block",
                                opacity: wordOpacity,
                                transform: `translateY(${translateY}px)`,
                                filter: `blur(${interpolate(wordProgress, [0, 1], [10, 0])}px)`,
                                color: isBasic ? "#3b82f6" : "white",
                            }}
                        >
                            {word}
                        </span>
                    );
                })}
            </div>
        </AbsoluteFill>
    );
};
