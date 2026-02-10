"use client";

import { useState } from "react";
import { BiLayer, BiCheckCircle } from "react-icons/bi";

interface QuizFeatureProps {
  gradient?: string;
}

export default function QuizFeature({
  gradient = "icon-gradient-4",
}: QuizFeatureProps) {
  const [activeTab, setActiveTab] = useState<"quiz" | "flashcards">("quiz");

  return (
    <>
      <div className={`absolute inset-0 opacity-30 ${gradient} blur-3xl`} />
      <div className="relative z-10 w-full h-full p-8 flex flex-col items-center justify-center gap-6">
        {/* Toggle Switch */}
        <div className="bg-gray-100/50 p-1 rounded-full flex gap-1 shadow-inner backdrop-blur-sm border border-white/50">
          <button
            onClick={() => setActiveTab("quiz")}
            className={`cursor-pointer px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ${activeTab === "quiz" ? "bg-white text-gray-800 shadow-sm scale-105" : "text-gray-400 hover:text-gray-600"}`}
          >
            Quiz
          </button>
          <button
            onClick={() => setActiveTab("flashcards")}
            className={`cursor-pointer px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ${activeTab === "flashcards" ? "bg-white text-gray-800 shadow-sm scale-105" : "text-gray-400 hover:text-gray-600"}`}
          >
            Flashcards
          </button>
        </div>

        {/* Content Container */}
        <div className="relative w-full max-w-xs aspect-4/5 flex items-center justify-center">
          {/* Animated Transition Wrapper */}
          <div className="relative w-full h-full transition-all duration-500">
            {/* QUIZ MODE UI */}
            <div
              className={`absolute inset-0 transition-opacity duration-500 ${activeTab === "quiz" ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"}`}
            >
              {/* Stacked Cards Effect */}
              <div className="absolute top-0 w-[90%] left-[5%] h-[90%] bg-blue-50/50 rounded-2xl transform rotate-3 border border-white/50 shadow-sm" />
              <div className="absolute top-2 w-[95%] left-[2.5%] h-[95%] bg-indigo-50/60 rounded-2xl transform -rotate-2 border border-white/60 shadow-md" />

              {/* Main Quiz Card */}
              <div className="relative w-full h-full bg-white rounded-3xl border border-gray-100 shadow-xl flex flex-col p-6 items-center text-center justify-between hover:scale-[1.02] transition-transform duration-300">
                <div className="w-12 h-12 bg-linear-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg ring-4 ring-indigo-50">
                  ?
                </div>

                <div className="space-y-3 w-full">
                  <div className="h-4 w-3/4 bg-gray-100 rounded-full mx-auto animate-pulse" />
                  <div className="h-3 w-1/2 bg-gray-50 rounded-full mx-auto" />
                </div>

                <div className="grid grid-cols-1 gap-2 w-full">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className={`p-2 rounded-lg border text-[10px] text-left px-3 transition-colors ${i === 2 ? "bg-green-50 border-green-200 text-green-700" : "bg-gray-50 border-gray-100 text-gray-400"}`}
                    >
                      {i === 2 && (
                        <BiCheckCircle className="inline mr-1 mb-0.5" />
                      )}
                      Option {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* FLASHCARD MODE UI */}
            <div
              className={`absolute inset-0 transition-opacity duration-500 ${activeTab === "flashcards" ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"}`}
            >
              {/* Stacked Cards Effect */}
              <div className="absolute top-2 w-[92%] left-[4%] h-[90%] bg-amber-50 rounded-2xl transform -rotate-3 border border-amber-100 shadow-sm" />

              {/* Main Flashcard */}
              <div className="relative w-full h-full bg-white rounded-3xl border border-gray-100 shadow-xl flex flex-col items-center justify-center p-8 text-center hover:rotate-y-180 transition-transform duration-700 perspective-1000 group">
                {/* Front Content */}
                <div className="flex flex-col items-center gap-4">
                  <div className="text-amber-400 font-serif italic text-4xl opacity-50">
                    ❝
                  </div>
                  <div className="space-y-3 w-full">
                    <div className="h-3 w-28 bg-gray-100 rounded-full mx-auto" />
                    <div className="h-3 w-20 bg-gray-100 rounded-full mx-auto" />
                    <div className="h-3 w-24 bg-gray-100 rounded-full mx-auto" />
                  </div>
                  <span className="text-[10px] text-gray-400 mt-4 uppercase tracking-widest font-medium">
                    Tap to flip
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
