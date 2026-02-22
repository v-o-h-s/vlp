import { Suspense } from "react";
import dynamic from "next/dynamic";

// Above-the-fold: load eagerly
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductPreview from "@/components/ProductPreview";

// Below-the-fold: lazy-loaded, only fetched when needed
const Stats = dynamic(() => import("@/components/Stats"));
const Features = dynamic(() => import("@/components/Features"));
const HowItWorks = dynamic(() => import("@/components/HowItWorks"));
const Integrations = dynamic(() => import("@/components/Integrations"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
const Pricing = dynamic(() => import("@/components/Pricing"));
const FAQ = dynamic(() => import("@/components/FAQ"));
// const Developer = dynamic(() => import("@/components/Developer"));
const CTA = dynamic(() => import("@/components/CTA"));
const Footer = dynamic(() => import("@/components/Footer"));

// Lightweight pulsing placeholder shown while a section loads
function SectionSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-full animate-pulse bg-gray-100/80 rounded-3xl ${className}`}
    />
  );
}

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navbar — always eager */}
      <Navbar />

      {/* Hero + Preview — above the fold, eager */}
      <Hero />
      <ProductPreview />

      {/* Everything below is lazy-loaded */}
      <Suspense fallback={<SectionSkeleton className="h-40 my-8 mx-6" />}>
        <Stats />
      </Suspense>

      <Suspense fallback={<SectionSkeleton className="h-[600px] my-8 mx-6" />}>
        <Features />
      </Suspense>

      <Suspense fallback={<SectionSkeleton className="h-[500px] my-8 mx-6" />}>
        <HowItWorks />
      </Suspense>

      <Suspense fallback={<SectionSkeleton className="h-[400px] my-8 mx-6" />}>
        <Integrations />
      </Suspense>

      <Suspense fallback={<SectionSkeleton className="h-[500px] my-8 mx-6" />}>
        <Testimonials />
      </Suspense>

      <Suspense fallback={<SectionSkeleton className="h-[400px] my-8 mx-6" />}>
        <Pricing />
      </Suspense>

      <Suspense fallback={<SectionSkeleton className="h-[300px] my-8 mx-6" />}>
        <FAQ />
      </Suspense>

      {/* <Suspense fallback={<SectionSkeleton className="h-[300px] my-8 mx-6" />}>
        <Developer />
      </Suspense> */}

      <Suspense fallback={<SectionSkeleton className="h-[300px] my-8 mx-6" />}>
        <CTA />
      </Suspense>

      <Suspense fallback={<SectionSkeleton className="h-[400px] my-8 mx-6" />}>
        <Footer />
      </Suspense>
    </main>
  );
}
