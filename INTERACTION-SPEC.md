# MARKANDEYAN — BEYOND THE FRAME
## 3. Interaction, 3D & Animation Specification (`INTERACTION-SPEC.md`)

### 3.1 Existing Stack Validation & Dependencies
Verified in `package.json` and `src/index.css`:
- **Installed & Ready:** `react@^19.3.1`, `react-dom@^19.3.1`, `vite@^8.4.0`, `tailwindcss@^4.3.5`, `@tailwindcss/vite@^4.3.5`, `@fontsource-variable/geist@^5.3.1` (imported in `src/index.css`), `gsap@^3.15.1`, `motion@^12.43.0`, `lucide-react@^1.89.0`, `shadcn@^4.24.1`, and React Bits (`SplitText.tsx`, `BlurText.tsx`, `Magnet.tsx`).
- **3D Engine (Add Only After Implementation Approval):** `three`, `@types/three`, `@react-three/fiber` (v9+ for React 19 compatibility), and `@react-three/drei`.

---

### 3.2 Navigation Behavior
- **Minimal Top Header:** Transparent over *The Awakening*, transitions to `rgba(7, 7, 8, 0.82)` with `backdrop-filter: blur(12px)` after scrolling past `100px`.
- **Chapter Index Drawer:** Triggered by `INDEX` button or `M` key. Lists chapters `01`–`10`; clicking smoothly scrolls to the section without hijacking native scroll.
- **No Scroll Hijacking:** Native browser scrollbar and wheel physics remain untouched; GSAP `ScrollTrigger` scrubs visual states passively (`scrub: true` or `once: true` reveals).

---

### 3.3 3D Gallery Interaction (*02. The Infinite Gallery*)
- **Scene:** 10 curated curved floating-photo planes arranged along a gentle arc inside a `#070708` void, using **appropriately sized WebP previews** (not raw `6000×4000` / `4000×6000` textures) for smooth GPU memory and 60fps performance.
- **Intuitive & Accessible Controls:**
  - Drag, on-screen `Prev` / `Next` buttons, or subtle pointer parallax to glide smoothly through the curved arc.
  - **View Toggle (`3D Arc` / `Grid View`):** Visitors are **never forced** to interact with 3D to access photographs—an instant `Grid View` toggle and keyboard-accessible index strip sit right below the stage, and every photograph also appears in its respective editorial chapter (`03`–`08`).
  - **No Scroll Trap:** Vertical page scrolling continues normally.
- **Hover / Focus:** Hovered plane elevates subtly (`z + 0.35`), burgundy hairline border appears, caption fades in below.
- **Click / Enter:** Loads the **full-resolution** photograph on demand inside the **Fullscreen Lightbox** with metadata and `←` / `→` / `Esc` controls.

---

### 3.4 Fullscreen Image Lightbox
- **Trigger:** Click any photograph in the 3D gallery or editorial/studio/outdoor/lifestyle/creator/VIDA grids.
- **Presentation:** Full-viewport `#070708/95` backdrop, `object-contain` image preserving 100% original aspect ratio, filename/category caption, `←` / `→` navigation, `Esc` or click-outside to close.
- **Focus Trap & Scroll Lock:** Locks background scroll while open and restores focus to the triggering element on close.

---

### 3.5 Video Player Presentation (*Sections 07 & 08*)
- **No Autoplay Audio:** All videos start paused with their extracted WebP poster frame (`poster="/images/optimized/video-thumbnails/..."`).
- **Voice & Visual Edits (`9:16`):** Clean custom-styled `<video>` container with play/pause toggle, mute/unmute toggle, progress bar, and duration badge (`31.90s`, `22.10s`, etc.). Playing one video automatically pauses any other currently playing video.
- **VIDA Clip (`1:1`, `12.20s`, no audio track):** Loops cleanly when played, clearly labeled *Commercial Clip (Excerpt)*.

---

### 3.6 Loading, Hover & Touch Interactions
- **Initial Load:** Immediate render of *The Awakening* hero with `SplitText` + `BlurText` (`trigger="load"`). No fake 5-second preloader blocking content.
- **Hover (Desktop):** Subtle `scale(1.02)` image zoom inside `overflow-hidden` frames (`duration: 0.6s`, `cubic-bezier(0.22, 1, 0.36, 1)`); `Magnet` wrapper on primary CTA buttons.
- **Touch (Mobile/Tablet):** Tap to open lightbox or play video; no hover-dependent hidden content.

---

### 3.7 Reduced Motion & Keyboard Accessibility
- **`prefers-reduced-motion: reduce`:**
  - Disables GSAP parallax scrubbing, camera push-ins, and 3D continuous drift.
  - Renders static crisp frames and instant opacity fades.
- **Keyboard Accessibility:**
  - Full `Tab` order across header, 3D gallery fallback list/buttons, lightbox controls, and video controls.
  - Visible focus rings (`2px solid #9E2A33`, `outline-offset: 3px`).
  - `Esc` closes lightbox and chapter drawer; `←`/`→` navigates lightbox slides.
