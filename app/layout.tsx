import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Outfit, Fraunces } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import "../lib/gsap";
import SmoothScroll from "../components/SmoothScroll";
import { Toaster } from "@/components/ui/sonner";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["italic"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vollio - Take Your Document Viewing to the Next Level",
  description:
    "The AI-powered document reader for professionals and researchers. Unlock instant explanations, smart highlights, and automated insights. Read efficiently and understand complex information faster.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} ${outfit.variable} ${fraunces.variable} font-sans antialiased bg-[#E5E4E2] text-[#202124]`}
      >
        <SmoothScroll>{children}</SmoothScroll>
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
