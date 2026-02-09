"use client";

import {
  BiFolder,
  BiFile,
  BiHome,
  BiTime,
  BiStar,
  BiCloud,
  BiSearch,
  BiDotsHorizontalRounded,
} from "react-icons/bi";

interface DashboardFeatureProps {
  gradient?: string;
}

export default function DashboardFeature({
  gradient = "icon-gradient-1",
}: DashboardFeatureProps) {
  return (
    <>
      <div className={`absolute inset-0 opacity-30 ${gradient} blur-3xl`} />
      <div className="relative z-10 w-full h-full p-8 flex flex-col items-center justify-center">
        {/* Browser Frame */}
        <div className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-2xl border border-white/60 shadow-2xl overflow-hidden flex flex-col aspect-[4/3] transform transition-transform hover:scale-[1.01] duration-500">
          {/* Header / Toolbar */}
          <div className="h-14 border-b border-gray-100 flex items-center px-5 gap-4 justify-between bg-white/50">
            {/* Window Controls */}
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-[200px] h-8 bg-gray-100/50 rounded-lg flex items-center px-3 gap-2 text-gray-400">
              <BiSearch size={14} />
              <div className="h-2 w-16 bg-gray-200 rounded-full"></div>
            </div>

            <BiDotsHorizontalRounded className="text-gray-400" />
          </div>

          <div className="flex flex-1 overflow-hidden">
            
            {/* Main Content */}
            <div className="flex-1 p-5 bg-white/40 flex flex-col gap-6">
              {/* Section: Recent */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-500">
                    Recent Files
                  </span>
                  <span className="text-[10px] text-gray-300 cursor-pointer hover:text-primary transition-colors">
                    View All
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {/* File Card 1 */}
                  <div className="aspect-square bg-white rounded-xl border border-gray-100 p-3 flex flex-col items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all cursor-pointer group">
                    <div className="w-8 h-10 bg-orange-100 rounded flex items-center justify-center group-hover:scale-110 transition-transform">
                      <BiFile className="text-orange-500" size={20} />
                    </div>
                    <div className="h-1.5 w-12 bg-gray-100 rounded-full mt-1"></div>
                  </div>

                  {/* File Card 2 */}
                  <div className="aspect-square bg-white rounded-xl border border-gray-100 p-3 flex flex-col items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all cursor-pointer group">
                    <div className="w-8 h-10 bg-blue-100 rounded flex items-center justify-center group-hover:scale-110 transition-transform">
                      <BiFile className="text-blue-500" size={20} />
                    </div>
                    <div className="h-1.5 w-10 bg-gray-100 rounded-full mt-1"></div>
                  </div>

                  {/* File Card 3 */}
                  <div className="aspect-square bg-white rounded-xl border border-gray-100 p-3 flex flex-col items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all cursor-pointer group">
                    <div className="w-8 h-10 bg-green-100 rounded flex items-center justify-center group-hover:scale-110 transition-transform">
                      <BiFile className="text-green-500" size={20} />
                    </div>
                    <div className="h-1.5 w-14 bg-gray-100 rounded-full mt-1"></div>
                  </div>
                </div>
              </div>

              {/* Section: Folders */}
              <div className="space-y-3">
                <div className="text-xs font-semibold text-gray-500">
                  Folders
                </div>
                <div className="space-y-2">
                  {[1, 2].map((i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/60 transition-colors border border-transparent hover:border-gray-100 cursor-pointer"
                    >
                      <BiFolder
                        className={`text-${i === 1 ? "blue" : "yellow"}-400 ml-1`}
                        size={20}
                      />
                      <div className="space-y-1">
                        <div className="h-1.5 w-20 bg-gray-200 rounded-full"></div>
                        <div className="h-1 w-12 bg-gray-100 rounded-full"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
