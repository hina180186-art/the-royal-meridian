import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Car,
  Crown,
  MapPin,
  Quote,
  Star,
  Wind,
  Zap,
} from "lucide-react";
import { HeroBanner } from "@/components/HeroBanner";
import { QuickBookingBar } from "@/components/QuickBookingBar";
import { CateringEstimator } from "@/components/CateringEstimator";
import {
  AnimatedCounter,
  FadeReveal,
  LuxuryCard,
  MaskedTextReveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
import {
  AMENITIES,
  HALLS,
  STATS,
  TESTIMONIALS,
  VENUE_INFO,
} from "@/data/venueData";

const AMENITY_ICONS = {
  Car,
  Zap,
  Crown,
  Wind,
} as const;

export default function HomePage() {
  return (
    <>
      {/* 1. Full-Viewport Hero Banner + Floating Glassmorphic Quick-Booking Bar */}
      <HeroBanner
        fullViewport
        eyebrow={VENUE_INFO.shortLocation}
        badgeText="2026–2027 Wedding Dates Open"
        title="Where Royal Heritage Meets Modern Grandeur"
        subtitle="Gujranwala's 5-star wedding palace, grand marquee, and boutique banquet sanctuary—crafted for unforgettable Barat, Walima, and Mehndi celebrations on Main GT Road."
        imageSrc="/images/hero-palace.jpg"
        imageAlt="The Royal Meridian Palace crystal chandelier grand banquet hall"
      >
        <QuickBookingBar />
      </HeroBanner>

      {/* 2. Signature Halls Bento Showcase (#0C0B0E) */}
      <section className="bg-[#0C0B0E] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <FadeReveal>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                  <span className="h-[1px] w-6 bg-[#D4AF37]" />
                  Architectural Sanctuaries
                </span>
              </FadeReveal>
              <MaskedTextReveal
                as="h2"
                className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#F8F5EE] leading-[1.12]"
              >
                Three Signature Halls Tailored to Your Gathering
              </MaskedTextReveal>
            </div>

            <FadeReveal delay={0.1}>
              <Link
                href="/halls"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#16141A] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] transition-colors hover:bg-[#D4AF37] hover:text-[#0C0B0E]"
              >
                Explore Floorplans &amp; Decor
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </FadeReveal>
          </div>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HALLS.map((hall) => (
              <StaggerItem key={hall.id}>
                <LuxuryCard className="group relative overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#16141A] transition-colors duration-300 hover:border-[#D4AF37]/60">
                  <Link href={`/halls#${hall.id}`} className="block">
                    <div className="relative aspect-[4/5] w-full overflow-hidden">
                      <img
                        src={hall.image}
                        alt={`${hall.name} — ${hall.capacityLabel}`}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0C0B0E] via-[#0C0B0E]/35 to-transparent"
                      />

                      {/* Capacity Pill */}
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center rounded-full bg-[#1B3B2B]/95 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8CE0B3] border border-[#8CE0B3]/25 backdrop-blur-sm">
                          {hall.capacityLabel}
                        </span>
                      </div>

                      {/* Card Footer Overlay */}
                      <div className="absolute inset-x-0 bottom-0 p-6">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                          {hall.subtitle}
                        </p>
                        <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#F8F5EE]">
                          {hall.name}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-sm text-[#F8F5EE]/75">
                          {hall.description}
                        </p>
                        <div className="mt-4 flex items-center justify-between border-t border-[#D4AF37]/20 pt-3.5 text-xs font-medium text-[#D4AF37]">
                          <span className="font-mono text-[#F8F5EE]/75">
                            {hall.areaSqFt} • {hall.ceilingHeight}
                          </span>
                          <span className="inline-flex items-center gap-1 uppercase tracking-[0.15em] group-hover:translate-x-1 transition-transform">
                            Inspect
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </LuxuryCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 3. Interactive Per-Head Event & Catering Estimator (#F7F3EB Ivory section) */}
      <CateringEstimator />

      {/* 4. Exclusive Amenities & Animated Stat Counters (#0C0B0E) */}
      <section className="bg-[#0C0B0E] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <FadeReveal>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                <span className="h-[1px] w-6 bg-[#D4AF37]" />
                Hospitality Without Compromise
              </span>
            </FadeReveal>
            <MaskedTextReveal
              as="h2"
              className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#F8F5EE] leading-[1.12]"
            >
              Engineered for Effortless 5-Star Hosting
            </MaskedTextReveal>
          </div>

          {/* Stat Counters: grid-cols-2 lg:grid-cols-4 */}
          <StaggerGroup className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {STATS.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="h-full rounded-2xl border border-[#D4AF37]/25 bg-[#16141A] p-5 sm:p-6">
                  <div className="font-mono text-3xl sm:text-4xl lg:text-5xl font-bold text-[#D4AF37]">
                    <AnimatedCounter
                      target={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                    />
                  </div>
                  <p className="mt-2 font-display text-lg sm:text-xl font-semibold text-[#F8F5EE]">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs text-[#F8F5EE]/60">{stat.sublabel}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* 4 Luxury Amenity Cards: grid-cols-1 sm:grid-cols-2 */}
          <StaggerGroup className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {AMENITIES.map((amenity) => {
              const Icon = AMENITY_ICONS[amenity.iconName];
              return (
                <StaggerItem key={amenity.id}>
                  <LuxuryCard className="h-full rounded-2xl border border-[#D4AF37]/22 bg-[#16141A] p-6 sm:p-8 transition-colors hover:border-[#D4AF37]/55">
                    <div className="flex items-start gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#0C0B0E] text-[#D4AF37]">
                        <Icon className="h-6 w-6" />
                      </span>
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-[#F8F5EE]">
                          {amenity.title}
                        </h3>
                        <p className="mt-2 text-sm sm:text-base text-[#F8F5EE]/72 leading-relaxed">
                          {amenity.description}
                        </p>
                      </div>
                    </div>
                  </LuxuryCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 5. Verified Family Testimonials & 4.9 Google Rating Strip */}
      <section className="border-t border-[#D4AF37]/20 bg-[#F7F3EB] text-[#1A181D] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Google Rating Banner Strip */}
          <FadeReveal>
            <div className="flex flex-col gap-5 rounded-2xl border border-[#D4AF37]/40 bg-[#0C0B0E] p-6 sm:p-8 text-[#F8F5EE] md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-1 text-[#D4AF37]">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className="h-5 w-5 fill-[#D4AF37] text-[#D4AF37]"
                    />
                  ))}
                </div>
                <div>
                  <p className="font-mono text-lg sm:text-xl font-bold text-[#F8F5EE]">
                    {VENUE_INFO.googleRating} ★ Google Rating{" "}
                    <span className="text-[#D4AF37]">
                      ({VENUE_INFO.googleReviewCount}+ Verified Reviews)
                    </span>
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs sm:text-sm text-[#F8F5EE]/70">
                    <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
                    {VENUE_INFO.address}
                  </p>
                </div>
              </div>

              <Link
                href="/book"
                className="btn-gold-sheen inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0C0B0E] hover:bg-[#E8C967] transition-colors"
              >
                Book VIP Palace Tour
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </FadeReveal>

          <div className="mt-14 max-w-2xl">
            <FadeReveal>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7818]">
                <span className="h-[1px] w-6 bg-[#9A7818]" />
                Cherished Memories
              </span>
            </FadeReveal>
            <MaskedTextReveal
              as="h2"
              className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#1A181D] leading-[1.12]"
            >
              Trusted by Distinguished Families Across Punjab
            </MaskedTextReveal>
          </div>

          <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <StaggerItem key={item.id}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#1A181D]/12 bg-white p-6 sm:p-8 shadow-[0_12px_36px_rgba(26,24,29,0.05)]">
                  <div>
                    <Quote className="h-7 w-7 text-[#D4AF37]" />
                    <p className="mt-4 text-base text-[#1A181D]/85 leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#1A181D]/10 pt-4">
                    <p className="font-display text-xl font-semibold text-[#1A181D]">
                      {item.family}
                    </p>
                    <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.14em] text-[#9A7818]">
                      {item.event}
                    </p>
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
