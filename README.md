# Portfolio (2025)

Personal portfolio site: project case studies, lightweight 3D and shader demos, bilingual copy (Persian and English).

Built with **Vue 3**, **TypeScript**, and **Vite**. Motion via **GSAP** and **Lenis**, 3D via **three.js**. GLSL is compiled through **vite-plugin-glsl**.

## Scripts

| Command        | Description                          |
| -------------- | ------------------------------------ |
| `npm run dev`   | Dev server on port **3000** (`strictPort`) |
| `npm run build` | `vue-tsc` then production bundle to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | Typecheck only (`vue-tsc -b`) |
| `npm run test:lite` | Build and test both rendering paths and hosting adapters on Node 22.18+ |

## Lightweight HTML

The build produces Persian and English HTML at `/lite/` and `/lite/en/`, with one detail page per project.
The pages share the portfolio catalog, translations, skills, contacts and SEO metadata with Vue.
Only non-executable JSON-LD, inline CSS and local images are needed. Thumbnails are converted to 640×360 WebP at build time.

Deploy this project directory with Node 22.18+ and the normal Vite build on Vercel or Netlify.
Vercel uses static routes in `vercel.json` with no request-time function. After changing project slugs or the crawler pattern, run `npm run routes:vercel` and commit the updated JSON before deploying.
Netlify uses `netlify/edge-functions/portfolio.ts` and `netlify.toml`.
Uploading only `dist` serves the static pages but omits automatic routing.
Both hosts and Vite use `routing.ts` to select the lightweight response for known crawler user agents on existing page URLs.
The browser version remains the default. Keep any additional CDN cache aware of `Vary: User-Agent`.
Both variants keep the existing canonical URLs and project-level robots directives.

## Content

- **Projects**: `src/content/projects/{fa,en}/<slug>.ts` — copy, tags, media, links. Slugs must align with `projectIds` in `src/content/projects/index.ts`.
- **Previews / listing**: `src/content/projects/previews/`.
- **Tags**: variants and labels live in `src/components/tagVariants.ts` (used by `Tag.vue` and content types).

## Stack (high level)

- Vue 3 (`<script setup>`), SCSS with shared mixins (`src/assets/styles/`)
- i18n helpers under `src/i18n/`
- WebGL / GLSL under `src/three/` where applicable

## Credits & Attribution

This project was created and designed by David Heckhoff.

If you use this project or substantial parts of its source code as a base for your own portfolio or work, attribution must be preserved.

Please keep:

- existing credit comments in the source code
- this attribution section in the README
- a visible reference to the original project/repository in derivative works

Original portfolio:
-> https://david-hckh.com

Commercial reuse or redistribution of substantial portions of this project without permission is prohibited.
