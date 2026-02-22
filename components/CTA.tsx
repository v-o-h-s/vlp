import { HiSparkles } from "react-icons/hi";
import CTAAnimator from "@/components/CTAAnimator";
import CTAButtons from "@/components/CTAButtons";

export default function CTA() {
  return (
    <section
      id="cta-section"
      className="relative py-24 overflow-hidden bg-white"
    >
      <CTAAnimator sectionId="cta-section" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="cta-content relative rounded-[3rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.05)] bg-gray-50 border border-gray-100">
          {/* Decorative Premium Glows - Softened for light theme */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

          {/* Content */}
          <div className="relative z-10 px-8 py-24 md:px-16 md:py-32 text-center">
            {/* Main Badge */}
            <div className="inline-flex items-center gap-2 mb-10">
              <span className="px-5 py-2 rounded-full bg-white text-indigo-600 border border-indigo-100 text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2 shadow-sm">
                <HiSparkles size={16} className="text-primary animate-pulse" />
                Stop the context switching
              </span>
            </div>

            <h2 className="text-5xl md:text-7xl font-black mb-8 max-w-4xl mx-auto leading-[1.05] text-gray-900 tracking-tight text-balance">
              Ready to study <br />
              <span className="gradient-text-primary">
                without the friction?
              </span>
            </h2>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-14 leading-relaxed font-medium">
              Join students who have replaced their messy tabs with
              Vollio&apos;s all-in-one cognitive workspace. One tool, total
              mastery.
            </p>

            <CTAButtons />
          </div>
        </div>
      </div>
    </section>
  );
}
