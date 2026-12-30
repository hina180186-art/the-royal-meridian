"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarCheck,
  Car,
  Clock,
  Crown,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  Sun,
  Moon,
  Users,
} from "lucide-react";
import { HeroBanner } from "@/components/HeroBanner";
import {
  FadeReveal,
  LUXURY_EASE,
  MaskedTextReveal,
} from "@/components/MotionPrimitives";
import {
  EVENT_TYPES,
  HALLS,
  VENUE_INFO,
  buildWhatsAppUrl,
  type EventType,
} from "@/data/venueData";

export function BookingClient() {
  const [clientName, setClientName] = useState<string>("");
  const [eventDate, setEventDate] = useState<string>("");
  const [shiftId, setShiftId] = useState<"lunch" | "dinner">("dinner");
  const [hallName, setHallName] = useState<string>(HALLS[0].name);
  const [eventType, setEventType] = useState<EventType>("Barat");
  const [guestCount, setGuestCount] = useState<number>(650);
  const [notes, setNotes] = useState<string>("");

  const activeShift =
    VENUE_INFO.shifts.find((s) => s.id === shiftId) ?? VENUE_INFO.shifts[1];
  const sliderProgress = ((guestCount - 150) / (1200 - 150)) * 100;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      `Assalam-o-Alaikum, I would like to verify date availability & book a VIP tour at ${VENUE_INFO.name}:`,
      `• Host / Client Name: ${clientName.trim() || "Valued Guest"}`,
      `• Event Type: ${eventType}`,
      `• Preferred Hall: ${hallName}`,
      `• Preferred Date: ${eventDate || "Flexible / Need Guidance"}`,
      `• Shift: ${activeShift.label} (${activeShift.time})`,
      `• Estimated Guests: ${guestCount.toLocaleString("en-PK")} Guests`,
      notes.trim() ? `• Additional Notes: ${notes.trim()}` : null,
      ``,
      `Kindly confirm availability and share tentative hold options.`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <HeroBanner
        eyebrow="Reservations & VIP Palace Tours"
        badgeText="Instant WhatsApp Confirmation"
        title="Reserve Your Auspicious Wedding Date"
        subtitle="Check seasonal Lunch or Dinner shift availability directly with our Palace Concierge on Main GT Road, Opposite GC University, Gujranwala."
        imageSrc="/images/hero-book.jpg"
        imageAlt="Twilight exterior of The Royal Meridian Palace & Marquee portico in Gujranwala"
      />

      <section className="bg-[#0C0B0E] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Interactive Date & Shift Checker Form */}
            <div className="lg:col-span-7">
              <FadeReveal>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                  <span className="h-[1px] w-6 bg-[#D4AF37]" />
                  Seasonal Date &amp; Shift Checker
                </span>
              </FadeReveal>
              <MaskedTextReveal
                as="h2"
                className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#F8F5EE] leading-[1.12]"
              >
                Check Hall Availability in Seconds
              </MaskedTextReveal>

              <FadeReveal delay={0.1}>
                <form
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-6 rounded-3xl border border-[#D4AF37]/30 bg-[#16141A] p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
                >
                  {/* Client Name & Preferred Date */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label
                        htmlFor="booking-client-name"
                        className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]"
                      >
                        Your Full Name
                      </label>
                      <input
                        id="booking-client-name"
                        type="text"
                        required
                        placeholder="e.g., Chaudhry Usman / Family"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        className="min-h-[48px] w-full rounded-xl border border-[#D4AF37]/25 bg-[#0C0B0E] px-4 py-3 text-sm text-[#F8F5EE] placeholder:text-[#F8F5EE]/35 focus:border-[#D4AF37] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="booking-event-date"
                        className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]"
                      >
                        Preferred Event Date
                      </label>
                      <input
                        id="booking-event-date"
                        type="date"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="dark-date min-h-[48px] w-full rounded-xl border border-[#D4AF37]/25 bg-[#0C0B0E] px-4 py-3 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none touch-manipulation"
                      />
                    </div>
                  </div>

                  {/* Shift Toggle: Lunch vs Dinner */}
                  <div className="space-y-2">
                    <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                      Select Celebration Shift
                    </span>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {VENUE_INFO.shifts.map((shift) => {
                        const active = shiftId === shift.id;
                        return (
                          <button
                            key={shift.id}
                            type="button"
                            onClick={() =>
                              setShiftId(shift.id as "lunch" | "dinner")
                            }
                            className={`relative flex min-h-[58px] cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all touch-manipulation ${
                              active
                                ? "border-[#D4AF37] bg-[#0C0B0E] text-[#F8F5EE]"
                                : "border-[#D4AF37]/20 bg-[#0C0B0E]/50 text-[#F8F5EE]/70 hover:border-[#D4AF37]/50"
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="bookingShiftHighlight"
                                transition={{
                                  duration: 0.3,
                                  ease: LUXURY_EASE,
                                }}
                                className="absolute inset-0 rounded-2xl border-2 border-[#D4AF37] bg-[#D4AF37]/10 pointer-events-none"
                              />
                            )}
                            <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D4AF37]/15 text-[#D4AF37]">
                              {shift.id === "lunch" ? (
                                <Sun className="h-4 w-4" />
                              ) : (
                                <Moon className="h-4 w-4" />
                              )}
                            </span>
                            <div className="relative z-10">
                              <p className="text-sm font-semibold">
                                {shift.label}
                              </p>
                              <p className="font-mono text-xs text-[#D4AF37]">
                                {shift.time}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Hall Preference & Event Type */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label
                        htmlFor="booking-hall-pref"
                        className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]"
                      >
                        Hall Preference
                      </label>
                      <select
                        id="booking-hall-pref"
                        value={hallName}
                        onChange={(e) => setHallName(e.target.value)}
                        className="min-h-[48px] w-full rounded-xl border border-[#D4AF37]/25 bg-[#0C0B0E] px-4 py-3 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none touch-manipulation"
                      >
                        {HALLS.map((hall) => (
                          <option
                            key={hall.id}
                            value={hall.name}
                            className="bg-[#16141A]"
                          >
                            {hall.name} ({hall.capacityLabel})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                        Event Type
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {EVENT_TYPES.map((type) => {
                          const active = eventType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setEventType(type)}
                              className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer touch-manipulation ${
                                active
                                  ? "border-[#D4AF37] bg-[#D4AF37] text-[#0C0B0E]"
                                  : "border-[#D4AF37]/20 bg-[#0C0B0E] text-[#F8F5EE]/75 hover:border-[#D4AF37]/50"
                              }`}
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Guest Count Slider */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-4">
                      <label
                        htmlFor="booking-guest-slider"
                        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]"
                      >
                        <Users className="h-4 w-4" />
                        Expected Guest Count
                      </label>
                      <span className="rounded-full border border-[#D4AF37]/30 bg-[#0C0B0E] px-4 py-1 font-mono text-sm font-semibold text-[#F8F5EE] tabular-nums">
                        {guestCount.toLocaleString("en-PK")} Guests
                      </span>
                    </div>
                    <input
                      id="booking-guest-slider"
                      type="range"
                      min={150}
                      max={1200}
                      step={25}
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                      style={
                        {
                          "--slider-progress": `${sliderProgress}%`,
                        } as React.CSSProperties
                      }
                      className="royal-slider"
                    />
                    <div className="flex justify-between font-mono text-xs text-[#F8F5EE]/50 tabular-nums">
                      <span>150</span>
                      <span>450</span>
                      <span>750</span>
                      <span>1,000</span>
                      <span>1,200</span>
                    </div>
                  </div>

                  {/* Optional Notes */}
                  <div className="space-y-2">
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]"
                    >
                      Decor, Menu or VIP Suite Requests (Optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      placeholder="e.g., Interested in Gold Royal Barat menu, cold pyro entry, or booking multiple days..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0C0B0E] px-4 py-3 text-sm text-[#F8F5EE] placeholder:text-[#F8F5EE]/35 focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    className="btn-gold-sheen flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#D4AF37] px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#0C0B0E] hover:bg-[#E8C967] transition-colors cursor-pointer touch-manipulation"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Verify Date &amp; Reserve on WhatsApp
                  </motion.button>
                </form>
              </FadeReveal>
            </div>

            {/* Right: Gujranwala Palace Location & Direct Manager Contact */}
            <div className="lg:col-span-5 space-y-6">
              <FadeReveal delay={0.15}>
                <div className="rounded-3xl border border-[#D4AF37]/30 bg-[#16141A] p-6 sm:p-8 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#0C0B0E] text-[#D4AF37]">
                      <Crown className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                        Flagship Sanctuary
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-[#F8F5EE]">
                        Palace Location &amp; Concierge
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-4 border-t border-[#D4AF37]/20 pt-5 text-sm text-[#F8F5EE]/80">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                      <div>
                        <p className="font-semibold text-[#F8F5EE]">
                          {VENUE_INFO.address}
                        </p>
                        <p className="mt-1 text-xs text-[#F8F5EE]/60">
                          Prime Main GT Road frontage with effortless access for
                          guests arriving from Gujranwala, Sialkot, Gujrat &amp;
                          Lahore.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                      <div>
                        <p className="text-xs uppercase tracking-[0.14em] text-[#D4AF37]">
                          Direct Event Manager Desk
                        </p>
                        <p className="mt-0.5 font-mono text-base font-semibold text-[#F8F5EE]">
                          {VENUE_INFO.phoneDisplay}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                      <div>
                        <p className="text-xs uppercase tracking-[0.14em] text-[#D4AF37]">
                          Consultation &amp; Tasting Hours
                        </p>
                        <p className="mt-0.5 text-[#F8F5EE]/85">
                          {VENUE_INFO.timings}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Quick Highlights */}
                  <div className="grid grid-cols-2 gap-3 border-t border-[#D4AF37]/20 pt-5">
                    <div className="rounded-xl border border-[#D4AF37]/20 bg-[#0C0B0E] p-3.5">
                      <Car className="h-4 w-4 text-[#D4AF37]" />
                      <p className="mt-2 font-mono text-sm font-bold text-[#F8F5EE]">
                        350+ Cars
                      </p>
                      <p className="text-xs text-[#F8F5EE]/60">
                        Guarded Valet Lot
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#D4AF37]/20 bg-[#0C0B0E] p-3.5">
                      <Star className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]" />
                      <p className="mt-2 font-mono text-sm font-bold text-[#F8F5EE]">
                        {VENUE_INFO.googleRating} ★ Rated
                      </p>
                      <p className="text-xs text-[#F8F5EE]/60">
                        {VENUE_INFO.googleReviewCount}+ Family Reviews
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#1B3B2B] p-4 border border-[#8CE0B3]/25">
                    <div className="flex items-start gap-3">
                      <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#8CE0B3]" />
                      <div className="text-xs text-[#8CE0B3] leading-relaxed">
                        <strong className="block text-sm font-semibold text-[#F8F5EE]">
                          Zero-Stress Tentative Date Hold
                        </strong>
                        Schedule an in-person tour &amp; culinary tasting with our
                        management team directly via WhatsApp—no third-party
                        agents or hidden surcharges.
                      </div>
                    </div>
                  </div>

                  <a
                    href={buildWhatsAppUrl(
                      `Assalam-o-Alaikum, I would like to schedule an in-person VIP tour of ${VENUE_INFO.name} on Main GT Road, Opposite GC University, Gujranwala.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#0C0B0E] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0C0B0E] transition-colors"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    Schedule In-Person Palace Visit
                  </a>
                </div>
              </FadeReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
