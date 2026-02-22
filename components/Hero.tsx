import AiBadgeAnimation from "./AiBadgeAnimation";
import HeroAnimator from "@/components/HeroAnimator";
import HeroButtons from "@/components/HeroButtons";
import HyperspeedClient from "@/components/HyperspeedClient";

export default function Hero() {
  return (
    <section
      id="product"
      className="product relative min-h-screen pt-32 pb-20 overflow-hidden bg-background"
    >
      <HeroAnimator />

      <div className="absolute inset-0 z-0 hidden md:block">
        {/* <HyperspeedClient
          effectOptions={{
            distortion: "turbulentDistortion",
            length: 1000,
            roadWidth: 10,
            islandWidth: 2,
            lanesPerRoad: 3,
            fov: 90,
            fovSpeedUp: 100,
            speedUp: 2,
            carLightsFade: 0.4,
            totalSideLightSticks: 50,
            lightPairsPerRoadWay: 50,
            shoulderLinesWidthPercentage: 0.05,
            brokenLinesWidthPercentage: 0.1,
            brokenLinesLengthPercentage: 0.5,
            lightStickWidth: [0.12, 0.5],
            lightStickHeight: [1.3, 1.7],
            movingAwaySpeed: [60, 80],
            movingCloserSpeed: [-120, -160],
            carLightsLength: [20, 60],
            carLightsRadius: [0.05, 0.14],
            carWidthPercentage: [0.3, 0.5],
            carShiftX: [-0.2, 0.2],
            carFloorSeparation: [0.05, 1],
            colors: {
              roadColor: 0xffffff,
              islandColor: 0xe5e4e2,
              background: 0xe5e4e2,
              shoulderLines: 0x2563eb,
              brokenLines: 0x60a5fa,
              leftCars: [0xff0000, 0xdc143c, 0xff4500],
              rightCars: [0x2563eb, 0x3b82f6, 0x60a5fa],
              sticks: 0x2563eb ,
            },
          }}
        /> */}
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Hero Content */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          {/* Badge */}
          <div className="hero-badge group relative inline-flex items-center justify-center mb-8 opacity-0">
            <div className="absolute inset-0 bg-blue-400/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />
            <span className="relative flex items-center gap-3 pr-5 pl-1.5 py-1.5 bg-white/90 backdrop-blur-md border border-blue-100/60 rounded-full shadow-sm shadow-blue-500/5 hover:shadow-blue-500/20 hover:border-blue-200 transition-all duration-300 group-hover:-translate-y-0.5">
              <div className="flex items-center justify-center w-8 h-8 bg-blue-50 border border-blue-100 rounded-full shadow-inner">
                <AiBadgeAnimation />
              </div>
              <span className="font-outfit font-semibold text-sm tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                powered by AI
              </span>
            </span>
          </div>

          {/* Headline */}
          <h1 className="hero-headline flex flex-col items-center text-5xl md:text-6xl lg:text-8xl font-black tracking-tighter mb-8 leading-[1.1] text-gray-900 opacity-0">
            <span className="hero-title block font-outfit text-transparent bg-clip-text bg-linear-to-b from-gray-900 to-gray-700 drop-shadow-sm">
              Vollio
            </span>
            <span className="hero-subtitle block font-outfit text-4xl md:text-5xl lg:text-6xl text-gray-400 my-2">
              A Document Viewer
            </span>
            <div className="hero-highlight mt-4 transform hover:scale-105 transition-transform duration-300">
              <span className="relative inline-block overflow-hidden h-[1.2em] w-fit px-8 align-bottom">
                <span className="absolute inset-0 -skew-x-6 rounded-xl border-2 border-blue-100/50 shadow-xl shadow-blue-500/10 bg-blue-50"></span>
                <div className="rotating-text-track relative z-10 flex flex-col items-center">
                  <span className="block px-2 py-2 font-outfit text-blue-600 drop-shadow-lg h-[1.2em] leading-none whitespace-nowrap">
                    ON STEROIDS.
                  </span>
                  <span className="block px-2 py-2 font-outfit text-blue-600 drop-shadow-lg h-[1.2em] leading-none whitespace-nowrap">
                    FROM HEAVEN.
                  </span>
                  <span className="block px-2 py-2 font-outfit text-blue-600 drop-shadow-lg h-[1.2em] leading-none whitespace-nowrap">
                    WITH MAGIC.
                  </span>
                  {/* Clone of the first item for seamless looping */}
                  <span className="block px-2 py-2 font-outfit text-blue-600 drop-shadow-lg h-[1.2em] leading-none whitespace-nowrap">
                    ON STEROIDS.
                  </span>
                </div>
              </span>
            </div>
          </h1>

          {/*  Subtext */}
          <p className="hero-subtext text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed opacity-0">
            Take your highlights to another level and interact with your
            documents like never before. No more tab-switching—just one seamless
            workspace for your notes and AI study tools.
          </p>

          {/* CTA Buttons — client component for router/scroll */}
          <HeroButtons />
        </div>
      </div>
    </section>
  );
}
