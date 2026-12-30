"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Calendar, Users } from "lucide-react";
import { HALLS, VENUE_INFO, buildWhatsAppUrl } from "@/data/venueData";

export function QuickBookingBar() {
  const [selectedHall, setSelectedHall] = useState<string>(HALLS[0].name);
  const [eventDate, setEventDate] = useState<string>("");
  const [guestCount, setGuestCount] = useState<string>("650");

  const handleCheckAvailability = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedDate = eventDate || "Flexible / To Be Confirmed";
    const msg = [
      `Assalam-o-Alaikum, I would like to check availability at ${VENUE_INFO.name}:`,
      `• Preferred Hall: ${selectedHall}`,
      `• Event Date: ${formattedDate}`,
      `• Estimated Guests: ${guestCount} Guests`,
      ``,
      `Please confirm if this slot is open and share booking details.`,
    ].join("\n");

    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleCheckAvailability}
      className="w-full rounded-2xl border border-[#D4AF37]/30 bg-[#16141A]/85 p-4 sm:p-5 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4 lg:items-end">
        {/* Select Hall */}
        <div className="space-y-1.5">
          <label
            htmlFor="hero-hall-select"
            className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]"
          >
            <Building2 className="h-3.5 w-3.5" />
            Select Hall
          </label>
          <select
            id="hero-hall-select"
            value={selectedHall}
            onChange={(e) => setSelectedHall(e.target.value)}
            className="min-h-[46px] w-full rounded-xl border border-[#D4AF37]/25 bg-[#0C0B0E]/90 px-3.5 py-2.5 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none touch-manipulation"
          >
            {HALLS.map((hall) => (
              <option key={hall.id} value={hall.name} className="bg-[#16141A]">
                {hall.name} ({hall.capacityLabel})
              </option>
            ))}
          </select>
        </div>

        {/* Event Date */}
        <div className="space-y-1.5">
          <label
            htmlFor="hero-event-date"
            className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]"
          >
            <Calendar className="h-3.5 w-3.5" />
            Event Date
          </label>
          <input
            id="hero-event-date"
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className="dark-date min-h-[46px] w-full rounded-xl border border-[#D4AF37]/25 bg-[#0C0B0E]/90 px-3.5 py-2.5 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none touch-manipulation"
          />
        </div>

        {/* Guest Count */}
        <div className="space-y-1.5">
          <label
            htmlFor="hero-guest-count"
            className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]"
          >
            <Users className="h-3.5 w-3.5" />
            Guest Count
          </label>
          <select
            id="hero-guest-count"
            value={guestCount}
            onChange={(e) => setGuestCount(e.target.value)}
            className="min-h-[46px] w-full rounded-xl border border-[#D4AF37]/25 bg-[#0C0B0E]/90 px-3.5 py-2.5 font-mono text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none touch-manipulation"
          >
            <option value="150 - 250">150 – 250 Guests</option>
            <option value="250 - 450">250 – 450 Guests</option>
            <option value="450 - 650">450 – 650 Guests</option>
            <option value="650">~650 Guests</option>
            <option value="650 - 900">650 – 900 Guests</option>
            <option value="900 - 1,200">900 – 1,200 Guests</option>
          </select>
        </div>

        {/* Submit CTA */}
        <div>
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="btn-gold-sheen flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#0C0B0E] transition-colors hover:bg-[#E8C967] cursor-pointer touch-manipulation"
          >
            Check Availability
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </form>
  );
}
