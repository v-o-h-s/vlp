import Navbar from "../components/Navbar";
import Hero from "@/components/Hero";
import Stats from "../components/Stats";
import Features from "@/components/Features";
import Developer from "@/components/Developer";
import HowItWorks from "@/components/HowItWorks";
import Integrations from "@/components/Integrations";
import Testimonials from "../components/Testimonials";
import Pricing from "../components/Pricing";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import ProductPreview from "../components/ProductPreview";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <ProductPreview />
      <Stats />
      <Features />
      <HowItWorks />
      <Integrations />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Developer />
      <CTA />
      <Footer />
    </main>
  );
}
