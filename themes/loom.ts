// Astryx theme for this site: the neutral theme re-pointed at the site tokens
// (app/tokens.css is the source of truth; the literal values below mirror it in hex
// because Astryx derives on-accent and status colours from literals, not var() references).
// Rebuild after any edit: npx astryx theme build themes/loom.ts
import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral";

const paper = "#f4f3f1"; // oklch(96.5% 0.003 85)
const paper2 = "#e6e4e0"; // oklch(92% 0.006 85)
const white = "#fdfcfc"; // oklch(99.2% 0.001 85)
const ink = "#1a1512"; // oklch(20% 0.01 50)
const ink2 = "#48413d"; // oklch(38% 0.012 50)
const muted = "#5f5651"; // oklch(46% 0.014 55)
const rule = "#d0c9c2"; // oklch(84% 0.012 70)
const walnut = "#793c1f"; // oklch(43% 0.095 45)
const walnut2 = "#5a2c16"; // oklch(35% 0.075 45)
const focus = walnut;
const error = "#be2323"; // oklch(52% 0.19 27)
const success = "#21763c"; // oklch(50% 0.12 150)

export const colorModes = ["light"];

export const loomTheme = defineTheme({
  name: "loom",
  extends: neutralTheme,
  color: { accent: [walnut, walnut2], neutralStyle: "warm" },
  typography: {
    scale: { base: 16, ratio: 1.25 },
    // Families are set here as well as in tokens: the neutral theme re-declares its own on touch screens under 1024px.
    body: { family: "var(--font-next-body)", fallbacks: "ui-sans-serif, system-ui, sans-serif" },
    heading: { family: "var(--font-next-display)", fallbacks: "Georgia, serif" },
    code: { family: "ui-monospace", fallbacks: "monospace" },
  },
  radius: { base: 4, multiplier: 0 },
  motion: { character: "crisp" },
  tokens: {
    "--color-background-body": [paper, paper],
    "--color-background-surface": [white, white],
    "--color-background-card": [paper2, paper2],
    "--color-background-muted": [paper2, paper2],
    "--color-text-primary": [ink, ink],
    "--color-text-secondary": [muted, muted],
    "--color-border": [rule, rule],
    "--color-border-emphasized": [ink2, ink2],
    "--color-border-control": [muted, muted],
    "--color-accent": [walnut, walnut2],
    "--color-on-accent": [paper, paper],
    "--color-text-accent": [walnut, walnut2],
    "--color-error": [error, error],
    "--color-error-muted": ["transparent", "transparent"],
    "--color-success": [success, success],
    "--focus-outline-color": [focus, focus],
    "--size-element-md": "56px",
    "--size-element-lg": "56px",
    "--shadow-low": "0 0 0 0 transparent",
    "--shadow-med": "0 0 0 0 transparent",
    "--shadow-high": "0 0 0 0 transparent",
  },
});

export default loomTheme;

