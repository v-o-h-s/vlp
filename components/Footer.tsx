"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { FaTwitter, FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import { IoMail, IoLocationSharp } from "react-icons/io5";
import Link from "next/link";
import Image from "next/image";
import { ContactModal } from "@/components/ContactModal";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
interface FooterLink {
  name: string;
  href: string;
  badge?: string;
}

// Footer Link Category definitions

const footerLinks: Record<string, FooterLink[]> = {
  Support: [
    { name: "Talk to Us", href: "#contact", badge: "Live" },
    { name: "Help Center", href: "#" },
    { name: "Community", href: "#" },
    { name: "Status", href: "#" },
  ],

  Explore: [
    { name: "Product", href: "/#product" },
    { name: "Features", href: "/#features" },
    { name: "How It Works", href: "/#how-it-works" },
    { name: "Integrations", href: "/#integrations" },
    { name: "Testimonials", href: "/#testimonials" },
    { name: "Pricing", href: "/#pricing" },
    { name: "FAQ", href: "/#faq" },
    { name: "Developer", href: "/#developer" },
  ],
  Legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Refund Policy", href: "/refund" },
    { name: "Security", href: "#" },
  ],
};

const socialLinks = [
  { icon: FaTwitter, href: "#", label: "Twitter" },
  { icon: FaLinkedin, href: "#", label: "LinkedIn" },
  { icon: FaGithub, href: "#", label: "GitHub" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-content",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative pt-24 pb-12 overflow-hidden bg-black"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-10" />

      {/* Top Border Gradient */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-linear-to-r from-primary via-secondary to-cyan-400" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="footer-content grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12 mb-16">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-lg shadow-primary/30 overflow-hidden">
                <Image
                  src="/logo.png"
                  alt="Vollio"
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                vollio
              </span>
              <Badge
                variant="secondary"
                className="text-[9px] px-1.5 py-0 leading-none h-4 bg-primary/20 text-primary border-white/10 uppercase ml-2"
              >
                BETA
              </Badge>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              The AI-powered document reader that helps students read less and
              understand more.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <a
                href="mailto:support@vollio.xyz"
                className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors"
              >
                <IoMail size={16} className="text-primary" />
                support@vollio.xyz
              </a>
              <div className="flex items-center gap-3 text-sm text-gray-400">
                <IoLocationSharp size={16} className="text-primary" />
                Ensia, Algeria
              </div>
            </div>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-white/10 hover:border-white/10 transition-all text-white/70 hover:text-white"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="footer-content">
              <h4 className="font-semibold text-white mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link, index) => {
                  const isContact = link.href === "#contact";

                  return (
                    <li key={index}>
                      {isContact ? (
                        <button
                          onClick={() => setIsContactModalOpen(true)}
                          className="text-sm text-gray-400 hover:text-primary transition-colors inline-flex items-center gap-2 cursor-pointer"
                        >
                          {link.name}
                          {link.badge && (
                            <span className="px-2 py-0.5 text-xs bg-green-500/20 text-green-400 rounded-full">
                              {link.badge}
                            </span>
                          )}
                        </button>
                      ) : link.href === "#" ? (
                        <button
                          onClick={() =>
                            toast.info(`${link.name} is coming soon!`, {
                              description:
                                "We are currently building this feature to enhance your study experience.",
                            })
                          }
                          className="text-sm text-gray-400 hover:text-primary transition-colors inline-flex items-center gap-2 cursor-pointer"
                        >
                          {link.name}
                          {link.badge && (
                            <span className="px-2 py-0.5 text-xs bg-green-500/20 text-green-400 rounded-full">
                              {link.badge}
                            </span>
                          )}
                        </button>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-gray-400 hover:text-primary transition-colors inline-flex items-center gap-2"
                        >
                          {link.name}
                          {link.badge && (
                            <span className="px-2 py-0.5 text-xs bg-green-500/20 text-green-400 rounded-full">
                              {link.badge}
                            </span>
                          )}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <ContactModal
          isOpen={isContactModalOpen}
          onClose={() => setIsContactModalOpen(false)}
        />

        {/* Newsletter */}
        <div className="footer-content bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 mb-12 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h4 className="font-semibold text-white mb-2">Stay updated</h4>
              <p className="text-sm text-gray-400">
                Get study tips, product updates, and exclusive offers delivered
                to your inbox.
              </p>
            </div>
            <div className="flex w-full md:w-auto gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-64 px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-sm text-white placeholder-gray-500 outline-none focus:border-primary/50 transition-colors"
              />
              <button className="btn-primary px-5 py-3 text-sm whitespace-nowrap">
                <span>Subscribe</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-content flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
          <p className="text-sm text-gray-500">
            © 2026 Vollio. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-sm text-gray-500 hover:text-white transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-sm text-gray-500 hover:text-white transition-colors"
            >
              Terms
            </Link>
            <Link
              href="/refund"
              className="text-sm text-gray-500 hover:text-white transition-colors"
            >
              Refunds
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
