# CODECRUSH* — College Tech Club Landing Page

Single-page React landing page template for a college tech club. The layout,
grid and section flow replicate the **CRUSH Speed Dating Website Concept** main
page (SC02), adapted for a tech club — with **pixel-art text** throughout
(Press Start 2P / VT323 / Pixelify Sans).

## Section flow (mirrors the reference main page)

1. Sticky header — `CODECRUSH*` wordmark + nav (ABOUT / EVENTS / FAQ / JOIN)
2. Hero — sky-blue panel, wordmark → H1 "College Tech Club" → tagline (70% stat) → SIGN UP (lime) + pixel sprite panel
3. **Upcoming Event** — 3-card grid (date chip, kind, title, parties/price/place, tags, JOIN THE EVENT)
4. Brand band — repeated `CODECRUSH* * CODECRUSH* *` pixel divider
5. **What Is This?** — two-column (explainer + 9-minute mechanics) + pixel "CRUSH card" heart illustration
6. **Special Events** — 3-card grid (film night, movie match night, prize quiz; 10% new-joiner note)
7. Brand band
8. **FAQ** — 5-item accordion + ASK A QUESTION (two-column, 5/7 grid)
9. **Feedbacks** — 2 testimonial cards with duotone pixel avatars (blue-gray `#2F5E80` palette)
10. Offer banner (lime) — "Get Your Special Offer Now!" + 20% OFF pink badge
11. Footer — sky panel, wordmark, sitemap links, legal line

## Grid & layout system

- `.container-g` — 1440px max width + airy gutters (`clamp(1.5rem, 5vw, 5.5rem)`) matching the reference page's ~265px gutters on a 1920 canvas
- `.grid-12` — 12-column grid from `lg`, 1 column below; children use `lg:col-span-*`
- `.section-space` — board-level vertical rhythm between sections
- `.section-head` — aligned heading + eyebrow chip row
- 8pt spacing scale, pill buttons with hard `border-2` ink strokes, `prefers-reduced-motion` support

## Pixel-art text system

- `.pixel` → Press Start 2P (wordmark, dates, chips, stat accents, card kinds)
- `.pixel-vt` → VT323 (terminal/code flourishes)
- `.pixelify` → Pixelify Sans (lighter pixel headings)
- `.pixel-shadow` / `.pixel-shadow-sm` — hard offset text shadows
- `.hard-shadow*` — neo-brutalist block shadows; `.crisp` — stepped pixel corners

## Run

```bash
npm install
npm run dev      # dev server
npm run build    # production build
npm run lint     # eslint
```

## Structure

```
src/
  components/
    layout/   Header.tsx, Footer.tsx
    ui/       Container, Button, Chip, Accordion, CRUSHBand
  sections/   Hero, Events, About, SpecialEvents, FAQ, Feedbacks, CTA
  App.tsx     section assembly (reference main-page order)
  index.css   Tailwind + grid/layout + pixel-art utilities
```

## Brand tokens (adapted from CRUSH concept)

| Token | Hex |
|---|---|
| cream | `#FDF7E7` |
| sky | `#ABDAFC` |
| peri | `#6663FD` |
| lime | `#CFFF5E` |
| pink | `#FF98F4` |
| ink | `#000000` |