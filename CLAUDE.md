# Mateusz landing page

Rules for Claude Code in this repo. Five upstream design tools are installed and every page build must go through them in the order below. Astryx keeps its own managed guidance in `.claude/skills/astryx-project/SKILL.md` (a Codex copy sits in `.agents/skills/`); it loads automatically for UI work.

## Stack

- React 19 + Astryx design system (`@astryxdesign/core` 0.7.18, theme `neutral`, pinned together with `@astryxdesign/cli`).
- Framework: Next.js App Router with static export, unless the user names another at kickoff. Astryx also ships a Vite example in `vendor/astryx/apps/example-vite` if Vite is chosen.
- Styling: Hallmark tokens + Astryx components + Astryx theme extension. No Tailwind, no utility classes, no literal colour or px in components.
- Node 23, npm. Chrome is at the default path, so Hallmark's render tier runs without `CHROME_PATH`.

## The five tools and what each owns

| Tool | Installed as | Owns | Invoke |
| --- | --- | --- | --- |
| Hallmark (nutlope) | `.claude/skills/hallmark` + PostToolUse lint hook in `.claude/settings.json` | Design direction, tokens, hero-first build, the Floor and Reflex gates, `sloplint` sweep, fresh-context review | `/hallmark <prompt>`, `/hallmark audit <path>`, `/hallmark redesign <path>` |
| Astryx (Meta) | npm deps + `.claude/skills/astryx-project` + `astryx.config.mjs` + `astryx-themes.js` | Every component, layout primitive and form; the theme that carries Hallmark's palette | `npx astryx build "<idea>"`, `npx astryx template`, `npx astryx component <Name>`, `npx astryx doctor` |
| 21st MCP (ex Magic MCP) | `.mcp.json` server `21st` + `.claude/skills/21st-ui` | Research: section patterns, inspiration, brand logos as JSX | MCP tools `search`, `get_component`, `get_inspiration`, `search_logo`; needs `API_KEY_21ST` in `.env` |
| Hairline (lucasmarkes) | `.claude/skills/hairline-create`, `.claude/skills/hairline-adopt`; npm `@lucasmarkes/hairline` when a stock figure is used | The one interactive signature figure in the hero | `/hairline-create <idea>`, `/hairline-adopt <file.svg>` |
| unslop (heydamir) | `.claude/skills/unslop` | Final redline audit and the nine fix passes; story video on request | `/unslop <screen or url>` |

Upstream clones live in `vendor/` (gitignored). `node scripts/setup.mjs` re-clones and re-syncs; `npm run skills:sync` only re-copies. Never edit files under `.claude/skills/` or `vendor/` by hand: they are overwritten on sync. Never hand-edit the `ASTRYX:START` block in `.claude/skills/astryx-project` or `.agents/skills/astryx-project`; `npx astryx init --to skills` regenerates both.

## Build order for any page

1. **Kickoff, once.** Run Hallmark's ask-once (material, audience, the one action, tone). Confirm page language and framework. Collect real material: photos, real numbers, named quotes, logos with permission. Nothing is invented (Hallmark Floor 8).
2. **Scaffold** the framework with Astryx wired in: `reset.css`, `astryx.css`, `@astryxdesign/theme-neutral/theme.css`, and `<Theme theme={themes[defaultThemeSlug]}>` from `astryx-themes.js` at the app root. Import Hallmark's `tokens.css` and `base.css` once, before the Astryx stylesheets.
3. **Hallmark drives the design.** `/hallmark <prompt>`: pre-flight, theme deal, the Picks block, then the hero alone. Rendering goes through the dev server: `npm run hallmark:lint -- <files> --render --url http://localhost:<port>/<route>`.
4. **Hero signature is a Hairline figure** when the material has no stronger real picture. It must depict what Mateusz actually does, be named as a diagram of that process in its `aria-label`, so it clears Hallmark gate 80's guard. If the reviewer still flags 80, waive it on the stamp with the reason, once. One figure per page, never as filler.
5. **Sections come from Astryx.** For each section in the Picks block: `npx astryx build "<section>"`, scaffold or read the named template or block, read `npx astryx component <Name>` before using one. Use the 21st MCP for how real sites shape the section and for logos; translate what it returns into Astryx components and Hallmark tokens, never paste Tailwind output.
6. **Sweep.** `sloplint --render` until 0 FAIL; walk the judged gates; run the fresh-context finish review. Then `npx astryx doctor --built <outDir>`. Both must pass before the page is called done.
7. **unslop audit.** `/unslop <route>` on the rendered page. If it says the screen is good, stop. Otherwise fix in its order: spacing, color, icons, copy, type, layout, details, visuals, motion. Show the audit and direction before editing.
8. **Verify before claiming done:** production build succeeds, sloplint 0 FAIL, doctor passes, the page works with scripting off and with reduced motion, 375px layout holds.

## Token and theme bridge

Hallmark Floor 1 wants every colour and font behind a token at `:root`. Astryx wants palettes to go through its theme, never `:root` overrides of its own variables. Both hold:

- `app/tokens.css` (written by `theme.mjs scaffold`, with `app/base.css` and `app/site.css` beside it) is the single source. Names are by role: `--color-ink`, `--color-paper`, `--color-accent`.
- The Astryx theme extension in `astryx-themes.js` maps Astryx variables to those tokens, for example `--color-primary: var(--color-accent)`. No component carries a literal colour.
- Hairline reads the same tokens through its six `--hairline-*` properties, set on the figure's wrapper. `--hairline-plate` must equal the hero's paper colour.
- Fonts: at most two families, declared once in `tokens.css`, consumed by Astryx through the theme.

## Hard rules

- Hallmark's Floor (SKILL.md items 1 to 16) binds every HTML, CSS, TSX and JSX file. The edit-time hook lints on write and advises; fix before moving on.
- Astryx rules bind every component file: no raw `<div>` or `<span>` where a component exists, no hex, no px, props first then tokens.
- No fake testimonials, metrics, client logos or counts. A missing fact is a labelled slot or nothing.
- No eyebrows, no tracked-capital labels, no gradient text, no emoji icons, no card-in-card, no `transition: all`.
- Every interactive element has `:focus-visible`; every animation has a reduced-motion fallback.
- Hallmark library photographs are credited in the footer. No stock-site URLs.
- Secrets only in `.env` (`API_KEY_21ST`, optional `TOGETHER_API_KEY`). Never commit `.env`.
- Known noise: `npx astryx doctor` reports `theme-stylesheet-imports` failures for files in `vendor/astryx/apps/*`. Those are the upstream examples, not this project. `doctor --built` is the gate that matters.
- 21st `generate` only when `get_usage.aiGenerationEnabled` is true. With it off, use `search` and `get_component` and write the UI here.

## Commands

```
npm run dev                dev server on :3000 (Hallmark render lint needs it)
npm run build              static export to out/
npm run theme:build        rebuild themes/loom.css after editing themes/loom.ts
npm run images             web sizes of the photographs in assets/source, written to public/images
npm run setup              clone vendor repos, sync skills, validate Hallmark
npm run skills:sync        re-copy skills from vendor/ (and rewrite astryx-project)
npm run hallmark:validate  Hallmark refcheck + 51 theme files
npm run hallmark:lint -- <page.tsx> --render --url http://localhost:3000/<route>/   (add app/prose.css for bio, articles, legal pages)
npm run hallmark:theme -- deal|draw|scaffold|photos|log ...
npm run astryx -- <cmd>    Astryx CLI without npx path issues
```

## Hallmark in this Next.js project

- The stamp block at the top of `app/site.css` is also inlined into `<head>` by `app/layout.tsx`, because the render tier only reads the first 4000 characters of a stylesheet and Next bundles everything into one. Edit the stamp in `site.css` only.
- Inner pages declare their head posture per route inside the stamp's `hero:` field (`Banner (/kontakt)`); add an entry for every new route, articles included.
- `design.md` at the root locks the system: later `/hallmark` runs read it and deal no theme.
- sloplint groups a document with the CSS files in its own directory, so the three Hallmark stylesheets live in `app/` beside `layout.tsx`. Never lint `app/globals.css`: it drags the Astryx theme CSS in and every literal colour there fails gate 48.
- Gate 77 (section count) warns on every inner page; they are inner pages, not landing pages, and the warning is dismissed as such.

## Licences to respect

Hallmark MIT. Astryx MIT. Hairline MIT. unslop CC BY 4.0: the credit inside `.claude/skills/unslop/SKILL.md` stays, and any story video keeps its `unslop by @heydamir` mark. 21st.dev components follow their catalog terms; paid ones return code only after unlock.
