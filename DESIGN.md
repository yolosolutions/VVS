---
name: VVS Enterprises
description: Industrial infrastructure, heavy earthmoving, municipal fleet, and commercial logistics web system.
colors:
  navy: "#081a2b"
  navy-deep: "#061421"
  navy-mid: "#102b45"
  accent-green: "#167c37"
  accent-green-hover: "#12642c"
  accent-light: "#34d067"
  safety-amber: "#fcd34d"
  ink: "#142538"
  muted: "#4a5a6c"
  pale: "#f3f6f8"
  line: "#e1e7ec"
typography:
  display:
    fontFamily: "Manrope, sans-serif"
    fontSize: "48px"
    fontWeight: 800
    lineHeight: 1.13
    letterSpacing: "-0.05em"
  body:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
rounded:
  none: "0px"
  pill: "9999px"
spacing:
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.accent-green}"
    textColor: "#ffffff"
    rounded: "{rounded.none}"
    padding: "12px 20px"
  card-surface:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "16px"
---

# Design System: VVS Enterprises

## Overview

**Creative North Star: "Industrial Command & Grounded Fleet"**
VVS Enterprises pairs high-contrast deep navy operational bands (`#081a2b`) with crisp light-ground content sections (`#ffffff`, `#f3f6f8`) and real site photography. The visual system communicates 30+ years of heavy civil, municipal, and logistics capability with zero decorative filler.

**Key Characteristics:**
- Deep navy (`#081a2b`) hero and government/CTA bands contrasted against clean `#ffffff` and `#f3f6f8` surfaces.
- Sharp rectangular geometry (`0px` card/button radius) paired with `9999px` pill badges for fleet specs and gallery tags.
- Real operational photography in `images/` with directional dark slate scrims on hero banners and `16:9` aspect-ratio framing on cards.

## Colors

### Primary / Accent / Neutral
- **Deep Navy** (`#081a2b`): Primary dark surface for heroes, navigation CTA, fleet cards, and footer.
- **VVS Green** (`#167c37` on light/buttons, `#34d067` on dark navy): Primary brand accent for metrics band, primary CTAs, eyebrows, and active highlights (5.25:1+ contrast).
- **Safety Amber** (`#fcd34d`): High-visibility pill badge text and breadcrumb/spotlight accents on dark overlays.
- **Ink Slate** (`#142538`) & **Muted Slate** (`#4a5a6c`): Primary and secondary text on light backgrounds (6.9:1+ contrast).
- **Pale Surface** (`#f3f6f8`) & **Line Border** (`#e1e7ec`): Alternating section backgrounds and `1px` card borders.

## Typography

**Display / Body Fonts:** `Manrope` (headings, metrics, card titles) and `DM Sans` (body copy, navigation, form controls).

## Layout

Centered `min(1180px, calc(100% - 48px))` container with responsive breakpoints at `1000px`, `900px`, `780px`, and `540px`.

## Elevation & Depth

Cards use `1px solid #e1e7ec` borders with subtle ambient shadow (`0 8px 24px #0a1b2d0a`) and `cubic-bezier(0.22, 1, 0.36, 1)` hover lift.

## Shapes

Sharp `0px` corners on containers, cards, and buttons; `9999px` pill radius reserved for specification pills and gallery category tags.

## Components

- **Buttons (`.btn`):** `min-height: 44px`, `12px 20px` padding, `12px` semibold label.
- **Cards (`.service-card`, `.division-card`, `.fleet-card`, `.project-card`):** `1px solid #e1e7ec` border, `1400×788` (`16:9`) `object-cover` imagery with `loading="lazy"`.
- **Interactive Gallery & Lightbox:** Category filter pills + keyboard-accessible dialog (`Escape` close, `44×44px` close button).

## Do's and Don'ts

- **Do:** Preserve all 24 local image paths in `images/`, `og:image` / `twitter:card` metadata, and verified fleet/contact facts.
- **Don't:** Replace local photography with stock URLs or abstract 3D placeholders.
