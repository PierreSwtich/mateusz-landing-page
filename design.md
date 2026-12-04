# design.md, the locked system

Hallmark reads this file first on every later build in this project: the system below is settled, so new pages share it and no theme is dealt again. Built 2026-12-04 from Loom (deal 3/3, draw caac95), genre editorial, job book.

## Material

- Paper ecru, three steps: `--color-paper` 95.5%, `--color-paper-2` 92% (bands), `--color-paper-3` 85% (the slab nav, the sticky bar, the map well).
- Ink warm near-black, `--color-ink-2` for secondary copy, `--color-muted` for leads, labels and captions.
- One accent: indigo `--color-accent` oklch(34% 0.115 267), as a fill (the primary button), a 2px line (link hover, the rule under the slab) or the focus ring. Never a wash, never a tint on ecru, never a second warm accent.
- Rules: hairline `--color-rule` between rows, a 2px ink rule above a list's first row, under the nav and under the sticky bar.
- Radius 0 everywhere. No shadows. Depth is a paper step.
- Tokens live in `app/tokens.css`; the Astryx theme in `themes/loom.ts` mirrors them in hex. Change both when a colour changes, then `npm run theme:build`.

## Type

- Display: Libre Caslon Display 400 for h1, h2, the figure (15 min, 0 zł), row titles and the letter close. Never under 32px, never italic, never bold.
- Body: Hanken Grotesk 400 and 500, 16px up, line-height 1.5 to 1.7. Item titles (h3 in steps, FAQ questions) Hanken 500 at `--text-title`.
- Labels, captions, meta, nav links: Hanken 500 a step smaller, sentence case, untracked. Never uppercase, never tracked.
- DM Mono only for figures that compare in a row; none on the site today.
- Fonts load through next/font and reach the tokens as `--font-next-display`, `--font-next-body`, `--font-next-mono`.

## Chrome

- Nav: the slab, a sand bar 72px tall with the JM mark, the name in Caslon, five links and the booking action as a 2px-underlined text link. Under 60rem a native `<details>` menu.
- Sticky bar: sand, ink rule on top, one line, the phone, the primary button. Enters after the first screen by a scroll-driven animation; always visible under reduced motion.
- Footer: the letter close ("Do usłyszenia, Mateusz Jaguszewski, adwokat, Poznań"), the real links in two columns, the colophon with the firm's name, address and NIP.

## Pages

- Home: Stage hero (portrait on seven columns beside the headline, one sentence, one primary and one text link, a ruled fact row with the 15-minute call), then ruled rows, the figure band, the split with the Hairline Elevator, the knowledge index, the address split with the consent map, the form beside the second portrait.
- Inner pages: a Banner page head (`.page-head`, h1 at display size, one lead) at about half the screen, the first section above the fold, declared per route in the stamp's `hero:` field in `app/site.css`.
- Documents (bio, articles, legal): `.prose` at 62ch, 20px, heads in Caslon at 40px. Lint them with `app/prose.css` on the command line, which carries `copy: verbatim`.
- Compositions in use: Rows, Split (proof on the right), Band, Steps as a real `<ol>`, Form, a two-column comparison, native `<details>` disclosures. Never cards, never icon tiles, never a centred hero.

## Controls

- One filled primary: `.btn` indigo with ecru text, 48px, square. Astryx Button (variant primary) renders the same recipe through the theme.
- Secondary: `.link`, a 500 weight word with a 2px bottom border that turns indigo on hover.
- Inputs: Astryx TextInput, TextArea, CheckboxInput; 48px control box, square, `--color-border-control` edge, indigo focus ring.

## Pictures

- Only Mateusz's own photographs, in `data-slot` figures with the 8% inset ink outline and the theme's softening (saturate 0.88, contrast 0.96). New photographs replace the files in `public/images` and run through `npm run images`.
- No stock photographs, no illustrations. The one drawn figure is the Hairline Elevator, a diagram of the four stages, waived on the stamp (gate 80).

## Facts

- Everything stated comes from `content/site.ts`, `content/areas.ts`, `content/process.ts`, `content/faq.ts` and the articles. No testimonials, ratings, prices or counts until Mateusz supplies them.
