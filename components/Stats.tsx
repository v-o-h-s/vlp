import StatsAnimator from "@/components/StatsAnimator";
import {
  PiBookOpenLight,
  PiBrainLight,
  PiFileTextLight,
  PiGraduationCapLight,
  PiLaptopLight,
  PiLightbulbLight,
  PiPencilSimpleLight,
  PiMagnifyingGlassLight,
  PiDatabaseLight,
  PiCloudLight,
  PiRobotLight,
  PiCodeLight,
} from "react-icons/pi";
import { SiOpenai, SiNotion, SiGoogleclassroom } from "react-icons/si";

const icons = [
  PiBookOpenLight,
  SiOpenai,
  PiBrainLight,
  PiFileTextLight,
  SiNotion,
  PiGraduationCapLight,
  PiLaptopLight,
  SiGoogleclassroom,
  PiLightbulbLight,
  PiPencilSimpleLight,
  PiMagnifyingGlassLight,
  PiDatabaseLight,
  PiCloudLight,
  PiRobotLight,
  PiCodeLight,
];

export default function Stats() {
  return (
    <section
      id="stats-section"
      className="relative py-24 overflow-hidden bg-white/50 border-y border-gray-100"
    >
      <StatsAnimator sectionId="stats-section" trackId="stats-track" />

      {/* Container for the scrolling track */}
      <div className="relative w-full overflow-hidden">
        <div
          id="stats-track"
          className="flex items-center gap-16 py-4 md:gap-24 min-w-max px-10 pl-[10vw]"
        >
          {icons.map((Icon, index) => (
            <div
              key={index}
              className="snake-icon relative flex flex-col items-center justify-center p-4"
              style={{
                animation: `float 2s ease-in-out infinite`,
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <Icon
                size={42}
                className="text-gray-400 hover:text-primary transition-colors duration-300"
                style={{ strokeWidth: 2 }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Side gradients */}
      <div className="absolute top-0 left-0 w-32 h-full bg-linear-to-r from-white to-transparent z-20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-32 h-full bg-linear-to-l from-white to-transparent z-20 pointer-events-none" />
    </section>
  );
}
