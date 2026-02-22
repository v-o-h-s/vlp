"use client";

import { useRouter } from "next/navigation";
import { FaPlay, FaArrowRight } from "react-icons/fa";

export default function HeroButtons() {
  const router = useRouter();
  return (
    <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0">
      <button
        className="group relative flex items-center gap-2 px-6 py-2.5 bg-black text-white rounded-full font-medium text-sm border border-transparent overflow-hidden hover:border-black hover:shadow-lg hover:shadow-black/10 cursor-pointer transition-all duration-300"
        onClick={() => window.open("https://app.vollio.xyz", "_blank")}
      >
        {/* Sliding Background from Right */}
        <div className="absolute right-0 top-0 h-full w-0 bg-white transition-all duration-300 ease-out group-hover:w-full"></div>
        <span className="relative z-10 font-outfit group-hover:text-black transition-colors duration-300">
          Try it for free
        </span>
        <FaArrowRight
          size={14}
          className="relative z-10 group-hover:text-black transition-all duration-200 ease-out group-hover:translate-x-1"
        />
      </button>
      <button
        className="group relative flex items-center gap-2 px-6 py-2.5 bg-white text-blue-600 rounded-full font-medium text-sm border border-gray-200 overflow-hidden transition-all duration-300 hover:border-blue-600 hover:shadow-lg hover:shadow-blue-500/20 cursor-pointer"
        onClick={() =>
          document
            .getElementById("product-demo")
            ?.scrollIntoView({ behavior: "smooth" })
        }
      >
        {/* Expanding Background Circle */}
        <div className="absolute left-[30px] top-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 bg-blue-600 rounded-full group-hover:w-[300px] group-hover:h-[300px] transition-all duration-500 ease-out"></div>
        <FaPlay
          size={12}
          className="relative z-10 text-blue-600 group-hover:text-white transition-colors duration-300"
        />
        <span className="relative z-10 text-blue-600 group-hover:text-white transition-colors duration-300">
          Watch Demo
        </span>
      </button>
    </div>
  );
}
