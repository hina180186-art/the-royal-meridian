"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  MessageCircle,
  X,
} from "lucide-react";
import { HeroBanner } from "@/components/HeroBanner";
import { FadeReveal, LUXURY_EASE, MaskedTextReveal } from "@/components/MotionPrimitives";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  VENUE_INFO,
  buildWhatsAppUrl,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/venueData";

export function GalleryClient() {
  const [activeCategory, setActiveCategory] =
    useState<GalleryCategory>("All Events");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === "All Events"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const activeLightboxItem: GalleryItem | null =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxIndex]);

  return (
    <>
      <HeroBanner
        eyebrow="Editorial Lookbook & Real Weddings"
        badgeText="Curated Visual Archive"
        title="Moments Captured in Timeless Splendor"
        subtitle="Step inside real Barat processions, luminous Ivory Walima receptions, vibrant Marigold Mehndi nights, and signature culinary displays hosted at The Royal Meridian."
        imageSrc="/images/gallery-walima.jpg"
        imageAlt="Ivory and crystal Walima reception stage at The Royal Meridian"
      />

      <section className="bg-[#0C0B0E] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <FadeReveal>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                <span className="h-[1px] w-6 bg-[#D4AF37]" />
                Filter By Celebration
              </span>
            </FadeReveal>
            <MaskedTextReveal
              as="h2"
              className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#F8F5EE] leading-[1.12]"
            >
              The Royal Meridian Lookbook
            </MaskedTextReveal>
          </div>

          {/* Animated Category Filter Bar with layoutId="activeTabPill" */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`relative min-h-[44px] rounded-full px-5 py-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer touch-manipulation ${
                    isActive
                      ? "text-[#0C0B0E]"
                      : "border border-[#D4AF37]/25 bg-[#16141A] text-[#F8F5EE]/80 hover:border-[#D4AF37]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeTabPill"
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="absolute inset-0 rounded-full bg-[#D4AF37]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          {/* Responsive Masonry-Inspired Gallery with AnimatePresence mode="popLayout" */}
          <motion.div
            layout
            className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.45, ease: LUXURY_EASE }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => setLightboxIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setLightboxIndex(idx);
                    }
                  }}
                  className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#16141A] cursor-pointer transition-colors hover:border-[#D4AF37]/65"
                >
                  <div
                    className={`relative w-full overflow-hidden ${
                      item.aspect === "portrait"
                        ? "aspect-[3/4]"
                        : "aspect-[16/11]"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0C0B0E] via-[#0C0B0E]/20 to-transparent"
                    />

                    <span className="absolute top-3.5 left-3.5 rounded-full bg-[#0C0B0E]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D4AF37] border border-[#D4AF37]/30 backdrop-blur-sm">
                      {item.category}
                    </span>

                    <span className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#0C0B0E]/75 text-[#F8F5EE] opacity-85 transition-opacity group-hover:opacity-100 border border-[#D4AF37]/30">
                      <Expand className="h-4 w-4 text-[#D4AF37]" />
                    </span>

                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#D4AF37]">
                        {item.venue}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-[#F8F5EE]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#F8F5EE]/75">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0B0E]/95 p-4 backdrop-blur-xl sm:p-6"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#D4AF37]/35 bg-[#16141A] shadow-2xl"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-[#D4AF37]/20 px-4 py-3 sm:px-6">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                    {activeLightboxItem.category} • {activeLightboxItem.venue}
                  </span>
                  <h4 className="font-display text-xl sm:text-2xl font-semibold text-[#F8F5EE]">
                    {activeLightboxItem.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#0C0B0E] text-[#F8F5EE] hover:border-[#D4AF37]"
                >
                  <X className="h-5 w-5 text-[#D4AF37]" />
                </button>
              </div>

              {/* Image Viewport */}
              <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#0C0B0E] p-2 sm:p-4">
                <img
                  src={activeLightboxItem.image}
                  alt={activeLightboxItem.title}
                  className="max-h-[58vh] w-auto rounded-xl object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((prev) =>
                          prev === null
                            ? 0
                            : (prev - 1 + filteredItems.length) %
                              filteredItems.length
                        )
                      }
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#16141A]/90 text-[#F8F5EE] hover:bg-[#D4AF37] hover:text-[#0C0B0E] transition-colors"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((prev) =>
                          prev === null ? 0 : (prev + 1) % filteredItems.length
                        )
                      }
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#16141A]/90 text-[#F8F5EE] hover:bg-[#D4AF37] hover:text-[#0C0B0E] transition-colors"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Footer Action */}
              <div className="flex flex-col gap-4 border-t border-[#D4AF37]/20 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <p className="text-sm text-[#F8F5EE]/80">
                  {activeLightboxItem.caption}
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `Assalam-o-Alaikum, I loved the "${activeLightboxItem.title}" (${activeLightboxItem.venue}) setup in your gallery and would like pricing details for ${VENUE_INFO.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-sheen inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#0C0B0E] hover:bg-[#E8C967]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Inquire About This Look
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
