import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' makes every asset path relative, so the dist folder works from any
// folder, sub-path or static host without configuration.
export default defineConfig({
  plugins: [react()],
  base: './',
});
