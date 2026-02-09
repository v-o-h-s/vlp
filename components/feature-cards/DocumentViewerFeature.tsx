"use client";

import {
  BiBot,
  BiFile,
  BiNote,
  BiChevronLeft,
  BiChevronRight,
} from "react-icons/bi";

interface DocumentViewerFeatureProps {
  gradient?: string;
}

export default function DocumentViewerFeature({
  gradient = "icon-gradient-2",
}: DocumentViewerFeatureProps) {
  return (
    <>
      <div className={`absolute inset-0 opacity-30 ${gradient} blur-3xl`} />
      <div className="relative z-10 w-full h-full p-6 flex flex-col items-center justify-center">
        {/* Main Interface */}
        <div className="w-full max-w-4xl bg-white/40 backdrop-blur-2xl rounded-2xl border border-white/60 shadow-2xl overflow-hidden flex flex-col aspect-[16/9] group">
          {/* Header */}
          <div className="h-10 border-b border-white/20 flex items-center px-4 justify-between bg-white/40">
            <div className="flex gap-2 items-center">
              <div className="w-6 h-6 rounded bg-blue-100 flex items-center justify-center text-blue-500">
                <BiFile size={12} />
              </div>
              <div className="h-2 w-24 bg-gray-500/20 rounded-full" />
            </div>
            <div className="flex gap-1.5 opacity-50">
              <div className="w-2 h-2 rounded-full bg-gray-400" />
              <div className="w-2 h-2 rounded-full bg-gray-400" />
            </div>
          </div>

          <div className="flex flex-1 overflow-hidden relative">
            {/* Left Panel: AI Chat */}
            <div className="w-1/4 min-w-[120px] border-r border-white/20 bg-white/60 flex flex-col p-3 gap-3 transition-all duration-500 hover:bg-white/80">
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-2">
                <BiBot size={14} className="text-violet-500 animate-pulse" />
                <span>AI Assistant</span>
              </div>

              {/* Messages */}
              <div className="space-y-3 flex-1 overflow-hidden flex flex-col justify-end pb-2">
                <div className="flex gap-2 animate-[fadeIn_0.5s_ease-out_0.2s_both]">
                  <div className="bg-white p-2 rounded-lg rounded-tl-none shadow-sm text-[8px] text-gray-400 space-y-1 w-full border border-gray-100/50">
                    <div className="h-1.5 w-full bg-gray-100 rounded-full" />
                    <div className="h-1.5 w-2/3 bg-gray-100 rounded-full" />
                  </div>
                </div>
                <div className="flex gap-2 flex-row-reverse animate-[fadeIn_0.5s_ease-out_0.8s_both]">
                  <div className="bg-violet-500 p-2 rounded-lg rounded-tr-none shadow-sm text-[8px] space-y-1 w-3/4">
                    <div className="h-1.5 w-full bg-white/40 rounded-full" />
                  </div>
                </div>
                {/* Typing Indicator */}
                <div className="flex gap-1 pl-1 pt-1 opacity-0 animate-[fadeIn_0.5s_ease-out_1.5s_both]">
                  <div
                    className="w-1 h-1 bg-violet-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0ms" }}
                  />
                  <div
                    className="w-1 h-1 bg-violet-400 rounded-full animate-bounce"
                    style={{ animationDelay: "150ms" }}
                  />
                  <div
                    className="w-1 h-1 bg-violet-400 rounded-full animate-bounce"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
              </div>

              {/* Input */}
              <div className="h-8 bg-white border border-gray-100 rounded-lg flex items-center px-2 shadow-sm">
                <div className="w-1.5 h-3 bg-gray-200 rounded-full" />
              </div>
            </div>

            {/* Middle Panel: Document View */}
            <div className="flex-1 bg-gray-50/50 p-6 flex flex-col items-center overflow-hidden shadow-inner relative">
              <div className="w-full max-w-[280px] h-full bg-white shadow-md border border-gray-100 rounded-lg p-6 space-y-3 transform scale-[0.98] transition-transform duration-700 group-hover:scale-[1.0] origin-center">
                <div className="h-3 w-3/4 bg-gray-800/10 rounded-full mb-4" />
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                  <div
                    key={i}
                    className={`h-2 rounded-full w-full transition-all duration-1000 ${
                      i === 4
                        ? "bg-yellow-100 w-[95%] animate-[pulse_3s_ease-in-out_infinite]"
                        : "bg-gray-100"
                    }`}
                    style={{
                      width: i === 4 ? "95%" : `${((i * 13 + 7) % 30) + 70}%`,
                      transitionDelay: `${i * 100}ms`,
                    }}
                  />
                ))}

                {/* Floating "AI Analyze" Button on Highlight */}
                <div className="absolute top-[116px] right-8 bg-violet-600 text-white text-[8px] px-2 py-0.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                  Explain
                </div>
              </div>
            </div>

            {/* Right Panel: Notes */}
            <div className="w-1/4 min-w-[120px] border-l border-white/20 bg-amber-50/30 flex flex-col p-3 gap-3 transition-colors hover:bg-amber-50/60">
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-2">
                <BiNote size={14} className="text-amber-500" />
                <span>Notes</span>
              </div>

              <div className="flex-1 bg-white/60 rounded-lg border border-amber-100 p-3 space-y-3 shadow-sm relative overflow-hidden group/notes">
                <div className="h-2 w-1/2 bg-gray-300/50 rounded-full mb-2" />
                <div className="space-y-2">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-1.5 w-full bg-gray-200/50 rounded-full animate-[fadeIn_0.5s_ease-out_both]"
                      style={{ animationDelay: `${2 + i * 0.2}s` }}
                    />
                  ))}
                </div>

                <div className="pt-2 border-t border-dashed border-gray-200 mt-2 opacity-50">
                  <div className="h-1.5 w-full bg-gray-100 rounded-full" />
                </div>

                {/* Pen Icon */}
                <div className="absolute bottom-2 right-2 text-amber-400 opacity-0 group-hover/notes:opacity-100 transition-opacity duration-300">
                  <BiNote />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
