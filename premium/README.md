# HV Engineering premium concept

Plain HTML/CSS/JS page (GSAP ScrollTrigger + Lenis from CDN) with generated 3D renders and a pinned fly-through product sequence. Open index.html directly, or copy this folder to any static host. This is what the gh-pages branch serves.

## Product pages
`tools/products.json` holds the 18 products (specs, old-site descriptions, gallery captions). `python3 tools/build.py` regenerates `products/*.html`, `products.html` and the shared header with the mega menu, and patches the header, footer and quote panel of `index.html` and `career.html`.
