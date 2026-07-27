// ──────────────────────────────────────────────
// Utility Functions
// ──────────────────────────────────────────────

/**
 * Simple className joiner — combines strings, filters falsy values.
 * Lightweight alternative to clsx/tailwind-merge for this project.
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

// ──────────────────────────────────────────────
// Framer Motion Animation Variants
// ──────────────────────────────────────────────

import type { Variants } from "framer-motion";

/** Fade up from below — used for section headings, cards */
export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

/** Fade in with scale — used for hero elements */
export const fadeScaleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

/** Slide in from left */
export const slideLeftVariants: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

/** Slide in from right */
export const slideRightVariants: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const },
  },
};

/** Stagger container — wraps children that each use one of the above variants */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

/** Stagger container with wider delay */
export const staggerContainerSlow: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

/**
 * Creates a slide variant based on index — odd slides from left, even from right.
 * Used for alternating service cards.
 */
export function getAlternatingSlideVariant(index: number): Variants {
  const isOdd = index % 2 !== 0;
  return {
    hidden: { opacity: 0, x: isOdd ? -60 : 60, scale: 0.95 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
        delay: index * 0.1,
      },
    },
  };
}
