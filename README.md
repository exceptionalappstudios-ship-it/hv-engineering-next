# HV Engineering — React redesign (Vite)

Dark, animated redesign of hvengineering.in as a single-page React app. The production build is a plain static folder with relative paths, so it runs from any folder, sub-path or static host with no server and no configuration.

## Stack
- **Vite 8 + React 19 + TypeScript**
- **GSAP + ScrollTrigger** (`@gsap/react`) for the preloader, hero reveal, counters, pinned horizontal gallery, process line and parallax.
- **Lenis** smooth scrolling, synced to GSAP's ticker in `src/components/SmoothScroll.tsx`.
- **Three.js + React Three Fiber + drei** for the 3D roller conveyor in the hero (`src/components/Conveyor3D.tsx`, lazy-loaded).
- **Framer Motion** for the product filter layout animation and the spec modal.
- Google Fonts (Sora, DM Sans, JetBrains Mono) linked from `index.html`.

## Routing
Hash-based, in `src/App.tsx`: `#belt-conveyors` (any product slug) shows that product's page; any other hash (`#products`, `#contact`) scrolls to that section of the home page.

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/
npm run preview
```
Upload the contents of `dist/` to any static host (Hostinger, Netlify, Cloudflare Pages, an S3 bucket) and it works as is.

## Where things are
- `src/data/products.ts` — the 18 products, families, specs, contact details.
- `src/components/*` — one component per section.
- `src/index.css` — all styling, tokens in `:root`.

## Not done yet
- The enquiry form prepares a WhatsApp link and a mailto link; it does not post to a server.
