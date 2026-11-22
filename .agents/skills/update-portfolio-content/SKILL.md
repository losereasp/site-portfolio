---
name: update-portfolio-content
description: Update recurring LSRSP portfolio content — CV PDFs (EN/RU with cache busting), Lab Reel sketches, About bio/stack, social links, or bilingual copy — following brand and design rules.
---

# Update Portfolio Content

Use this checklist for routine content updates on `losereasp.com`.

## 1. Updating CV PDFs

1. Replace the files in `public/`:
   - `public/Iaroslav-Marchenkov-CV-EN.pdf`
   - `public/Iaroslav-Marchenkov-CV-RU.pdf`
   (Do not commit `.docx` source files — they are gitignored.)
2. Bump the `?v=YYYYMMDD` cache-buster query string on both links in `src/app/about/page.tsx` so browsers and CDNs fetch the new PDF immediately.
3. Verify both EN and RU links resolve cleanly.

## 2. Adding a Sketch to the Lab Reel

1. Place the optimized `.mp4` (and optional `.webp` poster frame) in `public/` with prefix `sketches_` (e.g., `sketches_name.mp4`, `sketches_name_poster.webp`).
2. Add an item to `SKETCHES` in `src/app/page.tsx`:
   - `id`: unique snake_case identifier
   - `label`: `"SOFTWARE // TITLE"` in uppercase (e.g., `"HOUDINI // APOLLO"`)
   - `aspect`: numeric ratio (`16 / 9`, `9 / 16`, `4 / 5`, `1 / 1`)
   - `video` + `poster` (or `isImage: true, image` for stills)

## 3. Updating Copy, Bio, Stack, or Links

- **Translations:** Update **both** `en` and `ru` keys in `src/app/i18n/translations.ts`. Keep copy terse and specific per `brand-spec.md`.
- **Social links:** Links appear in three places — keep them consistent when adding/changing a profile:
  - `src/app/HeroSection.tsx`
  - `src/app/Footer.tsx`
  - `src/app/about/page.tsx` (always include `rel="noopener noreferrer"` and `aria-label` on icon-only links)
- **Vimeo Showreel URL:** Appears in `src/app/HeroSection.tsx`, `src/app/MainNavbar.tsx`, and `src/app/Footer.tsx`.

## 4. Verify

```bash
npx tsc --noEmit
npm run lint
npm run build
```
