import type { NextConfig } from 'next';

// Static export for GitHub Pages. BASE_PATH is set by the deploy workflow to
// "/<repo-name>" so the site works at https://<user>.github.io/<repo-name>/.
// Locally it is empty, so `npm run dev` serves from the root as usual.
const basePath = process.env.BASE_PATH ?? '';

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
