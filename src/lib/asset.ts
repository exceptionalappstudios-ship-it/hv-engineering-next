/** Prefixes a public/ path with the site's base path (set for GitHub Pages). next/image does not add it for unoptimized images. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;
