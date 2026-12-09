# MARKANDEYAN — BEYOND THE FRAME
## 1. Visual Identity & Design System (`DESIGN-DIRECTION.md`)

### 1.1 Brand Positioning
- **Brand Name:** MARKANDEYAN
- **Creative Title:** BEYOND THE FRAME
- **Agency:** AURAXFASHION
- **Direction:** Hybrid Cinematic Fashion Film + Interactive 3D Digital Gallery
- **Tone:** Luxury fashion editorial, restrained drama, tactile photography, authentic creator personality—never templated, never neon/cyberpunk, never cluttered.

---

### 1.2 Color Palette

| Role | Token Name | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Primary Background | `--bg-obsidian` | `#070708` | Main canvas, hero backdrop, 3D gallery void |
| Elevated Surface | `--bg-charcoal` | `#111114` | Cards, casting dossier table, modal backdrop |
| Subtle Hairline | `--border-ash` | `#242429` | 1px editorial dividers, subtle frame borders |
| Primary Text | `--text-ivory` | `#F5F4F0` | Display headlines, primary copy |
| Secondary Text | `--text-silver` | `#A1A1AA` | Captions, metadata, timestamps |
| Muted Text | `--text-slate` | `#6B6B73` | Index numbers (`01`–`10`), micro-labels |
| Primary Accent | `--accent-burgundy` | `#7A1C24` | Crimson tie/red-room echo, active states, subtle highlights |
| Secondary Accent | `--accent-crimson` | `#9E2A33` | Hover states on primary CTAs, chapter markers |
| Studio Contrast Surface | `--surface-studio` | `#F4F4F2` | Section 04 (*The Studio*) white-cyclorama editorial band |
| Studio Contrast Text | `--text-ink` | `#0B0B0D` | Typography inside Section 04 (*The Studio*) |

**Strict Restraints:**
- No multi-stop rainbow gradients or ambient neon glows.
- Lighting atmosphere comes from **the photographs themselves** (spotlight circle, red-room gel, white cyclorama, natural daylight).

---

### 1.3 Typography System

| Tier | Font Family | Weight / Style | Scale (Desktop → Mobile) | Tracking / Leading | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero** | `Cormorant Garamond` / `Instrument Serif` (Editorial Serif) | 400–600, uppercase / mixed | `clamp(3.2rem, 8vw, 7.5rem)` | `-0.02em` / `0.95` | `MARKANDEYAN`, chapter titles |
| **Sub-Title / Tag** | `Geist Variable` (installed via `@fontsource-variable/geist`) | 400–500, uppercase | `0.75rem – 0.9rem` | `+0.28em` / `1.4` | `BEYOND THE FRAME`, section indices (`01 / 10`) |
| **Section Heading** | Editorial Serif | 500 | `clamp(2rem, 4.5vw, 4rem)` | `-0.015em` / `1.05` | Chapter headings |
| **Body / Editorial** | `Geist Variable` (verified in `package.json` & `src/index.css`) | 400 | `1rem – 1.125rem` | `0` / `1.65` | Bio, campaign notes, captions |
| **Technical / Dossier** | `JetBrains Mono` / system mono | 400 | `0.8rem` | `+0.06em` / `1.5` | Frame indices, dimensions, video durations, measurements |

---

### 1.4 Layout & Spacing Principles
- **Container Max-Width:** `1440px` for editorial grids; `100vw` full-bleed for *The Awakening* (Hero) and *The Infinite Gallery* (3D).
- **Vertical Rhythm:** Generous breathing room between chapters (`py-24 md:py-36`), treating each scroll chapter like a film scene or magazine spread.
- **Image Framing:** Never crop faces or stretch aspect ratios (`object-cover` only when container matches orientation; `object-contain` in lightbox/fullscreen).
- **Watermark & Attribution Integrity:** Original photographs are displayed honestly without retouching or watermark removal.
