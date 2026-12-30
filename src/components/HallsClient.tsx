"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Crown,
  Maximize2,
  MessageCircle,
  Sparkles,
  Users,
} from "lucide-react";
import { HeroBanner } from "@/components/HeroBanner";
import {
  FadeReveal,
  LUXURY_EASE,
  MaskedTextReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
import {
  DECOR_THEMES,
  HALLS,
  VENUE_INFO,
  buildWhatsAppUrl,
} from "@/data/venueData";

export function HallsClient() {
  const [activeThemeId, setActiveThemeId] = useState<string>(DECOR_THEMES[0].id);
  const activeTheme =
    DECOR_THEMES.find((t) => t.id === activeThemeId) ?? DECOR_THEMES[0];

  return (
    <>
      {/* Hero Banner */}
      <HeroBanner
        eyebrow="Halls, Floorplans & Bespoke Decor"
        badgeText="3 Distinct Sanctuaries"
        title="Architectural Grandeur Tailored to Your Celebration"
        subtitle="From our pillarless 1,000-guest Imperial Grand Hall to the ethereal Royal Courtyard Marquee and intimate Mehndi & Nikah Lounge—each space is engineered for unforgettable sightlines and hospitality."
        imageSrc="/images/hero-halls.jpg"
        imageAlt="Architectural banquet hall set with champagne gold Chiavari seating and crystal chandeliers"
      />

      {/* Interactive Decor Theme Switcher (#F7F3EB) */}
      <section className="bg-[#F7F3EB] text-[#1A181D] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <FadeReveal>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7818]">
                <span className="h-[1px] w-6 bg-[#9A7818]" />
                Interactive Decor Atelier
              </span>
            </FadeReveal>
            <MaskedTextReveal
              as="h2"
              className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#1A181D] leading-[1.12]"
            >
              Preview Our Signature Wedding Aesthetics
            </MaskedTextReveal>
            <FadeReveal delay={0.1}>
              <p className="mt-3 text-base text-[#1A181D]/75">
                Toggle between our three signature palace styling directions to
                explore floral palettes, lighting moods, and stage architecture.
              </p>
            </FadeReveal>
          </div>

          {/* Animated Tabs with layoutId="activeTabPill" */}
          <div className="mt-8 flex flex-wrap gap-3">
            {DECOR_THEMES.map((theme) => {
              const isActive = theme.id === activeTheme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setActiveThemeId(theme.id)}
                  className={`relative min-h-[46px] rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer touch-manipulation ${
                    isActive
                      ? "text-[#0C0B0E]"
                      : "border border-[#1A181D]/15 bg-white text-[#1A181D]/80 hover:border-[#D4AF37]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeTabPill"
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="absolute inset-0 rounded-full bg-[#D4AF37] shadow-md"
                    />
                  )}
                  <span className="relative z-10">{theme.name}</span>
                </button>
              );
            })}
          </div>

          {/* Dynamic Decor Showcase Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTheme.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: LUXURY_EASE }}
              className="mt-8 grid grid-cols-1 overflow-hidden rounded-3xl border border-[#D4AF37]/35 bg-[#0C0B0E] text-[#F8F5EE] shadow-[0_24px_60px_rgba(12,11,14,0.2)] lg:grid-cols-12"
            >
              <div className="relative min-h-[280px] sm:min-h-[360px] lg:col-span-6">
                <img
                  src={activeTheme.image}
                  alt={activeTheme.name}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0C0B0E]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0C0B0E]/75"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B3B2B] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8CE0B3]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {activeTheme.idealEvent}
                  </span>

                  <h3 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-[#F8F5EE]">
                    {activeTheme.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#D4AF37]">
                    {activeTheme.subtitle}
                  </p>
                  <p className="mt-4 text-sm sm:text-base text-[#F8F5EE]/78 leading-relaxed">
                    {activeTheme.description}
                  </p>

                  {/* Palette Swatches */}
                  <div className="mt-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                      Color &amp; Material Palette
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {activeTheme.swatches.map((swatch) => (
                        <div
                          key={swatch.name}
                          className="flex items-center gap-2.5 rounded-xl border border-[#D4AF37]/20 bg-[#16141A] p-2.5"
                        >
                          <span
                            className="h-6 w-6 shrink-0 rounded-full border border-white/20"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <span className="text-xs font-medium text-[#F8F5EE]/85 leading-tight">
                            {swatch.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Specs */}
                  <div className="mt-6 space-y-3 border-t border-[#D4AF37]/20 pt-5 text-sm">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
                        Lighting Mood:{" "}
                      </span>
                      <span className="text-[#F8F5EE]/80">
                        {activeTheme.lightingMood}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
                        Stage Architecture:{" "}
                      </span>
                      <span className="text-[#F8F5EE]/80">
                        {activeTheme.stageStyle}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
                        Floral Direction:{" "}
                      </span>
                      <span className="text-[#F8F5EE]/80">
                        {activeTheme.floralSpec}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <motion.a
                    whileTap={{ scale: 0.97 }}
                    href={buildWhatsAppUrl(
                      `Assalam-o-Alaikum, I would like to book a hall tour and discuss the "${activeTheme.name}" decor theme at ${VENUE_INFO.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-sheen inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#D4AF37] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0C0B0E] hover:bg-[#E8C967] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Request {activeTheme.name} Mood Board
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Detailed Floorplan & Architectural Specs for all 3 Halls (#0C0B0E) */}
      <section className="bg-[#0C0B0E] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <FadeReveal>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                <span className="h-[1px] w-6 bg-[#D4AF37]" />
                Technical Specifications
              </span>
            </FadeReveal>
            <MaskedTextReveal
              as="h2"
              className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#F8F5EE] leading-[1.12]"
            >
              Hall Capacities &amp; Floorplan Dimensions
            </MaskedTextReveal>
          </div>

          <StaggerGroup className="mt-12 space-y-10">
            {HALLS.map((hall, idx) => (
              <StaggerItem key={hall.id}>
                <div
                  id={hall.id}
                  className="scroll-mt-28 overflow-hidden rounded-3xl border border-[#D4AF37]/25 bg-[#16141A]"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div
                      className={`relative min-h-[300px] sm:min-h-[380px] lg:col-span-5 ${
                        idx % 2 === 1 ? "lg:order-2" : ""
                      }`}
                    >
                      <img
                        src={hall.image}
                        alt={hall.name}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center rounded-full bg-[#1B3B2B]/95 px-3.5 py-1.5 font-mono text-xs font-semibold text-[#8CE0B3] border border-[#8CE0B3]/25">
                          {hall.capacityLabel}
                        </span>
                      </div>
                    </div>

                    <div
                      className={`p-6 sm:p-10 lg:col-span-7 flex flex-col justify-between ${
                        idx % 2 === 1 ? "lg:order-1" : ""
                      }`}
                    >
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                          {hall.subtitle}
                        </p>
                        <h3 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F8F5EE]">
                          {hall.name}
                        </h3>
                        <p className="mt-3 text-base text-[#F8F5EE]/75 leading-relaxed">
                          {hall.description}
                        </p>

                        {/* Architectural Metric Grid */}
                        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                          <div className="rounded-xl border border-[#D4AF37]/20 bg-[#0C0B0E] p-3.5">
                            <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#D4AF37]">
                              <Maximize2 className="h-3.5 w-3.5" />
                              Floor Area
                            </div>
                            <p className="mt-1.5 font-mono text-sm font-semibold text-[#F8F5EE]">
                              {hall.areaSqFt}
                            </p>
                          </div>

                          <div className="rounded-xl border border-[#D4AF37]/20 bg-[#0C0B0E] p-3.5">
                            <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#D4AF37]">
                              <Users className="h-3.5 w-3.5" />
                              Round Table
                            </div>
                            <p className="mt-1.5 font-mono text-sm font-semibold text-[#F8F5EE] tabular-nums">
                              {hall.roundTableCapacity} Guests
                            </p>
                          </div>

                          <div className="rounded-xl border border-[#D4AF37]/20 bg-[#0C0B0E] p-3.5">
                            <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#D4AF37]">
                              <Crown className="h-3.5 w-3.5" />
                              VIP Lounge
                            </div>
                            <p className="mt-1.5 font-mono text-sm font-semibold text-[#F8F5EE] tabular-nums">
                              {hall.vipLoungeCapacity} Guests
                            </p>
                          </div>

                          <div className="rounded-xl border border-[#D4AF37]/20 bg-[#0C0B0E] p-3.5">
                            <div className="text-[11px] uppercase tracking-[0.14em] text-[#D4AF37]">
                              Ceiling Height
                            </div>
                            <p className="mt-1.5 font-mono text-sm font-semibold text-[#F8F5EE]">
                              {hall.ceilingHeight}
                            </p>
                          </div>
                        </div>

                        {/* Bridal Suite & Features */}
                        <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          <div className="flex items-start gap-2 text-sm text-[#F8F5EE]/85">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                            <span>{hall.bridalSuite}</span>
                          </div>
                          <div className="flex items-start gap-2 text-sm text-[#F8F5EE]/85">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                            <span>{hall.chandeliers}</span>
                          </div>
                          {hall.features.map((feat) => (
                            <div
                              key={feat}
                              className="flex items-start gap-2 text-sm text-[#F8F5EE]/75"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#D4AF37]/20 pt-6">
                        <div className="flex flex-wrap gap-2">
                          {hall.idealFor.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-[#D4AF37]/25 bg-[#0C0B0E] px-3 py-1 text-xs text-[#F8F5EE]/80"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <motion.a
                          whileTap={{ scale: 0.97 }}
                          href={buildWhatsAppUrl(
                            `Assalam-o-Alaikum, I would like to book a private VIP tour of "${hall.name}" (${hall.capacityLabel}) at ${VENUE_INFO.name}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-gold-sheen inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#0C0B0E] hover:bg-[#E8C967] transition-colors"
                        >
                          <MessageCircle className="h-4 w-4" />
                          Book Hall Tour on WhatsApp
                        </motion.a>
                      </div>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
}
