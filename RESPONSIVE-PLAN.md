# MARKANDEYAN — BEYOND THE FRAME
## 4. Responsive, Performance & Fallback Plan (`RESPONSIVE-PLAN.md`)

### 4.1 Breakpoint Strategy

| Breakpoint | Viewport | Layout & 3D Behavior |
| :--- | :--- | :--- |
| **Desktop** | `≥ 1024px` | Full asymmetric editorial spreads, interactive Three.js/R3F 3D gallery (`75vh`–`85vh`), multi-column video grids (`2` cols for Voice, `4` cols for Visual Edits), side-by-side Casting Dossier. |
| **Tablet** | `768px – 1023px` | `2`-column editorial grids, simplified 3D gallery (reduced plane count / lower DPR capped at `1.5`), `2×2` grid for Visual Edits. |
| **Mobile** | `< 768px` | Single-column cinematic stack, `100svh` hero, **CSS horizontal snap-scroll gallery** replacing heavy WebGL 3D canvas (or opt-in lightweight view) for smooth 60fps battery-friendly scrolling, `1`-column or `2`-column video cards. |

---

### 4.2 WebGL & Low-Power Fallbacks
- **WebGL Detection:** Check `WebGLRenderingContext` availability + `ErrorBoundary` around the `<Canvas>` component.
- **Fallback:** If WebGL fails or is disabled, seamlessly render a curated **Interactive Perspective Strip** (horizontal drag/scroll cards with subtle CSS 3D tilt) so no visitor ever sees a blank box or crash.
- **DPR Cap:** Cap Three.js `dpr` at `[1, 1.75]` to prevent 4K/Retina GPU overload on integrated GPUs.

---

### 4.3 Performance & Media Optimization Plan
- **3D Scene Texture Budget (Critical):**
  - **Do not** load all `6000×4000` / `4000×6000` high-resolution photographs simultaneously into the Three.js scene.
  - Generate lightweight 3D preview thumbnails (e.g., max `800px`–`1024px` WebP inside `public/images/optimized/3d-previews/`) when implementation begins, and load full-resolution images **on demand** only when a visitor opens the Fullscreen Lightbox or scrolls to an image.
- **Use Prepared WebP Copies:**
  - Serve `public/images/optimized/studio/*.webp` upright copies instead of raw sideways JPEGs.
  - Serve `public/images/optimized/creator|lifestyle|outdoor/*.webp` for all former `.heic` assets.
  - Serve `public/images/optimized/social/instagram-profile-clean.webp` (`138 KB`).
- **Lazy Loading:**
  - Hero image (`c6276364-...webp`): `loading="eager"`, `fetchPriority="high"`.
  - All below-the-fold images: `loading="lazy"`, `decoding="async"`.
  - All `<video>` elements: `preload="none"` with lightweight `.webp` `poster` attributes (`20 KB – 159 KB`), loading `.mp4` streams only when the user clicks play.
- **Dependencies:** Verified `@fontsource-variable/geist@^5.3.1`, `react@^19.3.1`, `gsap@^3.15.1`, `motion@^12.43.0`, `lucide-react@^1.89.0`, `tailwindcss@^4.3.5`, and `shadcn@^4.24.1` are already installed. Only add `three`, `@types/three`, `@react-three/fiber`, and `@react-three/drei` after implementation approval.
