import type { Transition, Variants } from 'framer-motion';

export const EASE_APPLE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const DURATION = 0.8;

export const baseTransition: Transition = {
  duration: DURATION,
  ease: EASE_APPLE,
};

export const inViewOnce = { once: true, margin: '-100px' } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: baseTransition,
  },
};

export const fadeUpSmall: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: baseTransition,
  },
};

export const staggerContainer = (stagger = 0.1, delayChildren = 0): Variants => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

export const reducedVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.01 } },
};
