"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, MapPin, X, Crown } from "lucide-react";
import { VENUE_INFO, buildWhatsAppUrl } from "@/data/venueData";
import { LUXURY_EASE } from "./MotionPrimitives";

const NAV_LINKS = [
  { href: "/", label: "Palace" },
  { href: "/halls", label: "Halls & Decor" },
  { href: "/catering", label: "Royal Menus" },
  { href: "/gallery", label: "Gallery" },
  { href: "/book", label: "Reserve Date" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const conciergeUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum, I would like to inquire about booking an event at ${VENUE_INFO.name}, Gujranwala.`
  );

  return (
    <>
      <header
        className={`fixed top-[2px] inset-x-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[#0C0B0E]/90 backdrop-blur-md border-b border-[#D4AF37]/20 shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
            : "bg-gradient-to-b from-[#0C0B0E]/85 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Crest & Wordmark */}
          <Link
            href="/"
            className="group flex items-center gap-3 min-h-[44px] py-1"
            aria-label={VENUE_INFO.name}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#16141A] text-[#D4AF37] transition-colors group-hover:border-[#E8C967] group-hover:text-[#E8C967]">
              <Crown className="h-5 w-5" />
            </span>
            <div className="flex flex-col">
              <span className="font-display text-lg sm:text-xl font-semibold tracking-wide text-[#F8F5EE] leading-none">
                The Royal Meridian
              </span>
              <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#D4AF37]">
                Palace &amp; Marquee
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-2 text-xs font-medium uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? "text-[#D4AF37]"
                      : "text-[#F8F5EE]/80 hover:text-[#F8F5EE]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveIndicator"
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#D4AF37]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden md:flex items-center gap-3">
            <motion.a
              whileTap={{ scale: 0.97 }}
              href={conciergeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-sheen inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0C0B0E] transition-colors hover:bg-[#E8C967]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Concierge
            </motion.a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#16141A]/90 text-[#F8F5EE] transition-colors hover:border-[#D4AF37] active:scale-95"
          >
            <Menu className="h-5 w-5 text-[#D4AF37]" />
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Dark-Gold Overlay Menu */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#0C0B0E]/98 backdrop-blur-xl md:hidden"
          >
            <div className="flex h-20 items-center justify-between border-b border-[#D4AF37]/20 px-4 sm:px-6">
              <div className="flex items-center gap-2.5">
                <Crown className="h-5 w-5 text-[#D4AF37]" />
                <span className="font-display text-lg font-semibold text-[#F8F5EE]">
                  The Royal Meridian
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#16141A] text-[#F8F5EE]"
              >
                <X className="h-5 w-5 text-[#D4AF37]" />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-8">
              <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
                {NAV_LINKS.map((link, idx) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);

                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.05 * idx,
                        duration: 0.4,
                        ease: LUXURY_EASE,
                      }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setDrawerOpen(false)}
                        className={`flex min-h-[56px] items-center justify-between border-b border-[#D4AF37]/15 py-3 font-display text-3xl font-medium transition-colors ${
                          isActive
                            ? "text-[#D4AF37]"
                            : "text-[#F8F5EE] hover:text-[#D4AF37]"
                        }`}
                      >
                        <span>{link.label}</span>
                        <span className="text-xs font-sans uppercase tracking-[0.2em] text-[#D4AF37]/60">
                          0{idx + 1}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="mt-8 space-y-5 border-t border-[#D4AF37]/20 pt-6">
                <div className="flex items-start gap-3 text-sm text-[#F8F5EE]/75">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <span>{VENUE_INFO.address}</span>
                </div>

                <a
                  href={conciergeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-sheen flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#D4AF37] px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-[#0C0B0E]"
                >
                  <MessageCircle className="h-5 w-5" />
                  Chat on WhatsApp Concierge
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
