"use client";

import TextSelectionToolBar from "../TextSelectionToolBar";

interface HighlightingFeatureProps {
  gradient?: string;
}

export default function HighlightingFeature({
  gradient = "icon-gradient-3",
}: HighlightingFeatureProps) {
  return (
    <>
      <div className={`absolute inset-0 opacity-30 ${gradient} blur-3xl`} />
      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full p-8 md:p-16">
        {/* Fake Text Content */}
        <div className="bg-white/50 backdrop-blur-sm rounded-xl p-6 mb-8 w-full max-w-sm shadow-sm border border-gray-100/50">
          <div className="space-y-3">
            <div className="h-2.5 bg-gray-200/60 rounded-full w-full"></div>
            <div className="h-2.5 bg-gray-200/60 rounded-full w-[90%]"></div>
            <div className="h-2.5 bg-gray-200/60 rounded-full w-[95%]"></div>
            {/* Selected Line Simulation */}
            <div className="relative">
              <div className="h-2.5 bg-blue-100 rounded-full w-[85%]"></div>
              {/* Floating Toolbar Positioned Above Selection */}
              <div className="absolute -top-14 left-1/2 -translate-x-1/2 z-20">
                <TextSelectionToolBar />
              </div>
            </div>
            <div className="h-2.5 bg-gray-200/60 rounded-full w-[80%]"></div>
          </div>
        </div>
      </div>
    </>
  );
}
