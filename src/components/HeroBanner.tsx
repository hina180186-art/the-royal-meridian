"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LUXURY_EASE, MaskedTextReveal } from "./MotionPrimitives";

interface HeroBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  badgeText?: string;
  fullViewport?: boolean;
  children?: React.ReactNode;
}

export function HeroBanner({
  eyebrow,
  title,
  subtitle,
  imageSrc,
  imageAlt,
  badgeText,
  fullViewport = false,
  children,
}: HeroBannerProps) {
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 500], [0, 80]);

  return (
    <section
      className={`relative w-full overflow-hidden bg-[#0C0B0E] flex flex-col justify-end ${
        fullViewport
          ? "min-h-[100svh] pt-32 pb-10 sm:pb-14 md:pb-16"
          : "min-h-[60vh] sm:min-h-[66vh] pt-36 sm:pt-40 pb-14 sm:pb-16"
      }`}
    >
      {/* Clipped Ambient Ken Burns + Scroll Parallax Background & Gradient Stack */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      >
        <motion.div
          style={{ y: parallaxY }}
          className="absolute inset-x-0 -top-24 bottom-0 z-0"
        >
          <motion.img
            src={imageSrc}
            alt={imageAlt}
            initial={{ scale: 1.08 }}
            animate={{ scale: 1.0 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            className="h-full w-full object-cover object-center"
          />
        </motion.div>

        {/* Rich Mughal Nocturne Gradient Overlay */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#0C0B0E]/85 via-[#0C0B0E]/55 to-[#0C0B0E]" />
        <div className="absolute inset-x-0 bottom-0 z-[2] h-32 bg-gradient-to-t from-[#0C0B0E] via-[#0C0B0E]/85 to-transparent" />
        <div className="absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.12),transparent_60%)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={fullViewport ? "max-w-4xl" : "max-w-3xl"}>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: LUXURY_EASE }}
            className="mb-4 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#D4AF37]">
              <span className="h-[1px] w-6 bg-[#D4AF37]/70" />
              {eyebrow}
            </span>
            {badgeText && (
              <span className="inline-flex items-center rounded-full bg-[#1B3B2B] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8CE0B3] border border-[#8CE0B3]/25">
                <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-[#8CE0B3] animate-pulse" />
                {badgeText}
              </span>
            )}
          </motion.div>

          <MaskedTextReveal
            as="h1"
            immediate
            delay={0.08}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-[#F8F5EE] leading-[1.08]"
          >
            {title}
          </MaskedTextReveal>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.22, ease: LUXURY_EASE }}
            className="mt-4 sm:mt-5 max-w-2xl text-base sm:text-lg text-[#F8F5EE]/80 leading-relaxed"
          >
            {subtitle}
          </motion.p>
        </div>

        {children && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34, ease: LUXURY_EASE }}
            className="mt-8 sm:mt-10"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
