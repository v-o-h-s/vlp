"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

import { HyperspeedProps } from "@/components/Hyperspeed";

const Hyperspeed = dynamic(() => import("@/components/Hyperspeed"), {
  ssr: false,
});

interface HyperspeedClientProps {
  effectOptions?: HyperspeedProps["effectOptions"];
  /** ms to wait before mounting the canvas — lets LCP paint first */
  delay?: number;
}

export default function HyperspeedClient({
  effectOptions,
  delay = 500,
}: HyperspeedClientProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  if (!mounted) return null;

  return <Hyperspeed effectOptions={effectOptions} />;
}
