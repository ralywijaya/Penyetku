---
name: "Penyetku — High-End Dark Culinary"
description: "Luxury dark forest green and warm gold design system for Penyetku, an authentic Indonesian Sambal Matah culinary brand."
---

## Overview

Penyetku embodies **High-End Dark Culinary Luxury** — pairing a deep forest green backdrop with warm burnished gold accents, refined serif typography, and moody editorial food photography. The interface feels intimate, artisanal, and confident, evoking the warmth of freshly ground spices and handcrafted ceramicware.

Designed for Indonesian culinary enthusiasts seeking an elevated dining and online ordering experience, every surface prioritizes visual appetite appeal, generous breathing room, and effortless conversion toward ordering or table reservation.

## Colors

The palette is anchored in deep emerald-forest tones (`#0A1F14` and `#06130C`) to let warm, spice-rich food photography glow. Warm gold (`#E5C158` and `#8C7843`) marks brand emblems and primary calls to action, while creamy parchment (`#F3E5AB`) and soft sage (`#C8D3CD`) ensure crisp legibility.

- **Primary (`#E5C158`):** Signature warm gold used for the central crest badge, circular cart/order icon button, and fine decorative accents.
- **Secondary (`#8C7843`):** Muted antique gold used for primary hero action buttons and subtle highlight borders.
- **Surface (`#0A1F14`) & Surface Deep (`#06130C`):** Alternating dark forest green canvases that separate landing sections without heavy dividers.
- **Surface Container (`#163021`):** Elevated card surface for feature highlights, paired with `#254734` hairline borders.
- **Text Roles:** `#F3E5AB` for warm gold-cream headings and `#C8D3CD` for body copy and navigation links.

```yaml
colors:
  primary: "#E5C158"
  on-primary: "#0A1F14"
  secondary: "#8C7843"
  on-secondary: "#05100A"
  surface: "#0A1F14"
  on-surface: "#F3E5AB"
  surface-deep: "#06130C"
  on-surface-deep: "#C8D3CD"
  surface-container: "#163021"
  on-surface-container: "#F3E5AB"
  body-text: "#C8D3CD"
  outline: "#254734"
  outline-gold: "#8C7843"
```

## Typography

**Playfair Display** brings editorial heritage and culinary prestige to headlines and section titles, while **Plus Jakarta Sans** delivers clean, modern legibility for Indonesian menu descriptions, navigation, and pricing. **Spline Sans Mono** supports tabular numeric alignment where needed.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: 1.1px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: 0.5px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 38px
    fontWeight: 600
    lineHeight: 46px
    letterSpacing: 0.4px
  headline-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: 0.2px
  headline-sm:
    fontFamily: "Playfair Display"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0.2px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0.2px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 25px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 1.2px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 1.4px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

A **12-column Fixed-Max-Width Grid** (`max-w-[1200px]`) structures desktop sections with generous vertical breathing room (`80px–100px` section padding), collapsing gracefully to a single-column fluid stack on mobile (`390px`) with `24px` horizontal page margins.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-y: 88px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved through **tonal surface alternation** (`#0A1F14` vs `#06130C`) and **deep ambient shadows** beneath culinary photography so bowls and platters settle naturally into the dark forest canvas. Cards rely on subtle `#254734` hairline outlines on `#163021` surfaces rather than heavy drop shadows.

## Shapes

Restrained, architectural geometry defines the brand: crisp `4px` corners on buttons, feature cards, and menu thumbnails, paired with `9999px` circular frames exclusively for icon badges and action buttons.

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 4px
  md: 4px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are unhurried and refined. Hover states on gold buttons and navigation links transition smoothly in `180ms`, while image cards and overlays settle with an ease-out curve. Nothing loops or pulses decoratively, and `prefers-reduced-motion` is respected.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, artisanal, and appetizing in Indonesian — celebrating authentic Nusantara spices without exaggeration or buzzwords.
- **Capitalisation:** Uppercase with wide tracking for the brand wordmark, primary hero headline, and primary CTA buttons; Title Case for section titles and menu dish names.
- **Pricing & Hours:** Indonesian Rupiah formatted as `Rp 35.000` with `tabular-nums`, and operating hours in 24-hour WIB format (`10.00 – 22.00 WIB`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **List** → `@components/list.html` — `list-single`, `list-two-line`, `list-leading-icon`, `list-trailing-action`, `list-interactive`, `list-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
