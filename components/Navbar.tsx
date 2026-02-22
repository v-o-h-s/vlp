"use client";

import { useRef, useState, useEffect } from "react";
import { useIsMobile } from "@/hooks/useIsMobile";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useLayoutEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export default function Navbar() {
  const router = useRouter();
  // mobile states
  const isMobile = useIsMobile();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  // desktop states
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  const desktopRef = useRef<HTMLElement>(null);
  const navLinksContainerRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());

  const navLinks = [
    { name: "Product", href: "/#product", sectionId: "product" },
    { name: "Features", href: "/#features", sectionId: "features" },
    { name: "How It Works", href: "/#how-it-works", sectionId: "how-it-works" },
    { name: "Integrations", href: "/#integrations", sectionId: "integrations" },
    { name: "Testimonials", href: "/#testimonials", sectionId: "testimonials" },
    { name: "Pricing", href: "/#pricing", sectionId: "pricing" },
    { name: "FAQ", href: "/#faq", sectionId: "faq" },
    // { name: "Developer", href: "/#developer", sectionId: "developer" },
  ];

  // Desktop Navbar animation
  useEffect(() => {
    if (isMobile || !desktopRef.current) return;
    const nav = desktopRef.current;

    const context = gsap.context(() => {
      // Initial fade-in animation
      gsap.fromTo(
        nav,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.2 },
      );

      // Initial state is now set via inline styles on the nav element

      // Scroll-triggered glassmorphism effect
      gsap.to(nav, {
        width: 1100,
        borderRadius: 9999,
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(16px)",
        boxShadow:
          "0 4px 30px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05)",
        borderColor: "rgba(0, 0, 0, 0.06)",
        borderWidth: 1,
        duration: 0.3,
        ease: "power2.out",
        force3D: true,
        scrollTrigger: {
          start: "top -80",
          toggleActions: "play none none reverse",
        },
      });

      // Animate nav links container to get gray background on scroll
      if (navLinksContainerRef.current) {
        gsap.fromTo(
          navLinksContainerRef.current,
          { backgroundColor: "rgba(243, 244, 246, 0)" }, // Start transparent
          {
            backgroundColor: "rgba(243, 244, 246, 0.8)", // bg-gray-100/80
            duration: 0.3,
            ease: "power2.out",
            force3D: true,
            scrollTrigger: {
              start: "top -80",
              toggleActions: "play none none reverse",
            },
          },
        );
      }
    });

    return () => context.revert();
  }, [isMobile]);

  // Scroll spy - detect active section using ScrollTrigger
  useEffect(() => {
    if (isMobile) return;

    const sectionIds = navLinks.map((link) => link.sectionId);

    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      const triggers: ScrollTrigger[] = [];

      sectionIds.forEach((sectionId) => {
        const section = document.getElementById(sectionId);
        if (!section) {
          console.warn(`Section #${sectionId} not found`);
          return;
        }

        const trigger = ScrollTrigger.create({
          trigger: section,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActiveSection(sectionId),
          onEnterBack: () => setActiveSection(sectionId),
        });

        triggers.push(trigger);
      });

      // Refresh after triggers are created
      ScrollTrigger.refresh();

      return () => {
        triggers.forEach((trigger) => trigger.kill());
      };
    }, 100);

    return () => clearTimeout(timer);
  }, [isMobile]);

  // Animate indicator to active link
  useEffect(() => {
    if (isMobile || !indicatorRef.current || !navLinksContainerRef.current)
      return;

    // Determine target name: prioritize hover, then active, but only if active is a # link on homepage
    // We check if the active section corresponds to a link that effectively represents that section for the navbar
    const activeLinkName = navLinks.find(
      (l) => l.sectionId === activeSection && l.href.includes("#"),
    )?.name;

    const targetName = hoveredTab || activeLinkName;
    const targetEl = linkRefs.current.get(targetName || "");
    const container = navLinksContainerRef.current;
    const indicator = indicatorRef.current;

    if (targetEl && targetName) {
      const containerRect = container.getBoundingClientRect();
      const linkRect = targetEl.getBoundingClientRect();

      gsap.to(indicator, {
        x: linkRect.left - containerRect.left - 4, // slight adjustment for padding
        width: linkRect.width,
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
        force3D: true,
      });
    } else {
      gsap.to(indicator, {
        opacity: 0,
        duration: 0.2,
        ease: "power2.out",
        force3D: true,
      });
    }
  }, [activeSection, hoveredTab, isMobile]);

  // Mobile menu animation
  useEffect(() => {
    if (!mobileMenuRef.current || !mobileMenuOpen) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mobileMenuRef.current,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" },
      );
    });

    return () => ctx.revert();
  }, [mobileMenuOpen]);

  // Mobile Navbar
  if (isMobile) {
    return (
      <>
        <div
          ref={mobileRef}
          className={cn(
            "fixed top-4 left-4 right-4 z-50 flex items-center justify-between px-4 py-2.5 bg-white/90 backdrop-blur-md border border-gray-200 rounded-2xl shadow-lg w-[90vw] overflow-hidden",
          )}
        >
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="Vollio" width={32} height={32} />
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-900">Vollio</span>
              <Badge
                variant="secondary"
                className="text-[9px] px-1.5 py-0 leading-none h-4 bg-primary/10 text-primary border-primary/20"
              >
                BETA
              </Badge>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <button
              className="btn-primary text-xs px-4 py-1.5"
              onClick={() => window.open("https://app.vollio.xyz", "_blank")}
            >
              Sign in
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <HiX className="w-5 h-5 text-gray-700" />
              ) : (
                <HiMenuAlt3 className="w-5 h-5 text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div
            ref={mobileMenuRef}
            className="fixed top-20 left-4 right-4 z-40 bg-white/95 backdrop-blur-md border border-gray-200 rounded-2xl shadow-xl p-4 "
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mobile-menu-link text-sm font-medium"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>
        )}

        {/* Overlay */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/20 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
      </>
    );
  }

  // Desktop Navbar
  return (
    <nav
      ref={desktopRef}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex justify-between items-center gap-8 px-4 py-2"
      style={{
        width: 1400,
        borderRadius: 16,
        backgroundColor: "rgba(255, 255, 255, 0)",
        boxShadow: "none",
        borderColor: "transparent",
        borderWidth: 0,
        opacity: 0,
      }}
    >
      {/* Brand Section */}
      <Link
        href="/"
        className="flex items-center gap-2 px-2 py-1 rounded-full hover:bg-gray-100/50 transition-colors"
      >
        <div className="relative w-8 h-8 rounded-full overflow-hidden">
          <Image
            src="/logo.png"
            alt="Vollio Logo"
            width={32}
            height={32}
            className="object-contain"
          />
        </div>
        <span className="text-lg font-bold tracking-tight text-gray-900">
          Vollio
        </span>
        <Badge
          variant="secondary"
          className="text-[9px] px-1.5 py-0 leading-none h-4 bg-primary/10 text-primary border-primary/20"
        >
          BETA
        </Badge>
      </Link>

      {/* Navigation Links with animated indicator */}
      <div
        ref={navLinksContainerRef}
        onMouseLeave={() => setHoveredTab(null)}
        className="relative flex items-center gap-1 px-2 py-1.5 rounded-full transition-colors"
        style={{ backgroundColor: "rgba(243, 244, 246, 0)" }}
      >
        {/* Sliding indicator */}
        <div
          ref={indicatorRef}
          className="absolute top-1.5 left-1 h-[calc(100%-12px)] bg-white rounded-full shadow-sm opacity-0 pointer-events-none"
          style={{ width: 0 }}
        />

        {navLinks.map((link) => (
          <a
            key={link.name}
            ref={(el) => {
              if (el) linkRefs.current.set(link.name, el);
            }}
            href={link.href}
            onMouseEnter={() => setHoveredTab(link.name)}
            className={`relative z-10 text-sm font-medium px-4 py-1.5 rounded-full transition-colors duration-200 ${
              hoveredTab === link.name ||
              (!hoveredTab &&
                activeSection === link.sectionId &&
                link.href.includes("#"))
                ? "text-gray-900"
                : "text-gray-500"
            }`}
          >
            {link.name}
          </a>
        ))}
      </div>

      {/* CTA Button */}
      <button
        className="btn-primary py-2 text-sm px-6"
        onClick={() => window.open("https://app.vollio.xyz", "_blank")}
      >
        Sign in
      </button>
    </nav>
  );
}
