<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# LSRSP Portfolio — Agent Guide

Personal portfolio of **Iaroslav Marchenkov (LSRSP)** — CG Artist & 3D Motion Designer.
Live site: `https://losereasp.com`.

## Stack & Runtime

- **Framework:** Next.js 16 (App Router, React 19, TypeScript)
- **Styling:** Tailwind CSS v4 (`src/app/globals.css` with `@theme inline`)
- **Motion:** GSAP (`gsap` — Framer Motion is **not** installed)
- **3D:** Three.js / `@react-three/fiber` / `@react-three/drei` / `@react-three/postprocessing` (loaded dynamically via `next/dynamic` with `ssr: false` inside `src/app/AssetViewer.tsx`)
- **Cloudflare:** When interacting with Cloudflare, use the `cf` CLI unless the project has a Wrangler configuration file.

## Design System & Brand Rules

Before changing any UI, layout, color, typography, or motion, read:
- `DESIGN.md` — component patterns, type scale, spacing, responsive rules
- `brand-spec.md` — color tokens, voice & tone, posture rules

Non-negotiable visual rules:
- **Palette:** Cream canvas `#F0F0EE` (`bg-bg`), pure black `#000000` (`bg-dark`) only for cinematic moments (hero, video, before/after, scrolled nav), dark ink `#111111` (`text-fg`), single accent `#FF5F1F` (`text-accent` / `bg-accent`) — max twice per visible screen.
- **Typography:** `font-primary` (Impact / Arial Black) is **always `UPPERCASE`** with `tracking-normal` or `tracking-tight`. `font-mono` (JetBrains Mono) is used for body copy, labels, eyebrows, and metadata.
- **Geometry:** Hairline `gap-[2px]` bento/breakdown grids, sharp corners (`rounded-sm` on cards), no drop shadows except modals.
- **Motion:** GSAP `expo.out` on enter, `expo.in` / `power2.in` on exit; CSS transitions `duration-300` to `duration-700`.

## Repository Map

```text
src/app/
  layout.tsx                  # Root layout, Google Fonts, base metadata, LanguageProvider
  page.tsx                    # Home: Hero, Bento Selected Works, SketchesReel, Lightbox, ProjectOverlay
  globals.css                 # Tailwind v4 @theme tokens & custom keyframes
  robots.ts / sitemap.ts      # SEO crawl rules & sitemap (keep PROJECT_SLUGS in sync!)
  data/projects.ts            # Single source of truth for project data (EN + RU)
  i18n/translations.ts        # Bilingual UI dictionary (en / ru)
  context/LanguageContext.tsx # Client language state (localStorage: portfolio_lang)
  work/
    layout.tsx                # /work canonical metadata
    page.tsx                  # Server entry for /work
    WorkArchiveClient.tsx     # Archive index table + floating hover preview + overlay
    [slug]/page.tsx           # Canonical static project routes (/work/[slug]) + OG metadata
  about/
    layout.tsx                # /about canonical metadata
    page.tsx                  # Bio, tool stack, CV downloads, social links
  _tools/                     # Intentionally disabled route (returns 404); Meshstash R&D showcase
  ProjectOverlay.tsx          # Full case study modal (hotkeys: ←/→, Space, M, Esc) + custom project layouts
  ProjectCard.tsx             # Bento project card with hover video
  SketchesReel.tsx            # Horizontal drag carousel for Lab Reel sketches
  AssetViewer.tsx             # Interactive Three.js GLB viewer
public/                       # Static media (WebP/JPG/MP4/WebM/GLB) and CV PDFs
docs/superpowers/             # Design specs and implementation plans
```

## Content & Localization Conventions

- **Bilingual (EN/RU):** Every user-facing string must exist in both `en` and `ru` in `src/app/i18n/translations.ts`, and every project in `src/app/data/projects.ts` must provide `categoryEn`/`categoryRu` and `descriptionEn`/`descriptionRu` (plus `thematicHeaderEn`/`thematicHeaderRu` when used).
- **Direct project URLs:** Projects open as an overlay on `/` and `/work` via `window.history.pushState('/work/<slug>')` AND resolve directly as static routes at `/work/[slug]`.
- **Disabled `/tools` route:** `src/app/_tools` is intentionally prefixed with `_` to return 404 and stay excluded from nav and sitemap. Do not re-enable unless explicitly requested.
- **Media:** Prefer `.webp` for images and `.mp4` (H.264, `playsInline`, `muted`) for video. Avoid large `.gif` files.
- **Project-specific skills:** Use `.agents/skills/add-portfolio-project` when adding/reordering projects, and `.agents/skills/update-portfolio-content` when updating CVs, sketches, or copy.

## Verification Commands

Always run after code changes:
```bash
npx tsc --noEmit
npm run lint
npm run build
```
