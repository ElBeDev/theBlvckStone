---
name: The Blvck Stone
description: A control room at night. Condensed capitals over a black ground, photos washed in petrol, one amber action, turquoise for the technical detail.
colors:
  black-base: "#1a1b1b"
  petrol: "#052e33"
  teal: "#0b7176"
  ivory: "#f5f8f7"
  ivory-74: "rgb(245 248 247 / 0.74)"
  ivory-50: "rgb(245 248 247 / 0.5)"
  ivory-30: "rgb(245 248 247 / 0.3)"
  rule: "rgb(245 248 247 / 0.12)"
  amber: "#ffb43d"
  turquoise: "#2fb5af"
  gray: "#b4b4b4"
  gray-light: "#e6e6e7"
  coral: "#ff6a4b"
typography:
  display:
    fontFamily: "Archivo (variable, wdth 62), Helvetica Neue, Arial, sans-serif"
    fontWeight: 800
    textTransform: uppercase
    lineHeight: 1
    letterSpacing: "-0.005em"
    fontSize: "caps by breakpoint (hero 3 to 8rem, xl 3 to 7.5rem, lg 2.5 to 5.5rem, md 2.125 to 4rem), shrunk only so the longest word fits whole"
  title:
    fontFamily: "Archivo (wdth 75)"
    fontWeight: 800
    textTransform: uppercase
    lineHeight: 1.05
  numeral:
    fontFamily: "Archivo (wdth 62)"
    fontWeight: 800
    lineHeight: 0.92
    fontFeature: "tnum"
  body:
    fontFamily: "Archivo (wdth 100)"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  mono:
    fontFamily: "JetBrains Mono"
    fontWeight: 500
    textTransform: uppercase
    letterSpacing: "0.12em"
    fontSize: "0.75rem to 0.8125rem"
rounded:
  none: "0px"
spacing:
  gutter-mobile: "20px"
  gutter: "32px"
  section-mobile: "96px"
  section: "128px to 144px"
components:
  button-solid:
    backgroundColor: "{colors.amber}"
    textColor: "{colors.petrol}"
    hover: "background ivory, lift 2px"
    rounded: "{rounded.none}"
    padding: "16px 28px (lg), 12px 20px (md)"
  button-ghost:
    border: "1px {colors.ivory-30}"
    textColor: "{colors.ivory}"
  kicker:
    typography: "{typography.mono}"
    icon: "ArrowUpRight 14px in {colors.turquoise}"
  card:
    border: "1px {colors.rule}"
    hover: "background {colors.petrol}"
---

# Design System: The Blvck Stone (v4, "Sala de control")

The working document, in Spanish and with the full rationale, page map, extended content and photo sources, is `docs/DISENO_V4.md`. This file is the tool-facing summary. v3 ("Patio de noche") is kept in `docs/DISENO_V3.md` as history.

## Overview

Structure and rhythm follow the reference the client chose (cryox.be): a full-screen hero whose photos take turns with a slow push-in, a manifesto that lights up word by word while pinned, a photo with chips beside text, a horizontal rail of problem cards, a full-bleed section with rotating pillar tabs, steps with a sticky photo that changes, an accordion of sectors, a centred closing ask, and a footer whose index is set in giant type. Content, colours, type and photos are The Blvck Stone's own.

Constraints that did not change: the 11-colour palette is locked, there is one dark theme across the whole site (no light sections), nothing is invented (pending items are shown as pending), no supplier or third-party brands, no em or en dashes in visible text.

## Colors

- Values are the official "Paleta de Colores.ai" (applied 2026-12-11). **Black** #1A1B1B is the ground. **Petrol** #052E33 fills inset panels (contact block) and card hover, washes every photo (`mix-blend-mode: color`) and starts the OG gradient. Teal #0B7176 and gray-light #E6E6E7 appear in the logo on light grounds and the favicon tile.
- **Ivory** is the only ink, at 100 / 74 / 50 / 30%. Body copy is never below 74%. 30% only on display sizes.
- **Amber** is the action: one solid button per view, plus selection, caret and focus ring.
- **Turquoise** #2FB5AF is the technical accent: kicker arrows, progress bars, active tab line, step labels, mono numbering, open accordion icon, list markers.
- **Rule** (ivory 12%) is the only line colour: card borders, hairlines between rows, section dividers.
- The mark is the client's official artwork (`src/components/brand/`, paths verbatim from the .ai). On the dark site: upper triangle in official turquoise #2FB5AF, lower triangle and name in ivory (`ON_DARK`); on light grounds the master colours teal #0B7176, #333333 and #1A1B1B (`ON_LIGHT`). Favicon and app icons use the official filled icon on #E6E6E7. Coral is for form errors only. Mint is unused.

## Typography

One family, three widths: Archivo `wdth 62` heavy capitals for display and numerals, `wdth 75` for titles, normal width for body. JetBrains Mono, uppercase and tracked, for kickers, chips, spec labels and calculation bases.

**Whole Word Rule.** Every display line sits in a size container (`.cq`) and declares its longest word (`--fit`); `.fit` sets `min(--cap, 100cqi / (letters × 0.56))`, so no word ever breaks or overflows. When a line has a measure in `ch`, `Display` widens it to at least 1.2 × the longest word, because condensed capitals run wider than `ch`.

**Leading.** Display at 1.0 (accents on ENERGÍA, CONSTRUCCIÓN never collide); numerals at 0.92.

## Layout

Content column 80rem with 20 / 32px gutters. Sections 96px (mobile) to 128 to 144px. Section opening: kicker, display title, lead at 52ch (`SectionHead`). Grids are 12 columns; split blocks run 6/6 or 5/7. Header is fixed, 72 / 80px, transparent over the hero and solid (black 85% + blur + bottom rule) after 24px of scroll; menu at left, mark at centre, language and action at right; the menu opens a full-screen index.

## Motion

Scroll-driven with `motion/react` (`useScroll`, `useTransform`) and IntersectionObserver; no scroll hijacking. `HeroSlides` (100svh): four photos crossfade every 7s with an 8s push-in (scale 1.1 to 1), a turquoise progress line per slide in the foot bar, paused on hover; on scroll the photo drifts down 16% and the title fades. Hero photos take a lighter wash (`.hero-photo`: saturation 0.6, petrol at 40%). `Manifesto` (220 to 280vh, sticky): word opacity 0.14 to 1 by progress, turquoise progress bar. `PillarTabs`: 6s per tab, paused on hover. `StickySteps`: active step at the screen's middle, photo crossfade 700ms. With `prefers-reduced-motion` nothing is pinned, the hero does not rotate, push in or drift, the manifesto is lit and tabs do not rotate.

## Shapes and elevation

No radius, no shadow, no glass. Separation is hairlines and space. Photos are rectangles without frames. The mark is the only curve (rounded joins). Header and footer use the horizontal lockup (mark with the name beside it, from the official glyphs); the triangles alone appear enormous at 7% opacity behind the footer.

## Components

`src/components/v4/`: `Display`, `Kicker`, `Button`, `Photo`, `SectionHead`, `PageHero`, `HeroSlides`, `Manifesto`, `SplitFeature`, `PainRail`, `PillarTabs`, `LineList`, `StickySteps`, `Figures`, `Accordion`, `CtaBand`, `AboutSplit`, `ContactBlock`. Layout: `Header`, `Footer`, `LocaleSwitcher`. Brand: `components/brand/Logo` (variants `horizontal`, `lockup`, `icon`). Photos in `public/images/v4/`, addressed through `components/v4/media.ts`.

## Do's and Don'ts

Do: keep one amber action per view; open every section with a kicker; give every display line `Display` (never a raw class with a fixed size); wash every photo; verify at 1440, 1024, 768 and 390 with the overflow and broken-word scans.

Don't: add a light section; use any text colour outside the ivory steps (turquoise only for mono labels and icons); round a corner; add a shadow; put a brand-bearing photo on the site; invent a case, client, testimonial or figure.
