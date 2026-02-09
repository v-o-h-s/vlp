"use client";

interface AnalyticsFeatureProps {
  gradient?: string;
}

export default function AnalyticsFeature({
  gradient = "icon-gradient-2",
}: AnalyticsFeatureProps) {
  return (
    <>
      <div className={`absolute inset-0 opacity-30 ${gradient} blur-3xl`} />
      <div className="relative z-10 w-full h-full p-8 flex items-center justify-center">
        {/* Main Card */}
        <div className="w-full max-w-sm bg-white/50 backdrop-blur-md rounded-2xl border border-white/60 shadow-lg p-6 space-y-4">
          <div className="flex justify-between items-center mb-4">
            <div className="h-5 w-24 bg-gray-200/50 rounded-full" />
            <div className="w-8 h-8 rounded-full bg-green-50 text-green-500 font-bold" />
          </div>

          {/* Chart Area */}
          <div className="h-32 w-full bg-white/70 rounded-xl p-4 flex items-end gap-2 justify-between">
            {[40, 70, 50, 90, 60, 80].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-lg bg-blue-500/80 hover:bg-blue-400 transition-colors relative group"
                style={{ height: `${h}%` }}
              >
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[8px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {h}%
                </div>
              </div>
            ))}
          </div>

          {/* Stats Row */}
          <div className="flex gap-3 justify-between">
            <div className="flex-1 bg-white/60 p-3 rounded-xl border border-white/50 space-y-1">
              <div className="h-2 w-8 bg-gray-200 rounded-full" />
              <div className="h-4 w-12 bg-gray-800/80 rounded" />
            </div>
            <div className="flex-1 bg-white/60 p-3 rounded-xl border border-white/50 space-y-1">
              <div className="h-2 w-8 bg-gray-200 rounded-full" />
              <div className="h-4 w-12 bg-green-500/80 rounded" />
            </div>
            <div className="flex-1 bg-white/60 p-3 rounded-xl border border-white/50 space-y-1">
              <div className="h-2 w-8 bg-gray-200 rounded-full" />
              <div className="h-4 w-12 bg-orange-400/80 rounded" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
