import React from "react";
import Link from "next/link";
import { Crown, MapPin, MessageCircle, Phone, Star, Clock } from "lucide-react";
import { VENUE_INFO, buildWhatsAppUrl } from "@/data/venueData";

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum, I am reaching out from the website regarding an event at ${VENUE_INFO.name}.`
  );

  return (
    <footer className="border-t border-[#D4AF37]/25 bg-[#0C0B0E] text-[#F8F5EE] pb-24 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#16141A] text-[#D4AF37]">
                <Crown className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-2xl font-semibold text-[#F8F5EE] leading-none">
                  {VENUE_INFO.name}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#D4AF37]">
                  Gujranwala&apos;s Premier 5-Star Sanctuary
                </p>
              </div>
            </div>

            <p className="max-w-md text-sm text-[#F8F5EE]/70 leading-relaxed">
              Crafted for multi-generational Pakistani celebrations—where Mughal
              architectural heritage, crystal ballrooms, and master culinary artistry
              unite on Main GT Road.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/25 bg-[#16141A] px-3.5 py-1.5 text-xs text-[#F8F5EE]">
              <Star className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]" />
              <span className="font-mono font-semibold text-[#D4AF37]">
                {VENUE_INFO.googleRating} ★
              </span>
              <span className="text-[#F8F5EE]/70">
                Google Rating ({VENUE_INFO.googleReviewCount}+ Reviews)
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Explore Palace
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="inline-flex min-h-[36px] items-center text-[#F8F5EE]/75 hover:text-[#D4AF37] transition-colors"
                >
                  The Grand Experience
                </Link>
              </li>
              <li>
                <Link
                  href="/halls"
                  className="inline-flex min-h-[36px] items-center text-[#F8F5EE]/75 hover:text-[#D4AF37] transition-colors"
                >
                  Halls, Floorplans &amp; Decor
                </Link>
              </li>
              <li>
                <Link
                  href="/catering"
                  className="inline-flex min-h-[36px] items-center text-[#F8F5EE]/75 hover:text-[#D4AF37] transition-colors"
                >
                  Royal Menus &amp; Configurator
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="inline-flex min-h-[36px] items-center text-[#F8F5EE]/75 hover:text-[#D4AF37] transition-colors"
                >
                  Editorial Lookbook
                </Link>
              </li>
              <li>
                <Link
                  href="/book"
                  className="inline-flex min-h-[36px] items-center text-[#F8F5EE]/75 hover:text-[#D4AF37] transition-colors"
                >
                  Date Availability &amp; VIP Tour
                </Link>
              </li>
            </ul>
          </div>

          {/* Location & Concierge */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Location &amp; Concierge
            </p>
            <div className="space-y-3 text-sm text-[#F8F5EE]/75">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>{VENUE_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span className="font-mono">{VENUE_INFO.phoneDisplay}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>{VENUE_INFO.timings}</span>
              </p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-sheen inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#16141A] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] transition-colors hover:bg-[#D4AF37] hover:text-[#0C0B0E]"
            >
              <MessageCircle className="h-4 w-4" />
              Message Palace Concierge
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#D4AF37]/15 pt-8 text-xs text-[#F8F5EE]/50 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {VENUE_INFO.name}. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.18em]">
            Main GT Road • Opposite GC University • Gujranwala
          </p>
        </div>
      </div>
    </footer>
  );
}
