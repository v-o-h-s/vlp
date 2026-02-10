"use client";

import { BiCheckCircle } from "react-icons/bi";
import { BiBulb } from "react-icons/bi";

export default function RecallStep() {
  const quizOptions = [
    { label: "A", text: "Mitochondria", correct: false },
    { label: "B", text: "Endoplasmic Reticulum", correct: true },
    { label: "C", text: "Golgi Apparatus", correct: false },
  ];

  return (
    <>
      <div className="absolute inset-0 opacity-20 bg-linear-to-br from-amber-100 to-indigo-100 blur-3xl" />
      <div className="relative z-10 w-full h-full p-6 md:p-8 flex flex-col items-center justify-center gap-5">
        {/* Two Cards Side by Side */}
        <div className="w-full max-w-md flex gap-3 items-start">
          {/* Flashcard */}
          <div
            className="flex-1 relative"
            style={{ animation: "cardEntrance 0.6s ease-out 0.3s both" }}
          >
            {/* Stacked cards behind */}
            <div className="absolute -bottom-1 left-2 right-2 h-full bg-amber-50/60 rounded-2xl border border-amber-100/50 transform rotate-2" />
            <div className="absolute -bottom-0.5 left-1 right-1 h-full bg-amber-50/40 rounded-2xl border border-amber-100/30 transform -rotate-1" />

            {/* Main Flashcard */}
            <div className="relative bg-white rounded-2xl border border-gray-100 shadow-lg p-5 flex flex-col items-center justify-center text-center min-h-[180px]">
              {/* Top label */}
              <div className="absolute top-3 left-3 flex items-center gap-1">
                <div className="w-4 h-4 rounded bg-amber-100 flex items-center justify-center">
                  <span className="text-[8px] text-amber-600 font-bold">
                    FC
                  </span>
                </div>
                <span className="text-[9px] text-gray-400">3 of 12</span>
              </div>

              <div className="text-amber-400 text-3xl opacity-50 mb-2">❝</div>

              <div className="space-y-2 w-full px-2">
                <div className="h-2 w-3/4 bg-gray-100 rounded-full mx-auto" />
                <div className="h-2 w-1/2 bg-gray-100 rounded-full mx-auto" />
              </div>

              <div
                className="mt-4 text-[9px] text-gray-400 uppercase tracking-wider opacity-0 flex items-center gap-1"
                style={{ animation: "tapHint 2s ease-in-out 1.5s infinite" }}
              >
                <span>Tap to flip</span>
                <span className="inline-block animate-bounce">↕</span>
              </div>

              {/* Flip indicator */}
              <div
                className="absolute inset-0 bg-linear-to-br from-indigo-50 to-blue-50 rounded-2xl flex items-center justify-center opacity-0"
                style={{
                  animation: "flashcardFlip 4s ease-in-out 2s infinite",
                }}
              >
                <div className="space-y-2 text-center px-4">
                  <div className="text-[10px] text-indigo-500 font-semibold mb-2">
                    Answer
                  </div>
                  <div className="h-2 w-28 bg-indigo-200/60 rounded-full mx-auto" />
                  <div className="h-2 w-20 bg-indigo-100/60 rounded-full mx-auto" />
                </div>
              </div>
            </div>
          </div>

          {/* Quiz Card */}
          <div
            className="flex-1 relative"
            style={{ animation: "cardEntrance 0.6s ease-out 0.6s both" }}
          >
            <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-5 flex flex-col min-h-[180px]">
              {/* Question */}
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
                  ?
                </div>
                <div className="flex-1">
                  <div className="h-2 w-full bg-gray-100 rounded-full" />
                  <div className="h-2 w-2/3 bg-gray-50 rounded-full mt-1.5" />
                </div>
              </div>

              {/* Options */}
              <div className="space-y-2 flex-1">
                {quizOptions.map((option, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-2 p-2 rounded-lg border text-[10px] transition-all duration-500 ${
                      option.correct
                        ? "bg-green-50 border-green-200 text-green-700"
                        : "bg-gray-50 border-gray-100 text-gray-400"
                    }`}
                    style={{
                      animation: `optionSlide 0.4s ease-out ${1.0 + i * 0.15}s both`,
                    }}
                  >
                    <span
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-[8px] font-bold shrink-0 ${
                        option.correct
                          ? "border-green-400 bg-green-100 text-green-600"
                          : "border-gray-200 text-gray-300"
                      }`}
                    >
                      {option.label}
                    </span>
                    <span className="truncate">{option.text}</span>
                    {option.correct && (
                      <BiCheckCircle
                        className="text-green-500 ml-auto shrink-0 opacity-0"
                        size={14}
                        style={{ animation: "checkPop 0.3s ease-out 2s both" }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mastery Progress Bar */}
        <div
          className="w-full max-w-md flex items-center gap-3 px-4 py-3 bg-white/80 backdrop-blur-sm rounded-xl border border-gray-100 shadow-md opacity-0"
          style={{ animation: "progressBarIn 0.5s ease-out 2.5s both" }}
        >
          <div className="w-8 h-8 rounded-full bg-linear-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white shadow-sm">
            <BiBulb size={16} />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-semibold text-gray-600">
                Mastery Progress
              </span>
              <span
                className="text-[10px] font-bold text-indigo-600 opacity-0"
                style={{ animation: "counterUp 0.5s ease-out 3s both" }}
              >
                78%
              </span>
            </div>
            <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-linear-to-r from-indigo-500 via-purple-500 to-indigo-600 rounded-full"
                style={{ animation: "masteryFill 1.5s ease-out 3s both" }}
              />
            </div>
          </div>
          {/* Streak Badge */}
          <div
            className="flex items-center gap-1 px-2 py-1 rounded-full bg-amber-50 border border-amber-200 opacity-0"
            style={{ animation: "streakPop 0.3s ease-out 3.8s both" }}
          >
            <span className="text-xs">🔥</span>
            <span className="text-[9px] font-bold text-amber-600">5</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes cardEntrance {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes optionSlide {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes checkPop {
          from {
            opacity: 0;
            transform: scale(0);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes tapHint {
          0%,
          100% {
            opacity: 0.3;
          }
          50% {
            opacity: 1;
          }
        }
        @keyframes flashcardFlip {
          0%,
          35% {
            opacity: 0;
          }
          40%,
          60% {
            opacity: 1;
          }
          65%,
          100% {
            opacity: 0;
          }
        }
        @keyframes progressBarIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes masteryFill {
          from {
            width: 0%;
          }
          to {
            width: 78%;
          }
        }
        @keyframes counterUp {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes streakPop {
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
