/**
 * Central visual configuration.
 * Atmospheric layers are off by default for the Editorial Atlas identity;
 * reveal motion remains enabled and respects prefers-reduced-motion.
 */
export const designConfig = {
  container: {
    maxWidth: "1360px",
  },
  effects: {
    enabled: false,
    ambientGlow: false,
    grid: false,
    noise: false,
    reveal: true,
  },
  motion: {
    duration: "550ms",
    easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    stagger: "75ms",
  },
} as const;
