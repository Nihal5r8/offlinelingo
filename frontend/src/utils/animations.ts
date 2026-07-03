/**
 * Animation presets for Framer Motion.
 *
 * Centralized here so every component uses the same motion language.
 * Avoids scattered transition configs across the codebase.
 */

import type { Transition, Variants } from "framer-motion";

/** Standard easing curve — smooth deceleration */
export const easeOutExpo: Transition = {
  type: "tween",
  ease: [0.16, 1, 0.3, 1],
  duration: 0.5,
};

/** Quick micro-interaction timing */
export const easeFast: Transition = {
  type: "tween",
  ease: [0.16, 1, 0.3, 1],
  duration: 0.2,
};

/** Gentle spring for layout shifts */
export const springGentle: Transition = {
  type: "spring",
  stiffness: 200,
  damping: 25,
};

/** Page enter/exit animation */
export const pageTransition: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

/** Fade in for overlay/modal content */
export const fadeIn: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

/** Stagger children animation container */
export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

/** Individual stagger child */
export const staggerItem: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
};

/** Scale up from center — for cards, modals */
export const scaleIn: Variants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.97 },
};
