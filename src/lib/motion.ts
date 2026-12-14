export const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

export const SPRING_TACTILE = {
  type: 'spring' as const,
  stiffness: 360,
  damping: 28,
};

export const SPRING_PARALLAX = {
  stiffness: 120,
  damping: 24,
  mass: 0.3,
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
};

export const fadeUpItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASE_EXPO,
    },
  },
};
