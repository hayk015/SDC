# Implementation Plan — College Tech Club Landing Page (CRUSH Main-Page Replication)

## Objective
Replicate the **reference website main page** (CRUSH Speed Dating SC02) layout,
grid and section rhythm in the React prototype, adapted for a college tech club
("CODECRUSH*") with **pixel-art text**.

## Reference main-page flow → prototype mapping
| Reference (SC02) | Prototype section |
|---|---|
| Header nav (ABOUT/EVENTS/FAQ/JOIN) | sticky Header, cream, `CODECRUSH*` pixel wordmark |
| Hero (sky) — wordmark → H1 → tagline 70% → SIGN UP | Hero: H1 "College Tech Club", 70% tagline, SIGN UP + pixel sprite panel |
| Upcoming Event (3 cards) | Events: date chip, kind, title, parties/price/place, tags, JOIN THE EVENT |
| `CRUSH * CRUSH * CRUSH` band | pixel `CODECRUSH*` band (lime) |
| What Is This? (2-col) + heart illustration | About: 9-min mechanics + pixel CRUSH-card heart |
| Special Events (3 cards, 10% note) | SpecialEvents: film night / movie match / prize quiz |
| FAQ accordion (5 Qs) + Ask A Question | FAQ: 5-item accordion, two-column 5/7 |
| Feedbacks (DIANA, MARKO duotone) | Feedbacks: 2 duotone pixel-avatar cards |
| Offer banner (lime, 20% badge) | CTA banner + 20% OFF pink badge |
| Footer (sky, links, wordmark, legal) | Footer |

## Layout & grid implementation
- `.container-g`: max-width 1440px, padding `clamp(1.5rem, 5vw, 5.5rem)` — recreates ~265px gutters of 1920 reference canvas
- `.grid-12`: 12-col grid ≥1024px; 1 col below; children use Tailwind `lg:col-span-*`
- `.section-space` (board-level padding), `.section-head` (heading + eyebrow chip)
- 8pt spacing, `border-2 border-ink`, pill buttons, brand bands, `prefers-reduced-motion`

## Pixel-art text
- `.pixel` (Press Start 2P): wordmark, dates, chips, card kinds, sprite art
- `.pixel-vt` (VT323): terminal microcopy; `.pixelify` (Pixelify Sans): alt
- `.pixel-shadow*`, `.hard-shadow*`, `.crisp`

## Tech stack
Vite + React 18 + TS · Tailwind v3 (tokens in `tailwind.config.js`) · Google Fonts (Montserrat, Inter, Press Start 2P, VT323, Pixelify Sans)

## File map
```
src/components/ui       Container, Button, Chip, Accordion, CRUSHBand
src/components/layout   Header, Footer
src/sections            Hero, Events, About, SpecialEvents, FAQ, Feedbacks, CTA
src/App.tsx             assembly in reference order
src/index.css           tailwind + grid/layout + pixel utilities
```

## Verification
- `npm run build` → tsc + vite build pass
- `npm run lint` → clean
- dev server → HTTP 200; compiled CSS contains container-g/grid-12/section-space + brand colors + pixel fonts

## Status: COMPLETE
Run `npm run dev` to preview.