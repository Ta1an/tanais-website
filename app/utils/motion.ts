import { stagger as motionStagger } from "motion-v";

/* =========================================
   TANAIS — Motion Design System
   Calm · Subtle · Consistent
   ========================================= */

function withReducedMotion<T extends { hidden: object; visible: object }>(
  variants: T,
) {
  return {
    ...variants,

    reduced: {
      ...variants.visible,

      transition: {
        duration: 0,
        delay: 0,
        delayChildren: 0,
      },
    },
  };
}

export const containerVariants = withReducedMotion({
  hidden: {},
  visible: {},
});
// Easing
export const motionEase = {
  smooth: [0.22, 1, 0.36, 1] as const,
  soft: [0.3, 0.27, 0.58, 1] as const,
  reveal: [0.16, 1, 0.3, 1] as const,
  linear: "linear" as const,
};

// Viewport presets
export const motionViewport = {
  default: {
    once: true,
    amount: 0.15,
  },

  early: {
    once: true,
    amount: 0.1,
  },

  medium: {
    once: true,
    amount: 0.25,
  },

  late: {
    once: true,
    amount: 0.4,
  },
};

/* =========================================
   Reveal Variants
   ========================================= */

// Subtle upward reveal
export const fadeUp = withReducedMotion({
  hidden: {
    filter: "blur(4px)",
    opacity: 0,
    y: 50,
  },

  visible: {
    filter: "blur(0px)",
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: motionEase.smooth,
    },
  },
});

// Text Reveal
export const textReveal = withReducedMotion({
  hidden: {
    y: "110%",
  },

  visible: {
    y: "0%",
    transition: {
      duration: 1.2,
      ease: motionEase.reveal,
    },
  },
});

// Image Reveal
export const imageReveal = withReducedMotion({
  hidden: {
    clipPath: "inset(100% 0% 0% 0%)",
  },

  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: {
      duration: 1,
      ease: motionEase.smooth,
    },
  },
});

// Scale Out
export const scaleOut = withReducedMotion({
  hidden: {
    filter: "blur(16px)",
    scale: 1.15,
  },

  visible: {
    filter: "blur(0px)",
    scale: 1,
    transition: {
      duration: 1.7,
      ease: motionEase.smooth,
    },
  },
});

/* =========================================
   Stagger
   ========================================= */

export function stagger(staggerChildren = 0.07, delayChildren = 0) {
  return withReducedMotion({
    hidden: {},

    visible: {
      transition: {
        delayChildren: motionStagger(staggerChildren, {
          startDelay: delayChildren,
        }),
      },
    },
  });
}
