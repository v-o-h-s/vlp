"use client";

import { BiFile, BiCheckCircle } from "react-icons/bi";
import { HiSparkles } from "react-icons/hi";
import { BiLayer } from "react-icons/bi";

export default function SummarizeStep() {
  const summaryPoints = [
    { text: "Core argument identified", icon: "💡" },
    { text: "Key formulas extracted", icon: "📐" },
    { text: "Important definitions noted", icon: "📝" },
    { text: "Cross-references mapped", icon: "🔗" },
  ];

  return (
    <>
      <div className="absolute inset-0 opacity-20 bg-linear-to-br from-cyan-100 to-indigo-100 blur-3xl" />
      <div className="relative z-10 w-full h-full p-6 md:p-8 flex items-center justify-center">
        <div className="w-full max-w-md flex flex-col items-center gap-5">
          {/* Two-Panel Layout: Document → Summary */}
          <div className="w-full flex gap-3 items-stretch">
            {/* Left: Original Document (fading away) */}
            <div
              className="flex-1 bg-white/50 backdrop-blur-sm rounded-xl border border-gray-100 p-4 shadow-sm relative overflow-hidden"
              style={{ animation: "docFadeOut 2s ease-in-out 1s both" }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-4 h-4 rounded bg-red-100 flex items-center justify-center">
                  <BiFile className="text-red-400" size={10} />
                </div>
                <div className="h-1.5 w-14 bg-gray-200/60 rounded-full" />
              </div>
              <div className="space-y-2">
                {[88, 92, 75, 95, 82, 90, 70, 85, 72, 88, 65, 80].map(
                  (w, i) => (
                    <div
                      key={i}
                      className="h-1.5 bg-gray-200/50 rounded-full"
                      style={{ width: `${w}%` }}
                    />
                  ),
                )}
              </div>
              <div className="absolute bottom-2 right-2 text-[8px] text-gray-300">
                24 pages
              </div>
            </div>

            {/* Arrow / AI Processing Indicator */}
            <div className="flex flex-col items-center justify-center gap-2 py-4">
              <div
                className="w-10 h-10 rounded-full bg-linear-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white shadow-lg"
                style={{ animation: "aiSpin 3s linear infinite" }}
              >
                <HiSparkles size={18} />
              </div>
              <div className="flex flex-col gap-1 items-center">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-0.5 h-2 bg-indigo-300 rounded-full opacity-0"
                    style={{
                      animation: `dotTrail 1.5s ease-in-out ${i * 0.2}s infinite`,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Right: Generated Summary */}
            <div
              className="flex-1 bg-white/70 backdrop-blur-xl rounded-xl border border-indigo-100 p-4 shadow-md relative overflow-hidden opacity-0"
              style={{ animation: "summaryAppear 0.6s ease-out 1.5s both" }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-4 h-4 rounded bg-indigo-100 flex items-center justify-center">
                  <BiLayer className="text-indigo-500" size={10} />
                </div>
                <span className="text-[10px] font-semibold text-indigo-600">
                  Summary
                </span>
              </div>

              <div className="space-y-2">
                {/* Summary skeleton lines - shorter, more structured */}
                {[
                  { w: "90%", important: true },
                  { w: "70%", important: false },
                  { w: "85%", important: true },
                  { w: "60%", important: false },
                  { w: "75%", important: false },
                ].map((line, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    {line.important && (
                      <div className="w-1 h-1 rounded-full bg-indigo-400 shrink-0" />
                    )}
                    <div
                      className={`h-1.5 rounded-full ${
                        line.important ? "bg-indigo-200/80" : "bg-gray-200/50"
                      }`}
                      style={{
                        width: line.w,
                        animation: `lineReveal 0.4s ease-out ${1.8 + i * 0.15}s both`,
                      }}
                    />
                  </div>
                ))}
              </div>

              <div className="absolute bottom-2 right-2 text-[8px] text-indigo-400">
                2 min read
              </div>
            </div>
          </div>

          {/* Key Insights Cards */}
          <div className="w-full grid grid-cols-2 gap-2">
            {summaryPoints.map((point, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-3 py-2 bg-white/80 backdrop-blur-sm rounded-lg border border-gray-100 shadow-sm opacity-0"
                style={{
                  animation: `insightPop 0.4s ease-out ${2.5 + i * 0.15}s both`,
                }}
              >
                <span className="text-sm">{point.icon}</span>
                <span className="text-[10px] text-gray-600 font-medium">
                  {point.text}
                </span>
                <BiCheckCircle
                  className="text-green-500 ml-auto shrink-0 opacity-0"
                  size={12}
                  style={{
                    animation: `checkFadeIn 0.3s ease-out ${3.0 + i * 0.15}s both`,
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes docFadeOut {
          0% {
            opacity: 1;
            transform: scale(1);
          }
          100% {
            opacity: 0.4;
            transform: scale(0.96);
          }
        }
        @keyframes aiSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @keyframes dotTrail {
          0%,
          100% {
            opacity: 0;
            transform: translateY(-4px);
          }
          50% {
            opacity: 1;
            transform: translateY(4px);
          }
        }
        @keyframes summaryAppear {
          from {
            opacity: 0;
            transform: translateX(10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes lineReveal {
          from {
            width: 0%;
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes insightPop {
          from {
            opacity: 0;
            transform: translateY(8px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes checkFadeIn {
          from {
            opacity: 0;
            transform: scale(0);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </>
  );
}
