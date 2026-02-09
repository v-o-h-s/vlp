"use client";

import { SiGoogleclassroom, SiMoodle, SiCanvas } from "react-icons/si";
import { FaChalkboard } from "react-icons/fa";
import { BiPlus } from "react-icons/bi";

interface LMSFeatureProps {
  gradient?: string;
}

export default function LMSFeature({
  gradient = "icon-gradient-1",
}: LMSFeatureProps) {
  const lmsList = [
    {
      name: "Google Classroom",
      icon: SiGoogleclassroom,
      color: "text-green-600",
      bg: "bg-green-100",
    },
    { name: "Canvas", icon: SiCanvas, color: "text-red-600", bg: "bg-red-100" },
    {
      name: "Moodle",
      icon: SiMoodle,
      color: "text-orange-600",
      bg: "bg-orange-100",
    },
    {
      name: "Blackboard",
      icon: FaChalkboard,
      color: "text-gray-800",
      bg: "bg-gray-200",
    },
  ];

  return (
    <>
      <div className={`absolute inset-0 opacity-30 ${gradient} blur-3xl`} />
      <div className="relative z-10 w-full h-full p-8 flex items-center justify-center">
        {/* Import Interface */}
        <div className="w-full max-w-sm bg-white/60 backdrop-blur-xl rounded-2xl border border-white/60 shadow-xl p-6 space-y-4">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-semibold text-gray-700">
              Import from LMS
            </span>
            <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 hover:bg-blue-100 cursor-pointer transition-colors">
              <BiPlus size={16} />
            </div>
          </div>

          <div className="grid gap-3">
            {lmsList.map((lms, index) => {
              const Icon = lms.icon;
              return (
                <div
                  key={index}
                  className="group flex items-center gap-4 p-3 rounded-xl bg-white border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all duration-300 cursor-pointer"
                  style={{
                    animation: `slideIn 0.5s ease-out ${index * 0.1}s backwards`,
                  }}
                >
                  <div
                    className={`w-10 h-10 rounded-full ${lms.bg} flex items-center justify-center ${lms.color} shadow-sm group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon size={20} />
                  </div>

                  <div className="flex-1">
                    <div className="text-xs font-medium text-gray-800 group-hover:text-primary transition-colors">
                      {lms.name}
                    </div>
                    <div className="h-1.5 w-16 bg-gray-100 rounded-full mt-1.5 group-hover:bg-gray-200 transition-colors" />
                  </div>

                  <div
                    className={`w-2 h-2 rounded-full ${index < 2 ? "bg-green-400" : "bg-gray-300"} ring-2 ring-white shadow-sm`}
                  />
                </div>
              );
            })}
          </div>

          {/* Sync Status */}
          <div className="mt-2 pt-3 border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-400">
            <span>Last synced: Just now</span>
            <div className="animate-spin duration-[3000ms]">
              <svg
                className="w-3 h-3 text-blue-400"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 4v4m0 0l-2-2m2 2l2-2m0 16v-4m0 0l2 2m-2-2l-2 2"
                  opacity="0.4"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="opacity-25"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}
