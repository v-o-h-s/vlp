"use client";

import { Badge } from "@/components/ui/badge";
import { FaArrowRight, FaPlay } from "react-icons/fa";
import { BiRocket } from "react-icons/bi";

export default function CTAButtons() {
  const handleGetStarted = () => {
    window.open("https://app.vollio.xyz", "_blank");
  };

  const handleWatchDemo = () => {
    document
      .getElementById("product-preview") // Fixed id to match ProductPreview component
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-10">
      {/* Primary Button Column */}
      <div className="flex flex-col items-center gap-4 w-full sm:w-auto">
        
        <button
          className="group relative flex items-center justify-center gap-3 px-10 h-16 bg-gray-900 text-white rounded-full font-black text-xl border border-transparent overflow-hidden hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] cursor-pointer transition-all duration-300 w-full sm:w-72"
          onClick={handleGetStarted}
        >
          {/* Sliding Background from Right */}
          <div className="absolute right-0 top-0 h-full w-0 bg-white transition-all duration-300 ease-out group-hover:w-full"></div>

         
          <span className="relative z-10 font-outfit group-hover:text-black transition-colors duration-300">
            Get Started Free
          </span>
          <FaArrowRight
            size={16}
            className="relative z-10 text-white group-hover:text-black transition-all duration-200 ease-out group-hover:translate-x-1"
          />
        </button>
      </div>

      {/* Secondary Button Column */}
      <div className="flex flex-col items-center gap-4 w-full sm:w-auto">
        
        <button
          className="group relative flex items-center justify-center gap-3 px-10 h-16 bg-white text-gray-900 rounded-full font-black text-xl border border-gray-200 overflow-hidden transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/5 cursor-pointer backdrop-blur-md w-full sm:w-72"
          onClick={handleWatchDemo}
        >
          {/* Expanding Background Circle */}
          <div className="absolute left-[30px] top-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 bg-primary rounded-full group-hover:w-[500px] group-hover:h-[500px] transition-all duration-500 ease-out"></div>

          <FaPlay
            size={14}
            className="relative z-10 text-primary group-hover:text-white transition-colors duration-300"
          />
          <span className="relative z-10 text-gray-900 font-outfit group-hover:text-white transition-colors duration-300">
            Watch Demo
          </span>
        </button>
      </div>
    </div>
  );
}
