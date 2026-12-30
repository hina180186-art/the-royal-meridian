"use client";

import React from "react";
import Link from "next/link";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { VENUE_INFO, buildWhatsAppUrl } from "@/data/venueData";

export function MobileStickyBar() {
  const quoteUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum, I would like a custom wedding quote and date check for ${VENUE_INFO.name}, Gujranwala.`
  );

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#16141A]/95 backdrop-blur-md border-t border-[#D4AF37]/30 px-4 py-3 shadow-[0_-8px_24px_rgba(0,0,0,0.45)]">
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-3">
        <Link
          href="/book"
          className="flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#0C0B0E] px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F5EE] active:scale-[0.98]"
        >
          <CalendarCheck className="h-4 w-4 text-[#D4AF37]" />
          Check Date
        </Link>
        <a
          href={quoteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold-sheen flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0C0B0E] active:scale-[0.98]"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp Quote
        </a>
      </div>
    </div>
  );
}
