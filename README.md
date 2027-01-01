# LSRSP — Portfolio

> **Iaroslav Marchenkov** · CG Artist & 3D Motion Designer
> Live Site: [https://losereasp.com](https://losereasp.com)

Personal portfolio and experimental 3D R&D showcase featuring environment art, 3D animation, product motion, interactive WebGL breakdowns, and Lab sketches. Built with a Swiss editorial aesthetic (*cream canvas `#F0F0EE`, hairline `2px` grids, pure black cinematic moments, restrained `#FF5F1F` accent*) and full **EN / RU** localization.

---

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, React 19, TypeScript)
- **3D & WebGL:** [Three.js](https://threejs.org/), [React Three Fiber](https://r3f.docs.pmnd.rs/), `@react-three/drei`, `@react-three/postprocessing`
- **Motion:** [GSAP](https://gsap.com/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) + CSS design tokens (`DESIGN.md`, `brand-spec.md`)
- **Typography:** Impact / Arial Black (Display Headers) & [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (Body & Technical Metadata)

---

## Pages & Features

- **Home (`/`)**
  - Full-bleed Showreel Hero (`showreel.webm` / `showreel.mp4`) with scroll-linked fade, pause-offscreen optimization, and custom `PLAY REEL` cursor
  - Hybrid Bento Grid for Selected Works (`INFINITE ORIGINALS`, `ECHOES OF KALYAZIN`, `THE LAST MECHANIC`, `FROST CORE`, `RAMPAGE RALLY`, `THE VISIT`) with hover video previews
  - Drag-enabled **Lab Reel** horizontal carousel (`SketchesReel`) with fullscreen lightbox
  - Case Study Overlay (`ProjectOverlay`) with interactive before/after sliders, Three.js `.glb` viewer (`AssetViewer`), FLIP asset grid, and keyboard hotkeys (`←` / `→` switch project, `Space` play/pause, `M` mute, `Esc` close)
- **Work Archive (`/work`) & Canonical Case Studies (`/work/[slug]`)**
  - Full indexed project table (`INFINITE ORIGINALS`, `ECHOES OF KALYAZIN`, `THE LAST MECHANIC`, `FROST CORE`, `THE VISIT`, `RAMPAGE RALLY`, `STANLEY BOTTLE`) with cursor-tracking hover preview
  - Static deep links (`/work/[slug]`) with per-project Open Graph & Twitter Card metadata and History API synchronization
- **About (`/about`)**
  - Biography, primary & expanding 3D stack, downloadable EN/RU CV PDFs, and social links
- **Bilingual Support (EN / RU)**
  - Instant client-side language toggle persisted in `localStorage`
- **Archived R&D (`src/app/_tools`)**
  - Meshstash local-first 3D asset catalog showcase (currently disabled via Next.js private folder convention)

---

## Project Structure

```text
src/app/
├── data/projects.ts          # Project catalog & localized descriptions
├── i18n/translations.ts      # EN / RU UI copy
├── context/LanguageContext.tsx
├── work/                     # /work archive & /work/[slug] static routes
├── about/                    # /about page & metadata
├── _tools/                   # Archived /tools showcase
├── ProjectOverlay.tsx        # Case study modal & breakdowns
├── AssetViewer.tsx           # Dynamic Three.js GLB model viewer
├── SketchesReel.tsx          # Horizontal drag reel
├── robots.ts & sitemap.ts    # SEO crawl & sitemap generation
public/                       # Media assets & CV PDFs
DESIGN.md                     # Design system reference
brand-spec.md                 # Brand tokens & posture rules
AGENTS.md                     # AI coding agent instructions
```

---

## Local Development

```bash
git clone https://github.com/losereasp/site-portfolio.git
cd site-portfolio

npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Build & Verification

```bash
# Type check
npx tsc --noEmit

# Lint
npm run lint

# Production build & start
npm run build
npm run start
```

---

## Contact

- **Website:** [losereasp.com](https://losereasp.com)
- **Email:** [iaroslav@losereasp.com](mailto:iaroslav@losereasp.com)
- **Telegram:** [@losereasp](https://t.me/losereasp)
- **ArtStation:** [artstation.com/losereasp](https://www.artstation.com/losereasp)
- **Behance:** [behance.net/losereasp](https://www.behance.net/losereasp)
- **LinkedIn:** [linkedin.com/in/losereasp](https://www.linkedin.com/in/losereasp/)
- **Vimeo Reel:** [vimeo.com/1175696148](https://vimeo.com/1175696148)
