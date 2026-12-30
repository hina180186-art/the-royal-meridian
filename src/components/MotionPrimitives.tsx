"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  type HTMLMotionProps,
} from "framer-motion";

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
} as const;

/**
 * 1. Top Gold Scroll Progress Hairline
 * Fixed 2px champagne-gold bar pinned to top-0 left-0 right-0 z-50.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#B8891F] via-[#E8C967] to-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.65)] pointer-events-none"
      style={{ scaleX }}
    />
  );
}

/**
 * 2. Masked Editorial Headline Reveal
 * Wraps H1 / H2 inside an overflow-hidden container and animates from y: "100%", opacity: 0 to y: "0%", opacity: 1.
 */
interface MaskedTextRevealProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "div";
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function MaskedTextReveal({
  children,
  as = "h2",
  className = "",
  delay = 0,
  immediate = false,
}: MaskedTextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });
  const Tag = motion[as];
  const shouldReveal = immediate || isInView;

  return (
    <div ref={containerRef} className="overflow-hidden">
      <Tag
        initial={{ y: "100%", opacity: 0 }}
        animate={shouldReveal ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
        transition={{
          duration: 0.85,
          delay,
          ease: LUXURY_EASE,
        }}
        className={className}
      >
        {children}
      </Tag>
    </div>
  );
}

/**
 * 4. Staggered Bento, Hall & Menu Cascades
 */
interface StaggerGroupProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerGroup({
  children,
  className = "",
  staggerDelay = 0.12,
  ...rest
}: StaggerGroupProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
}

export function StaggerItem({
  children,
  className = "",
  ...rest
}: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 28 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.65,
            ease: LUXURY_EASE,
          },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/**
 * 5. Luxury Card Hover & Tap Micro-Interaction wrapper
 */
interface LuxuryCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
}

export function LuxuryCard({
  children,
  className = "",
  ...rest
}: LuxuryCardProps) {
  return (
    <motion.div
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.25, ease: LUXURY_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/**
 * 6. Animated Stat Counter
 * Uses useInView + useMotionValue + animate to count from 0 over 2s (easeOut).
 */
interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export function AnimatedCounter({
  target,
  suffix = "",
  decimals = 0,
  className = "",
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const motionVal = useMotionValue(0);
  const [displayValue, setDisplayValue] = useState<string>(
    decimals > 0 ? (0).toFixed(decimals) : "0"
  );

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(motionVal, target, {
      duration: 2,
      ease: "easeOut",
      onUpdate(latest) {
        if (decimals > 0) {
          setDisplayValue(latest.toFixed(decimals));
        } else {
          setDisplayValue(Math.round(latest).toLocaleString("en-PK"));
        }
      },
    });

    return () => controls.stop();
  }, [isInView, motionVal, target, decimals]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {displayValue}
      {suffix}
    </span>
  );
}

/**
 * Subtle fade-up reveal for single editorial sections/paragraphs
 */
interface FadeRevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function FadeReveal({
  children,
  delay = 0,
  className = "",
  ...rest
}: FadeRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.7, delay, ease: LUXURY_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
