/**
 * Animation presets for Framer Motion.
 * Premium AI Aesthetic (Smooth, Purposeful, Subtle)
 */

import type { Transition, Variants } from "framer-motion";

/* ── Transitions ───────────────────────────────────────────── */

/** Standard smooth deceleration */
export const easeSmooth: Transition = {
  type: "tween",
  ease: [0.16, 1, 0.3, 1],
  duration: 0.4,
};

/** Quick, snappy micro-interaction timing */
export const easeFast: Transition = {
  type: "tween",
  ease: [0.16, 1, 0.3, 1],
  duration: 0.2,
};

/** Spring bounce for natural UI interactions */
export const springBouncy: Transition = {
  type: "spring",
  stiffness: 400,
  damping: 25,
};

/** Gentle spring for subtle layout shifts */
export const springGentle: Transition = {
  type: "spring",
  stiffness: 200,
  damping: 25,
};

/* ── Variants ──────────────────────────────────────────────── */

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 12, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -8, filter: "blur(4px)" },
};

export const fadeIn: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

export const slideUp: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 20 },
};

export const scaleIn: Variants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
};

export const modalAnimation: Variants = {
  initial: { opacity: 0, scale: 0.96, y: 16 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.96, y: 16 },
};

export const dropdownAnimation: Variants = {
  initial: { opacity: 0, scale: 0.98, y: -4 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.98, y: -4 },
};

export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
};

export const staggerItem: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
};

/* ── Interaction Presets ───────────────────────────────────── */

export const buttonPress = {
  whileTap: { scale: 0.97 },
};

export const cardHover = {
  whileHover: { 
    y: -4, 
    scale: 1.01,
    boxShadow: "var(--shadow-floating)",
  },
};

export const loadingPulse = {
  animate: {
    opacity: [0.4, 1, 0.4],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};
