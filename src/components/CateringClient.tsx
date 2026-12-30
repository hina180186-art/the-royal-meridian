"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  ChefHat,
  MessageCircle,
  Plus,
  Sparkles,
  Users,
  UtensilsCrossed,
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
  CATERING_ADDONS,
  MENU_TIERS,
  VENUE_INFO,
  buildWhatsAppUrl,
  formatPKR,
} from "@/data/venueData";

export function CateringClient() {
  const [selectedTierId, setSelectedTierId] = useState<string>("gold-royal");
  const [guestCount, setGuestCount] = useState<number>(650);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([
    "cold-pyro-entry",
  ]);

  const selectedTier = useMemo(
    () => MENU_TIERS.find((t) => t.id === selectedTierId) ?? MENU_TIERS[1],
    [selectedTierId]
  );

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const baseTotal = guestCount * selectedTier.pricePerHead;
  const activeAddonObjects = CATERING_ADDONS.filter((a) =>
    selectedAddons.includes(a.id)
  );
  const addonsTotal = activeAddonObjects.reduce((sum, a) => sum + a.price, 0);
  const grandTotal = baseTotal + addonsTotal;
  const sliderProgress = ((guestCount - 150) / (1200 - 150)) * 100;

  const whatsappMessage = [
    `Assalam-o-Alaikum, I have configured a custom royal catering menu for ${VENUE_INFO.name}:`,
    `• Menu Tier: ${selectedTier.name} (${formatPKR(selectedTier.pricePerHead)}/head)`,
    `• Guest Count: ${guestCount.toLocaleString("en-PK")} Guests`,
    `• Base Catering Total: ${formatPKR(baseTotal)}`,
    `• Live Add-On Stations: ${
      activeAddonObjects.length > 0
        ? activeAddonObjects
            .map((a) => `${a.name} (+${formatPKR(a.price)})`)
            .join(", ")
        : "None selected"
    }`,
    `• Grand Estimated Total: ${formatPKR(grandTotal)}`,
    ``,
    `Please confirm tasting appointment & date availability.`,
  ].join("\n");

  return (
    <>
      <HeroBanner
        eyebrow="Royal Kitchen & Live Culinary Stations"
        badgeText="100% Zabiha Halal • In-House Master Chefs"
        title="A Feast Crafted by Master Culinary Artisans"
        subtitle="From 24-hour slow-simmered Chinioti Mutton Kunna and saffron Afghani Pulao to live charcoal BBQ and steaming Kashmiri Chai—every dish is prepared fresh inside our palace kitchens."
        imageSrc="/images/catering-feast.jpg"
        imageAlt="Royal Pakistani wedding dinner spread with Mutton Kunna, Afghani Pulao, and charcoal seekh kababs"
      />

      {/* Full Itemized Course Breakdowns (#F7F3EB) */}
      <section className="bg-[#F7F3EB] text-[#1A181D] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <FadeReveal>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7818]">
                  <span className="h-[1px] w-6 bg-[#9A7818]" />
                  Three Royal Banquet Tiers
                </span>
              </FadeReveal>
              <MaskedTextReveal
                as="h2"
                className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#1A181D] leading-[1.12]"
              >
                Full Itemized Pakistani &amp; Continental Courses
              </MaskedTextReveal>
            </div>
            <FadeReveal delay={0.1}>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-white px-4 py-2 text-xs font-semibold text-[#1A181D]">
                <ChefHat className="h-4 w-4 text-[#9A7818]" />
                Select a tier below to customize your quote
              </div>
            </FadeReveal>
          </div>

          {/* Tier Selection Tabs */}
          <div className="mt-8 flex flex-wrap gap-3">
            {MENU_TIERS.map((tier) => {
              const isSelected = tier.id === selectedTier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedTierId(tier.id)}
                  className={`relative min-h-[48px] rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer touch-manipulation ${
                    isSelected
                      ? "text-[#0C0B0E]"
                      : "border border-[#1A181D]/15 bg-white text-[#1A181D]/80 hover:border-[#D4AF37]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="cateringTierPill"
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="absolute inset-0 rounded-full bg-[#D4AF37] shadow-md"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <span>{tier.name}</span>
                    <span className="font-mono text-xs opacity-85 tabular-nums">
                      ({formatPKR(tier.pricePerHead)})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Tier Full Course Breakdown */}
          <div className="mt-8 rounded-3xl border border-[#D4AF37]/35 bg-[#0C0B0E] p-6 sm:p-10 text-[#F8F5EE] shadow-[0_24px_60px_rgba(12,11,14,0.2)]">
            <div className="flex flex-col gap-4 border-b border-[#D4AF37]/20 pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#F8F5EE]">
                    {selectedTier.name}
                  </h3>
                  {selectedTier.badge && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#D4AF37] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0C0B0E]">
                      <Sparkles className="h-3 w-3" />
                      {selectedTier.badge}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-[#F8F5EE]/70">
                  {selectedTier.tagline}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <span className="font-mono text-3xl font-bold text-[#D4AF37] tabular-nums">
                  {formatPKR(selectedTier.pricePerHead)}
                </span>
                <span className="block text-xs uppercase tracking-[0.16em] text-[#F8F5EE]/60">
                  Per Head Inclusive
                </span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {selectedTier.courses.map((course) => (
                <div
                  key={course.category}
                  className="rounded-2xl border border-[#D4AF37]/20 bg-[#16141A] p-5"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                    <UtensilsCrossed className="h-3.5 w-3.5" />
                    {course.category}
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#F8F5EE]/85">
                    {course.items.map((dish) => (
                      <li key={dish} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                        <span>{dish}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Live Dish & Add-On Station Configurator (#0C0B0E) */}
      <section className="bg-[#0C0B0E] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <FadeReveal>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                <span className="h-[1px] w-6 bg-[#D4AF37]" />
                Bespoke Live Stations &amp; Finale
              </span>
            </FadeReveal>
            <MaskedTextReveal
              as="h2"
              className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#F8F5EE] leading-[1.12]"
            >
              Configure Live Add-On Stations &amp; Guest Count
            </MaskedTextReveal>
          </div>

          <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CATERING_ADDONS.map((addon) => {
              const active = selectedAddons.includes(addon.id);
              return (
                <StaggerItem key={addon.id}>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.985 }}
                    onClick={() => toggleAddon(addon.id)}
                    className={`flex h-full w-full cursor-pointer flex-col justify-between rounded-2xl p-6 text-left transition-all touch-manipulation ${
                      active
                        ? "border-2 border-[#D4AF37] bg-[#16141A] shadow-[0_16px_45px_rgba(212,175,55,0.12)]"
                        : "border border-[#D4AF37]/22 bg-[#16141A]/70 hover:border-[#D4AF37]/55"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-sm font-bold text-[#D4AF37] tabular-nums">
                          +{formatPKR(addon.price)}
                        </span>
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-full border ${
                            active
                              ? "border-[#D4AF37] bg-[#D4AF37] text-[#0C0B0E]"
                              : "border-[#D4AF37]/35 text-[#D4AF37]"
                          }`}
                        >
                          {active ? (
                            <Check className="h-4 w-4 stroke-[3]" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-semibold text-[#F8F5EE]">
                        {addon.name}
                      </h3>
                      <p className="mt-2 text-sm text-[#F8F5EE]/72 leading-relaxed">
                        {addon.description}
                      </p>
                    </div>

                    <span
                      className={`mt-6 inline-flex min-h-[38px] items-center justify-center rounded-full px-4 text-xs font-semibold uppercase tracking-[0.16em] ${
                        active
                          ? "bg-[#1B3B2B] text-[#8CE0B3]"
                          : "border border-[#D4AF37]/25 text-[#F8F5EE]/75"
                      }`}
                    >
                      {active ? "Added to Quote" : "Tap to Add Station"}
                    </span>
                  </motion.button>
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          {/* Guest Count Slider & Final Live Quote Bar */}
          <FadeReveal delay={0.15}>
            <div className="mt-10 rounded-3xl border border-[#D4AF37]/35 bg-[#16141A] p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6 space-y-2">
                  <div className="flex items-center justify-between gap-4">
                    <label
                      htmlFor="catering-guest-slider"
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]"
                    >
                      <Users className="h-4 w-4" />
                      Guest Count
                    </label>
                    <span className="rounded-full border border-[#D4AF37]/30 bg-[#0C0B0E] px-4 py-1 font-mono text-sm font-semibold text-[#F8F5EE] tabular-nums">
                      {guestCount.toLocaleString("en-PK")} Guests
                    </span>
                  </div>
                  <input
                    id="catering-guest-slider"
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

                <div className="lg:col-span-6 flex flex-col gap-5 border-t border-[#D4AF37]/20 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-[#F8F5EE]/75">
                      <span>
                        {selectedTier.name} ({guestCount.toLocaleString("en-PK")}{" "}
                        × {formatPKR(selectedTier.pricePerHead)})
                      </span>
                      <span className="font-mono tabular-nums text-[#F8F5EE]">
                        {formatPKR(baseTotal)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#F8F5EE]/75">
                      <span>
                        Add-On Stations ({activeAddonObjects.length} selected)
                      </span>
                      <span className="font-mono tabular-nums text-[#F8F5EE]">
                        {formatPKR(addonsTotal)}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between border-t border-[#D4AF37]/25 pt-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                        Grand Estimated Quote
                      </span>
                      <span className="font-mono text-2xl sm:text-3xl font-bold text-[#D4AF37] tabular-nums">
                        {formatPKR(grandTotal)}
                      </span>
                    </div>
                  </div>

                  <motion.a
                    whileTap={{ scale: 0.97 }}
                    href={buildWhatsAppUrl(whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold-sheen flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-[#D4AF37] px-6 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.15em] text-[#0C0B0E] hover:bg-[#E8C967] transition-colors"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Send Custom Menu Quote to WhatsApp
                  </motion.a>
                </div>
              </div>
            </div>
          </FadeReveal>
        </div>
      </section>
    </>
  );
}
