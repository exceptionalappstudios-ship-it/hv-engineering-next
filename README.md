# HV Engineering — Next.js redesign

Dark, animated redesign of hvengineering.in built with Next.js 16 (App Router, TypeScript).

## Stack
- **Next.js 16** with Cache Components; every route is prerendered as static HTML.
- **GSAP + ScrollTrigger** (`@gsap/react` `useGSAP` hook) for the preloader, hero reveal, counters, pinned horizontal gallery, process line and parallax.
- **Lenis** (`lenis/react`) for smooth scrolling, synced to GSAP's ticker in `src/components/SmoothScroll.tsx`.
- **Three.js + React Three Fiber + drei** for the 3D roller conveyor in the hero (`src/components/Conveyor3D.tsx`).
- **Framer Motion** for the product filter layout animation and the spec modal.
- `next/font` self-hosts Sora, DM Sans and JetBrains Mono. `next/image` serves the client's photos from `public/img`.

## Deploy
Every push to `main` runs `.github/workflows/pages.yml`, which builds a static export with `BASE_PATH=/hv-engineering-next` and deploys it to GitHub Pages. The config is in `next.config.ts`; `src/lib/asset.ts` prefixes image paths with the base path.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things are
- `src/data/products.ts` — the 18 products, families, specs, contact details. Edit here; the grid, modal, select and detail pages all read from it.
- `src/app/page.tsx` — home page, composed from `src/components/*`.
- `src/app/products/[slug]/page.tsx` — one static page per product with metadata and related products.
- `src/app/globals.css` — all styling, tokens in `:root`.

## Not done yet
- The enquiry form prepares a WhatsApp link and a mailto link; it does not post to a server. Add a Route Handler (`src/app/api/enquiry/route.ts`) with an email provider when deploying.
- No analytics, no sitemap, no CMS. Products live in a TypeScript file by design for this demo.
