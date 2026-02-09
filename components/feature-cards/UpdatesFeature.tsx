"use client";

import { BiCheckCircle, BiMessageRoundedDetail } from "react-icons/bi";
import { BsStars } from "react-icons/bs";

interface UpdatesFeatureProps {
  gradient?: string;
}

export default function UpdatesFeature({
  gradient = "icon-gradient-2",
}: UpdatesFeatureProps) {
  const updates = [
    {
      title: "AI Summary V2",
      type: "New",
      color: "text-blue-600 bg-blue-100",
      icon: BsStars,
    },
    {
      title: "Performance Boost",
      type: "Improved",
      color: "text-green-600 bg-green-100",
      icon: BiCheckCircle,
    },
    {
      title: "Live Support 24/7",
      type: "Active",
      color: "text-purple-600 bg-purple-100",
      icon: BiMessageRoundedDetail,
    },
  ];

  return (
    <>
      <div className={`absolute inset-0 opacity-30 ${gradient} blur-3xl`} />
      <div className="relative z-10 w-full h-full p-8 flex items-center justify-center">
        {/* Main Card */}
        <div className="w-full max-w-sm bg-white/60 backdrop-blur-xl rounded-2xl border border-white/60 shadow-xl p-6 space-y-4">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-semibold text-gray-700">
              System Updates
            </span>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <span className="text-[10px] font-medium text-green-600">
                Online
              </span>
            </div>
          </div>

          <div className="space-y-3">
            {updates.map((update, index) => {
              const Icon = update.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/80 border border-gray-100 shadow-sm"
                  style={{
                    animation: `fadeInUp 0.5s ease-out ${index * 0.15}s backwards`,
                  }}
                >
                  <div
                    className={`w-8 h-8 rounded-lg ${update.color} flex items-center justify-center`}
                  >
                    <Icon size={16} />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-medium text-gray-800">
                      {update.title}
                    </div>
                    <div className="text-[10px] text-gray-400 mt-0.5">
                      {update.type}
                    </div>
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                </div>
              );
            })}
          </div>

          {/* Progress Bar (simulating download/update) */}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex justify-between text-[10px] text-gray-500 mb-1.5">
              <span>Downloading update...</span>
              <span>100%</span>
            </div>
            <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-linear-to-r from-blue-500 to-purple-500 rounded-full animate-[progress_2s_ease-in-out_infinite]"
                style={{ width: "100%" }}
              />
            </div>
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes progress {
          0% {
            transform: translateX(-100%);
          }
          50% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </>
  );
}
