// ─────────────────────────────────────────────────────────
// Design constants — single source of truth for
// values used in both CSS (via globals.css) and JS/TS.
// ─────────────────────────────────────────────────────────

export const COLORS = {
  bg: "#030303",
  surface: "#0b0b0b",
  ink: "#f1eee8",
  muted: "#aaa9a4",
  accent: "#ff8c59",
  line: "rgba(204, 220, 245, 0.14)",
} as const;

export const EASINGS = {
  outExpo: [0.22, 1, 0.36, 1] as const,
  inOut: [0.4, 0, 0.2, 1] as const,
};

export const DURATIONS = {
  fast: 0.3,
  normal: 0.6,
  slow: 1.0,
  reveal: 0.75,
} as const;

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
} as const;
