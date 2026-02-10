"use client";

import { BiCloudUpload, BiFile, BiCheck, BiFolder } from "react-icons/bi";
import { SiGoogleclassroom } from "react-icons/si";

export default function UploadStep() {
  const files = [
    {
      name: "Lecture Notes",
      ext: "PDF",
      color: "text-red-500",
      bg: "bg-red-50",
      size: "2.4 MB",
    },
    {
      name: "Chapter 5",
      ext: "PDF",
      color: "text-blue-500",
      bg: "bg-blue-50",
      size: "1.8 MB",
    },
    {
      name: "Lab Report",
      ext: "DOCX",
      color: "text-indigo-500",
      bg: "bg-indigo-50",
      size: "890 KB",
    },
  ];

  return (
    <>
      <div className="absolute inset-0 opacity-20 bg-linear-to-br from-indigo-200 to-blue-100 blur-3xl" />
      <div className="relative z-10 w-full h-full p-6 md:p-8 flex flex-col items-center justify-center gap-4">
        {/* Drop Zone */}
        <div
          className="w-full max-w-sm bg-white/60 backdrop-blur-xl rounded-2xl border-2 border-dashed border-indigo-200 shadow-xl p-6 flex flex-col items-center gap-4 relative overflow-hidden"
          style={{ animation: "stepFadeIn 0.6s ease-out both" }}
        >
          {/* Animated pulse ring behind icon */}
          <div className="relative">
            <div className="absolute inset-0 w-16 h-16 rounded-full bg-indigo-100 animate-ping opacity-20" />
            <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white shadow-lg relative z-10">
              <BiCloudUpload
                size={32}
                className="animate-bounce"
                style={{ animationDuration: "2s" }}
              />
            </div>
          </div>

          <div className="text-center">
            <p className="text-sm font-semibold text-gray-700">
              Drop files here
            </p>
            <p className="text-[10px] text-gray-400 mt-0.5">
              or click to browse
            </p>
          </div>

          {/* Animated File List */}
          <div className="w-full space-y-2 mt-2">
            {files.map((file, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-gray-100 shadow-sm group"
                style={{
                  animation: `fileSlideIn 0.5s ease-out ${0.3 + i * 0.2}s both`,
                }}
              >
                <div
                  className={`w-9 h-9 rounded-lg ${file.bg} flex items-center justify-center ${file.color} shadow-sm`}
                >
                  <BiFile size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-gray-700 truncate">
                      {file.name}
                    </span>
                    <span className="text-[9px] text-gray-400 ml-2 shrink-0">
                      {file.size}
                    </span>
                  </div>
                  {/* Progress Bar */}
                  <div className="h-1 w-full bg-gray-100 rounded-full mt-1.5 overflow-hidden">
                    <div
                      className="h-full bg-linear-to-r from-indigo-500 to-blue-500 rounded-full"
                      style={{
                        animation: `progressFill 1.2s ease-out ${0.8 + i * 0.3}s both`,
                      }}
                    />
                  </div>
                </div>
                {/* Checkmark that appears after progress */}
                <div
                  className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center opacity-0"
                  style={{
                    animation: `checkPop 0.3s ease-out ${2 + i * 0.3}s both`,
                  }}
                >
                  <BiCheck className="text-green-600" size={14} />
                </div>
              </div>
            ))}
          </div>

          {/* Folder destination */}
          <div
            className="w-full flex items-center gap-2 p-2 rounded-lg bg-indigo-50/50 border border-indigo-100/50 opacity-0"
            style={{ animation: "stepFadeIn 0.5s ease-out 2.5s both" }}
          >
            <BiFolder className="text-indigo-500" size={16} />
            <span className="text-[10px] text-indigo-600 font-medium">
              Saved to: My Documents
            </span>
          </div>
        </div>

        {/* LMS Badge - Slides in from right */}
        <div
          className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-gray-100 shadow-md opacity-0"
          style={{ animation: "lmsBadgeIn 0.6s ease-out 1.5s both" }}
        >
          <SiGoogleclassroom className="text-green-600" size={16} />
          <span className="text-[11px] font-medium text-gray-600">
            Auto-synced from Google Classroom
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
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
        @keyframes fileSlideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes progressFill {
          from {
            width: 0%;
          }
          to {
            width: 100%;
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
        @keyframes lmsBadgeIn {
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
