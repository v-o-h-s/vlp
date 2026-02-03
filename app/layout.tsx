import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Outfit, Fraunces } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";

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
  title: "Vollio - Read Less. Understand More. | AI-Powered Document Reader",
  description:
    "The AI-powered document reader for students. Get instant explanations, smart highlights, auto-generated quizzes, and flashcards. Study smarter, not harder.",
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
      </body>
    </html>
  );
}
