# design.md, the locked system

Hallmark reads this file first on every later build in this project: the system below is settled, so new pages share it and no theme is dealt again. Rebuilt 2026-12-30 as a custom design, the Beam. It replaced Loom (the ecru and indigo build of 2026-12-04).

## The idea

In his seated portrait the studio light falls across the floor in one straight edge, 24.16 degrees. That edge runs through the site: shadow above it, light below it. `--beam-t` (0.4486) is its slope, `--beam-a` (155.84deg) the gradient angle that draws it. Never add a second angle.

It appears in the hero, the open accordion row, the walnut panel, the stages, the button hover, the phone menu, the inner heads and the footer. Reading surfaces (articles, legal texts, forms) stay straight.

## Material

- Light grounds: `--color-paper` (page), `--color-paper-2` (alternate band, panels), `--color-field` (form fields). Near-neutral on purpose: no cream.
- Dark grounds: `--color-night` and `--color-night-2`, the backdrop of the standing portrait. Text on them is `--color-light`, `--color-light-2`.
- One accent, walnut, from the shell of his chair: `--color-accent` for the button, numerals and focus; `--color-walnut-deep` and `--color-walnut` as grounds. No red: it is the prosecutor's gown trim.
- `--color-wall-*` and `--color-floor` are sampled from the hero photograph. Resample them if the photograph or its white balance changes.
- Radius 0, no shadows, no hairline tables.
- Names must not repeat Astryx's own variables: its theme redeclares them inside a form. `--color-shadow` and `--color-on-dark` broke exactly that way.
- Tokens live in `app/tokens.css`. `themes/loom.ts` mirrors them in hex for the forms; change both, then `npm run theme:build`.

## Type

- Libre Caslon Display 400 for headings, numerals, the phone number and the menu. Hanken Grotesk 400 and 500 for the rest, 16px up. No third family.
- No uppercase labels, no tracking, no italics.
- One-letter Polish words carry a non-breaking space. Articles get it automatically in `lib/content.ts`; in page text type it.

## Chrome

- Header: fixed, transparent over the dark top of a page, solid night once it scrolls. Every page therefore starts dark, at least for the height of the header.
- Under 64rem: a native `<details>` menu, a full sheet cut by the beam. Links on night, phone, address, hours and booking on paper. Two columns on a phone held sideways.
- Phone dock (call, book): shows only while no booking button is fully on screen. Absent on /bezplatna-rozmowa/ and /kontakt/.
- Footer: the letter close, then his surname across the page, split by the beam.

## Pages

- Inner heads come from `PageHead` and its `tone`: `night`, `walnut`, `pole` (services with the pole), `portrait` (about), `call` (booking), `plain` (articles, legal). Declare each new route in the stamp's `hero:` field in `app/site.css`.
- `Offer` closes a page with "15 minut, 0 zł". `Stages` climbs the beam. `Pole` is the one drawing, waived on gate 80 until there is a photograph.
- Gutters do the centring: `--gutter` grows past 1520px, so full-bleed sections and text share one edge.
- Every page exports `...pageMeta("/route/")` from `lib/meta.ts` for its canonical address and share card. `node scripts/og.mjs <url>` redraws `public/og.jpg`.

## Controls

- One button: `.btn` walnut on light grounds, `.btn--light` paper on dark ones, 56px. Secondary: `.link`, a word on a line.
- Forms are Astryx, wrapped in `Providers` inside `LeadForm`, so its theme, scripts and styles load only where a form is.
- On a dark or walnut ground set `:focus-visible` to `--color-light`.

## Pictures

- Only Mateusz's own photographs. Originals in `assets/source`, web sizes through `npm run images`, one global white balance and no retouching.

## Facts

- Everything stated comes from `content/`. No testimonials, ratings, prices or counts until Mateusz supplies them. No guarantees or comparisons (KEA).
