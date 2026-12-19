# Mobile performance audit: pratap.life

Audit date: 2026-12-19. Target: mid-range Android (Snapdragon 8 Gen 1) lag while idle and while scrolling.

## Main causes of lag (fixed)

| # | Issue | Where | Why it lagged | Fix |
|---|-------|-------|---------------|-----|
| 1 | Full-screen animated SVG filter (`feTurbulence` + 2× `feDisplacementMap` + `blur`) re-rendered every frame | `LandingPage.tsx` → `etheral-shadow.tsx` | Heaviest item on the page. The filtered layer was `rgba(255,255,255,0)` (fully transparent), so it cost a full-screen GPU filter pass per frame for nothing visible | Removed the `animation` prop, so no filter. The grain/noise overlay is kept |
| 2 | Aurora background animated `background-position` forever with `blur(10px)`, `mix-blend-difference` and `background-attachment: fixed` | `aurora-background.tsx` | Full-viewport repaint + blur + blend every frame | Animation runs only on `md+` screens and is off with reduced motion. Removed the unused `will-change` layer |
| 3 | Stars canvas redrew at 60fps forever, built a new color string per star per frame, and regenerated all stars (React re-render) on every mobile URL-bar show/hide | `stars-background.tsx` | Constant main-thread work, plus jank spikes when scrolling direction changed | Throttled to ~20fps (twinkle is 3 to 5 s, so it looks the same), paused when the tab is hidden, static with reduced motion, and regenerates only on real size changes |
| 4 | Lenis smooth-scroll ran its own rAF loop on touch devices | `LandingPage.tsx` | Extra per-frame JS. Native touch scrolling is smoother on phones | Lenis is enabled only for real mouse pointers |
| 5 | Custom glow cursor mounted on phones: a full-screen `mix-blend-screen` fixed layer and `* { cursor:none }` | `GlowCursor.tsx` | A full-viewport blend layer forces the whole page to composite through a blend every frame | Mounted only on devices with a mouse. On desktop, swapped per-mousemove `getComputedStyle` for `closest()` and stopped re-binding listeners |
| 6 | ~61 elements using `backdrop-filter` blur over an animated background (skills badges, project cards, experience card, connect section, buttons) | `SkillsRibbon.tsx`, `LandingPage.tsx`, `ExperienceSection.tsx`, `ConnectSection.tsx`, `shiny-button.tsx` | Each backdrop blur re-blurs what is behind it whenever that repaints, and the background never stopped repainting | Blur is `md+` only. On mobile the backgrounds are a bit more opaque instead |
| 7 | Skills ribbon reveal mask used a Gaussian blur on a 2600px-tall SVG mask that changed every scroll frame | `SkillsRibbon.tsx` | Re-rasterized a huge blurred mask on every scroll frame | No mask blur on mobile (desktop unchanged) |
| 8 | 43 skill badges re-ran spring entry animations each time they entered or left view | `SkillsRibbon.tsx` | Dozens of JS springs during scroll | On mobile they animate once (`once: true`) |
| 9 | Project-card glow read and wrote layout inside one loop on every scroll event | `reveal-grid.tsx` | Forced reflow per card per scroll event | Reads all rects first, then writes, at most once per frame (rAF-coalesced) |

## Load-time issues (fixed)

| # | Issue | Fix |
|---|-------|-----|
| 10 | JS bundle 775 KB (240 KB gzip). `pdfjs-dist` was bundled for a dead "upload resume" modal that nothing could open | Removed the dead modal and file input. Bundle is now 441 KB (141 KB gzip), about 43% smaller |
| 11 | `gyftport.png` was 1000×1000 / 447 KB, shown at 48px | Resized to 128px / 9 KB |
| 12 | Favicon was an 893×893 / 611 KB PNG | Added `favicon.png` (64px, 4 KB) and `apple-touch-icon.png` |
| 13 | Fonts had no `font-display`, so text stayed invisible until the 350 KB font loaded | Added `font-display: swap` and preloaded the Case and Turbine fonts |
| 14 | Page title was `frontend`, with no description or OG tags | Added title, description, theme-color and OG tags |

## Noted, not changed

- `ShinyButton` animates a CSS variable in a mask forever (3 hero buttons). It is small, and it is part of the look.
- The Experience ribbon SVG redraws its `pathLength` on scroll. It is a single path and fine once the blur behind it was removed.
- `public/fonts` ships about 26 MB of unused desktop/OTF/static trial fonts. They aren't downloaded by visitors, but they bloat the repo and deploys.
- Unused components (`Skills*` variants other than `SkillsRibbon`, `apple-tahoe-liquid-glass-button`, `auth-modal`, `resume-preview`), unused deps (`three`, `@react-three/*`, `tesseract.js`, `pdfjs-dist`, `@vercel/speed-insights`) and unused images (`hero-bg.png`, `tech-icons/*`). They are not in the bundle and are safe to delete later.
- The noise texture loads from `framerusercontent.com`. It would be better self-hosted.
- `.gitignore` lists `package.json` (it is still tracked, so it is harmless but confusing).
