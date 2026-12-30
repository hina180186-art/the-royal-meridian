"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, MessageCircle, Sparkles, Users } from "lucide-react";
import {
  EVENT_TYPES,
  MENU_TIERS,
  VENUE_INFO,
  buildWhatsAppUrl,
  formatPKR,
  type EventType,
} from "@/data/venueData";
import {
  FadeReveal,
  LUXURY_EASE,
  MaskedTextReveal,
  StaggerGroup,
  StaggerItem,
} from "./MotionPrimitives";

export function CateringEstimator() {
  const [eventType, setEventType] = useState<EventType>("Barat");
  const [guestCount, setGuestCount] = useState<number>(650);
  const [selectedTierId, setSelectedTierId] = useState<string>("gold-royal");

  const selectedTier = useMemo(
    () => MENU_TIERS.find((t) => t.id === selectedTierId) ?? MENU_TIERS[1],
    [selectedTierId]
  );

  const totalPKR = guestCount * selectedTier.pricePerHead;
  const sliderProgress = ((guestCount - 150) / (1200 - 150)) * 100;

  const whatsappMessage = [
    `Assalam-o-Alaikum, I would like to lock a catering estimate & check date availability at ${VENUE_INFO.name}:`,
    `• Event Type: ${eventType}`,
    `• Guest Count: ${guestCount.toLocaleString("en-PK")} Guests`,
    `• Selected Menu Tier: ${selectedTier.name} (${formatPKR(selectedTier.pricePerHead)}/head)`,
    `• Estimated Total: ${formatPKR(totalPKR)}`,
    ``,
    `Please share available dates and confirm package inclusions.`,
  ].join("\n");

  return (
    <section
      id="catering-estimator"
      className="relative bg-[#F7F3EB] text-[#1A181D] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <FadeReveal>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7818]">
              <span className="h-[1px] w-6 bg-[#9A7818]" />
              Interactive Catering &amp; Event Estimator
            </span>
          </FadeReveal>
          <MaskedTextReveal
            as="h2"
            className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#1A181D] leading-[1.12]"
          >
            Curate Your Royal Feast with Transparent PKR Pricing
          </MaskedTextReveal>
          <FadeReveal delay={0.1}>
            <p className="mt-4 text-base text-[#1A181D]/75 leading-relaxed">
              Select your celebration style, adjust your expected guest count, and
              compare our three chef-led banquet tiers in real time.
            </p>
          </FadeReveal>
        </div>

        {/* Controls Card: Event Type Pills + Guest Count Slider */}
        <FadeReveal delay={0.15}>
          <div className="mt-10 rounded-2xl border border-[#D4AF37]/35 bg-white/80 p-5 sm:p-8 shadow-[0_20px_50px_rgba(26,24,29,0.06)] backdrop-blur-sm">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              {/* Event Type Pills */}
              <div className="lg:col-span-6 space-y-3">
                <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#1A181D]/65">
                  1. Celebration Type
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {EVENT_TYPES.map((type) => {
                    const active = eventType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setEventType(type)}
                        className={`relative min-h-[44px] rounded-full px-5 py-2.5 text-sm font-semibold transition-colors cursor-pointer touch-manipulation ${
                          active
                            ? "text-[#0C0B0E]"
                            : "border border-[#1A181D]/15 bg-[#F7F3EB] text-[#1A181D]/80 hover:border-[#D4AF37]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="estimatorEventPill"
                            transition={{ duration: 0.35, ease: LUXURY_EASE }}
                            className="absolute inset-0 rounded-full bg-[#D4AF37] shadow-sm"
                          />
                        )}
                        <span className="relative z-10">{type}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Guest Count Slider */}
              <div className="lg:col-span-6 space-y-2">
                <div className="flex items-center justify-between gap-4">
                  <label
                    htmlFor="home-guest-slider"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#1A181D]/65"
                  >
                    <Users className="h-4 w-4 text-[#9A7818]" />
                    2. Estimated Guests
                  </label>
                  <div className="rounded-full bg-[#0C0B0E] px-4 py-1.5 font-mono text-sm sm:text-base font-semibold text-[#D4AF37] tabular-nums">
                    {guestCount.toLocaleString("en-PK")} Guests
                  </div>
                </div>

                <div className="pt-1">
                  <input
                    id="home-guest-slider"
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
                    aria-label="Estimated guest count"
                  />
                  <div className="flex justify-between font-mono text-xs text-[#1A181D]/55 tabular-nums">
                    <span>150</span>
                    <span>450</span>
                    <span>750</span>
                    <span>1,000</span>
                    <span>1,200</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeReveal>

        {/* 3 Menu Tier Cards */}
        <StaggerGroup className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {MENU_TIERS.map((tier) => {
            const isSelected = tier.id === selectedTier.id;
            const isMostBooked = tier.badge === "MOST BOOKED FOR BARAT";

            return (
              <StaggerItem key={tier.id}>
                <motion.div
                  whileTap={{ scale: 0.985 }}
                  onClick={() => setSelectedTierId(tier.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedTierId(tier.id);
                    }
                  }}
                  className={`relative flex h-full cursor-pointer flex-col justify-between rounded-2xl p-6 sm:p-7 transition-all duration-300 ${
                    isSelected
                      ? "bg-[#0C0B0E] text-[#F8F5EE] border-2 border-[#D4AF37] shadow-[0_24px_60px_rgba(12,11,14,0.22)]"
                      : "bg-white text-[#1A181D] border border-[#1A181D]/12 hover:border-[#D4AF37]/70"
                  }`}
                >
                  <div>
                    <div className="flex min-h-[28px] items-center justify-between gap-2">
                      {tier.badge ? (
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] ${
                            isMostBooked
                              ? "bg-[#D4AF37] text-[#0C0B0E]"
                              : isSelected
                              ? "bg-[#1B3B2B] text-[#8CE0B3]"
                              : "bg-[#1A181D] text-[#D4AF37]"
                          }`}
                        >
                          <Sparkles className="h-3 w-3" />
                          {tier.badge}
                        </span>
                      ) : (
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A7818]">
                          Curated Tier
                        </span>
                      )}

                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full border ${
                          isSelected
                            ? "border-[#D4AF37] bg-[#D4AF37] text-[#0C0B0E]"
                            : "border-[#1A181D]/20"
                        }`}
                      >
                        {isSelected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold">
                      {tier.name}
                    </h3>
                    <p
                      className={`mt-1 text-sm ${
                        isSelected ? "text-[#F8F5EE]/70" : "text-[#1A181D]/65"
                      }`}
                    >
                      {tier.tagline}
                    </p>

                    <div className="mt-5 flex items-baseline gap-2 border-b border-[#D4AF37]/25 pb-5">
                      <span
                        className={`font-mono text-2xl sm:text-3xl font-bold tabular-nums ${
                          isSelected ? "text-[#D4AF37]" : "text-[#1A181D]"
                        }`}
                      >
                        {formatPKR(tier.pricePerHead)}
                      </span>
                      <span
                        className={`text-xs uppercase tracking-[0.14em] ${
                          isSelected ? "text-[#F8F5EE]/60" : "text-[#1A181D]/55"
                        }`}
                      >
                        / per head
                      </span>
                    </div>

                    <ul className="mt-5 space-y-3 text-sm">
                      {tier.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                          <span
                            className={
                              isSelected ? "text-[#F8F5EE]/85" : "text-[#1A181D]/80"
                            }
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-2">
                    <span
                      className={`flex min-h-[44px] w-full items-center justify-center rounded-full text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                        isSelected
                          ? "bg-[#D4AF37] text-[#0C0B0E]"
                          : "border border-[#1A181D]/20 text-[#1A181D] hover:border-[#D4AF37]"
                      }`}
                    >
                      {isSelected ? "Selected Menu Tier" : `Select ${tier.name}`}
                    </span>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Live PKR Total Box + WhatsApp CTA */}
        <FadeReveal delay={0.18}>
          <div className="mt-8 rounded-2xl border border-[#D4AF37]/40 bg-[#0C0B0E] p-6 sm:p-8 text-[#F8F5EE] shadow-[0_24px_60px_rgba(12,11,14,0.28)]">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-[#D4AF37]">
                  <span>Estimated {eventType} Banquet</span>
                  <span className="text-[#F8F5EE]/35">•</span>
                  <span className="font-mono tabular-nums text-[#8CE0B3]">
                    {guestCount.toLocaleString("en-PK")} Guests ×{" "}
                    {formatPKR(selectedTier.pricePerHead)}
                  </span>
                </div>
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-mono text-3xl sm:text-4xl md:text-5xl font-bold text-[#F8F5EE] tabular-nums">
                    {formatPKR(totalPKR)}
                  </span>
                  <span className="text-xs text-[#F8F5EE]/60">
                    Includes hall seating, HVAC &amp; dual generator backup
                  </span>
                </div>
              </div>

              <motion.a
                whileTap={{ scale: 0.97 }}
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-sheen inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2.5 rounded-full bg-[#D4AF37] px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#0C0B0E] transition-colors hover:bg-[#E8C967]"
              >
                <MessageCircle className="h-5 w-5" />
                Lock This Quote &amp; Check Date on WhatsApp
              </motion.a>
            </div>
          </div>
        </FadeReveal>
      </div>
    </section>
  );
}
