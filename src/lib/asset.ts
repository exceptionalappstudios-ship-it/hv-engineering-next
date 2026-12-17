/** Resolves a public/ path against Vite's base URL ('./' in production, so the build works from any folder or sub-path). */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
