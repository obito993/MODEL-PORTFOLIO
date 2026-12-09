# MARKANDEYAN — BEYOND THE FRAME
## 2. Experience Flow & Chapter Journey (`EXPERIENCE-FLOW.md`)

A 10-chapter linear scroll narrative with an optional quick-jump chapter drawer, allowing visitors to experience the portfolio like a fashion film or jump directly to any section for casting.

---

### Persistent Chrome
- **Top Minimal Bar:** Left: `MARKANDEYAN` wordmark (`01`–`10` active chapter indicator). Right: `INDEX` drawer trigger + `CASTING` anchor link.
- **No intrusive floating popups or autoplay audio.**

---

### Chapter-by-Chapter Journey

#### 01. THE AWAKENING (Hero)
- **Mood:** Pure black void with circular spotlight illumination.
- **Visual:** `c6276364-6f5e-4574-b17c-c8b41fe7666f.webp` centered or slightly offset with subtle spotlight vignette blending into `#070708`.
- **Sequence:** Subtle slow camera push-in (`scale 1.04 → 1.0`) → `SplitText` reveal of `MARKANDEYAN` → `BlurText` reveal of `BEYOND THE FRAME` → subtle scroll cue (`SCROLL TO ENTER`).

#### 02. THE INFINITE GALLERY (Interactive 3D Digital Gallery)
- **Mood:** Weightless dark exhibition space (`#070708`).
- **Behavior:** Interactive Three.js / React Three Fiber 3D canvas displaying curated photographs from all categories as floating gallery planes at staggered Z-depths.
- **Interaction:** Drag/wheel or subtle pointer parallax drifts through the gallery; clicking any plane opens the **Fullscreen Lightbox** with metadata and keyboard navigation (`←`/`→`/`Esc`).
- **Fallback:** If WebGL is unavailable or on low-power mobile, renders a tactile horizontal/perspective CSS gallery strip.

#### 03. THE RED DIMENSION (Editorial Chapter)
- **Mood:** Deep crimson/burgundy editorial film scene.
- **Behavior:** Features the red-lit chair-and-book series (`DSC00520.JPG.jpeg` lead, `DSC00513.JPG.jpeg`, `DSC00517.JPG.jpeg`) culminating in the cool white-lit contrast reveal (`DSC00524.JPG.jpeg`) via ScrollTrigger.

#### 04. THE STUDIO (White-Cyclorama Sequence)
- **Mood:** High-contrast shift from dark obsidian to clean gallery white (`#F4F4F2`) with ink-black typography (`#0B0B0D`).
- **Behavior:** Displays the 7 upright studio photographs (`public/images/optimized/studio/*.webp`) as an editorial lookbook sequence—alternating full-body anchor frames (`36105`, `36118`, `DSC00128`) with intimate stool/portrait studies (`36147`, `36150`, `DSC00120`).

#### 05. BEYOND THE LANDSCAPE (Outdoor & Stone Editorial)
- **Mood:** Return to charcoal/obsidian; raw stone texture and coastal atmosphere.
- **Behavior:** Asymmetrical editorial grid pairing `IMG_5835.jpg` and `IMG_5837.jpg` (blindfold/rock-crevice series), with `WhatsApp Image 2026-12-09 at 10.15.18 AM.jpeg` cropped cleanly inside a widescreen architectural frame (hiding its thin black letterbox edges).

#### 06. STREET IDENTITY (Lifestyle & Street Fashion)
- **Mood:** Kinetic, natural daylight street-style.
- **Behavior:** Lead full-bleed/split feature of `IMG_6784.jpg` (red leather jacket) paired with curated lifestyle WebP frames (`572815164_...webp`, `573613629_...webp`, `575307682_...webp`, `567288722_...webp`).

#### 07. THE CREATOR UNIVERSE (Personality, Voice & Visual Experiments)
- **Mood:** Editorial creator showcase separating personal aesthetics, spoken voice, and visual editing.
- **Sub-sections (Clearly Distinct):**
  1. **Creator Profile & Aesthetics:** `f7d2798f-386a-42b5-a77a-797eb6b83b83.webp` + studio plum-satin (`721159527_...webp`, `722934591_...webp`, `722768820_...webp`) + coastal portraits (`565958954_...webp`, `575993274_...webp`, `576525923_...webp`).
  2. **Voice & Personality (Prominent Subsection — 2 Speaking Videos):** Dedicated two-column spotlight for the two speaking videos in `public/videos/voice/` (`31.90s` and `22.10s`) with extracted poster thumbnails, clear titles, and custom controls (paused & muted by default until played).
  3. **Visual Experiments (Separate Subsection — 4 Edited Clips):** Distinct 4-card reel gallery for the four visual-edit clips in `public/videos/visual edits/` (`10.75s`–`20.66s`), clearly separated from Voice & Personality.

#### 08. COMMERCIAL APPEARANCES (VIDA)
- **Mood:** Clean editorial case-study band.
- **Verified Credit Copy:** *"Appeared as a model in a VIDA commercial campaign alongside Sai Sudharsan, represented through AURAXFASHION."* (Explicitly avoids claiming lead/speaking role or implying that the full advertisement is available.)
- **Media:** Campaign cover (`777165204_...webp`), supporting collage (`774970397_...webp`), and the single `12.20s` `720×720` clip (`videos/vida/...mp4`) clearly labelled **Commercial Excerpt (12s)** with `vida__AQMvfyogQyQ61lak.webp` poster.

#### 09. THE CASTING DOSSIER (Model Profile)
- **Mood:** Crisp, agency-ready comp-card layout.
- **Verified & Specified Fields:**
  - **Name:** `MARKANDEYAN`
  - **Agency:** `AURAXFASHION`
  - **Categories:** `Runway`, `Editorial`, `Commercial`
  - **Waist:** `26 inches`
  - **Hips:** `28 inches`
  - **Shoe Size:** `UK 7`
- **Editable / Unpublished Fields (Stored in `src/data/portfolio.ts`, never fabricated):**
  - **Height:** Editable & unpublished until confirmed
  - **Chest:** Blank until provided
  - **Age:** Editable
  - **Eye Colour / Hair Colour / Location / Contact:** Not invented or populated unless explicitly provided later.

#### 10. THE FINAL FRAME (Social & Closing Scene)
- **Mood:** Quiet, memorable fade-out.
- **Content:** Clean Instagram profile preview (`instagram-profile-clean.webp`) linking to `https://instagram.com/themarkandeyan/`, editable booking/contact placeholder fields (never invented), and closing `BEYOND THE FRAME` signature.
