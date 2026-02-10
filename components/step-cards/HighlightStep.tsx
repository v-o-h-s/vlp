"use client";

import { BiHighlight, BiCopy, BiNote, BiBot, BiTag } from "react-icons/bi";
import { HiSparkles } from "react-icons/hi";

export default function HighlightStep() {
  const textLines = [
    { w: "92%", highlighted: false },
    { w: "88%", highlighted: false },
    { w: "95%", highlighted: false },
    { w: "75%", highlighted: true },
    { w: "85%", highlighted: false },
    { w: "90%", highlighted: false },
    { w: "70%", highlighted: false },
    { w: "80%", highlighted: false },
  ];

  const toolbarActions = [
    { icon: BiCopy, label: "Copy", color: "text-gray-500" },
    { icon: BiHighlight, label: "Highlight", color: "text-yellow-500" },
    { icon: BiTag, label: "Tag", color: "text-blue-500" },
    { icon: BiNote, label: "Note", color: "text-amber-500" },
    { icon: BiBot, label: "Ask AI", color: "text-violet-500" },
  ];

  return (
    <>
      <div className="absolute inset-0 opacity-20 bg-linear-to-br from-yellow-100 to-indigo-100 blur-3xl" />
      <div className="relative z-10 w-full h-full p-6 md:p-8 flex flex-col items-center justify-center gap-4">
        {/* Document Card */}
        <div
          className="w-full max-w-sm bg-white/70 backdrop-blur-xl rounded-2xl border border-white/60 shadow-xl overflow-hidden"
          style={{ animation: "stepFadeIn 0.6s ease-out both" }}
        >
          {/* Document Header */}
          <div className="h-10 bg-white/50 border-b border-gray-100 flex items-center px-4 gap-3">
            <div className="w-5 h-5 rounded bg-blue-100 flex items-center justify-center">
              <div className="w-2 h-3 border border-blue-400 rounded-sm" />
            </div>
            <div className="h-2 w-24 bg-gray-200/60 rounded-full" />
            <div className="ml-auto text-[9px] text-gray-400">Page 12</div>
          </div>

          {/* Document Body */}
          <div className="p-6 space-y-3 relative">
            {/* Heading skeleton */}
            <div className="h-3 w-2/3 bg-gray-300/40 rounded-full mb-4" />

            {/* Text lines with highlight animation */}
            {textLines.map((line, i) => (
              <div key={i} className="relative">
                <div
                  className={`h-2.5 rounded-full transition-all duration-500 ${
                    line.highlighted ? "bg-gray-200/60" : "bg-gray-200/40"
                  }`}
                  style={{ width: line.w }}
                />
                {/* Highlight sweep overlay */}
                {line.highlighted && (
                  <div
                    className="absolute inset-0 h-2.5 rounded-full bg-yellow-200/80 overflow-hidden"
                    style={{
                      width: line.w,
                      animation: "highlightSweep 0.8s ease-out 0.8s both",
                    }}
                  >
                    {/* Selection handles */}
                    <div
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 bg-blue-500 rounded-full opacity-0"
                      style={{ animation: "handlePop 0.3s ease-out 1.6s both" }}
                    />
                    <div
                      className="absolute right-0 top-1/2 -translate-y-1/2 w-0.5 h-4 bg-blue-500 rounded-full opacity-0"
                      style={{ animation: "handlePop 0.3s ease-out 1.6s both" }}
                    />
                  </div>
                )}

                {/* Floating Toolbar - Appears above highlighted line */}
                {line.highlighted && (
                  <div
                    className="absolute -top-12 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 bg-white/95 backdrop-blur-md rounded-full p-1 shadow-xl border border-gray-100 opacity-0"
                    style={{
                      animation: "toolbarAppear 0.4s ease-out 1.8s both",
                    }}
                  >
                    {toolbarActions.map((action, j) => {
                      const Icon = action.icon;
                      return (
                        <div
                          key={j}
                          className={`w-7 h-7 rounded-full flex items-center justify-center ${action.color} hover:bg-gray-100 transition-colors cursor-pointer`}
                          style={{
                            animation: `toolbarItemPop 0.2s ease-out ${2.0 + j * 0.08}s both`,
                          }}
                        >
                          <Icon size={14} />
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* AI Response Bubble */}
        <div
          className="flex items-start gap-3 w-full max-w-sm opacity-0"
          style={{ animation: "aiBubbleIn 0.5s ease-out 2.8s both" }}
        >
          <div className="w-8 h-8 rounded-full bg-linear-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white shadow-md shrink-0">
            <HiSparkles size={14} />
          </div>
          <div className="flex-1 bg-white/80 backdrop-blur-sm rounded-2xl rounded-tl-none p-3 shadow-md border border-gray-100">
            <p className="text-[10px] text-gray-500 font-medium mb-1">
              AI Explanation
            </p>
            <div className="space-y-1.5">
              <div className="h-1.5 w-full bg-violet-100 rounded-full" />
              <div className="h-1.5 w-4/5 bg-violet-50 rounded-full" />
              <div className="h-1.5 w-3/5 bg-violet-50 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes stepFadeIn {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes highlightSweep {
          from {
            clip-path: inset(0 100% 0 0);
          }
          to {
            clip-path: inset(0 0 0 0);
          }
        }
        @keyframes handlePop {
          from {
            opacity: 0;
            transform: translateY(-50%) scaleY(0);
          }
          to {
            opacity: 1;
            transform: translateY(-50%) scaleY(1);
          }
        }
        @keyframes toolbarAppear {
          from {
            opacity: 0;
            transform: translate(-50%, 8px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0) scale(1);
          }
        }
        @keyframes toolbarItemPop {
          from {
            opacity: 0;
            transform: scale(0);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes aiBubbleIn {
          from {
            opacity: 0;
            transform: translateY(10px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </>
  );
}
