// Astryx theme for this site: the neutral theme re-pointed at Hallmark's Loom tokens
// (app/styles/tokens.css is the source of truth; the literal values below mirror it in hex
// because Astryx derives on-accent and status colours from literals, not var() references).
// Rebuild after any edit: npx astryx theme build themes/loom.ts
import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral";

const paper = "#f4f0e6"; // oklch(95.5% 0.014 85)
const paper2 = "#ece4d5"; // oklch(92% 0.022 84)
const paper3 = "#d9ccb7"; // oklch(85% 0.032 80)
const ink = "#1d1713"; // oklch(21% 0.012 60)
const ink2 = "#352f2a"; // oklch(31% 0.012 60)
const muted = "#5e5650"; // oklch(46% 0.014 62)
const rule = "#cec6b8"; // oklch(83% 0.022 84)
const indigo = "#1d3172"; // oklch(34% 0.115 267)
const indigo2 = "#314a94"; // oklch(43% 0.125 267)
const focus = "#2b46a1"; // oklch(43% 0.15 267)
const error = "#be2323"; // oklch(52% 0.19 27)
const success = "#21763c"; // oklch(50% 0.12 150)

export const colorModes = ["light"];

export const loomTheme = defineTheme({
  name: "loom",
  extends: neutralTheme,
  color: { accent: [indigo, indigo2], neutralStyle: "warm" },
  typography: { scale: { base: 16, ratio: 1.25 } },
  radius: { base: 4, multiplier: 0 },
  motion: { character: "crisp" },
  tokens: {
    "--color-background-body": [paper, paper],
    "--color-background-surface": [paper, paper],
    "--color-background-card": [paper2, paper2],
    "--color-background-muted": [paper2, paper2],
    "--color-text-primary": [ink, ink],
    "--color-text-secondary": [muted, muted],
    "--color-border": [rule, rule],
    "--color-border-emphasized": [ink2, ink2],
    "--color-border-control": [muted, muted],
    "--color-accent": [indigo, indigo2],
    "--color-on-accent": [paper, paper],
    "--color-text-accent": [indigo, indigo2],
    "--color-error": [error, error],
    "--color-success": [success, success],
    "--focus-outline-color": [focus, focus],
    "--size-element-md": "48px",
    "--size-element-lg": "52px",
    "--shadow-low": "0 0 0 0 transparent",
    "--shadow-med": "0 0 0 0 transparent",
    "--shadow-high": "0 0 0 0 transparent",
    // next/font gives each family a private name; the Hallmark tokens expose it as a variable.
    "--font-family-body": 'var(--font-next-body, "Hanken Grotesk"), ui-sans-serif, system-ui, sans-serif',
    "--font-family-heading": 'var(--font-next-display, "Libre Caslon Display"), "Libre Caslon Text", ui-serif, Georgia, serif',
    "--font-family-code": 'var(--font-next-mono, "DM Mono"), ui-monospace, monospace',
  },
});

export default loomTheme;

// Keep paper3 referenced so the sand step stays documented beside the others.
export const loomSand = paper3;
