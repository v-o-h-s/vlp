import { FaStar, FaQuoteRight, FaUserGraduate } from "react-icons/fa";
import TestimonialsAnimator from "@/components/TestimonialsAnimator";
import RotatingLoveText from "@/components/RotatingLoveText";
import { testimonials } from "@/lib/lib";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="testimonials relative py-32 overflow-hidden bg-white/50"
    >
      <TestimonialsAnimator sectionId="testimonials" />

      {/* Background */}
      <div className="absolute inset-0 bg-transparent" />
      <div className="absolute inset-0 grid-pattern opacity-100 mix-blend-soft-light" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 mb-16">
        {/* Section Header */}
        <div className="section-header text-center">
          <span className="section-label justify-center">
            <FaUserGraduate size={14} className="mr-2" />
            Student Reviews
          </span>
          <h2 className="section-title">
            Loved by <RotatingLoveText />
          </h2>
          <p className="section-subtitle mx-auto">
            See what users are saying about their Vollio experience.
          </p>
        </div>
      </div>

      {/* Marquee Tracks Container with Fade Mask */}
      <div
        className="relative w-full overflow-hidden py-10 space-y-8"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        {/* Row 1: Leftward */}
        <div
          className="flex gap-6 md:gap-8 w-max testimonial-track testimonial-track-1 pl-6 md:pl-8"
          style={{ willChange: "transform" }}
        >
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={`a1-${index}`} testimonial={testimonial} />
          ))}
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={`b1-${index}`} testimonial={testimonial} />
          ))}
        </div>

        {/* Row 2: Rightward */}
        <div
          className="flex gap-6 md:gap-8 w-max testimonial-track testimonial-track-2 pl-6 md:pl-8"
          style={{ willChange: "transform" }}
        >
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={`a2-${index}`} testimonial={testimonial} />
          ))}
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={`b2-${index}`} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[number];
}) {
  return (
    <div className="relative w-[320px] md:w-[400px] shrink-0 bg-white border border-gray-100 shadow-xl shadow-gray-100/50 rounded-2xl p-6 md:p-8 hover:shadow-2xl transition-all duration-300">
      {/* Quote Icon */}
      <FaQuoteRight
        size={24}
        className="absolute top-6 right-6 text-gray-100"
      />

      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <FaStar key={i} size={14} className="text-yellow-400" />
        ))}
      </div>

      {/* Text */}
      <p className="text-gray-600 leading-relaxed mb-6 text-sm font-medium line-clamp-4">
        &ldquo;{testimonial.text}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-xl bg-linear-to-br ${testimonial.gradient} flex items-center justify-center shadow-md`}
        >
          <span className="text-sm font-bold text-white">
            {testimonial.avatar}
          </span>
        </div>
        <div>
          <div className="font-bold text-gray-900 text-sm">
            {testimonial.name}
          </div>
          <div className="text-xs text-gray-400">{testimonial.role}</div>
        </div>
      </div>
    </div>
  );
}
