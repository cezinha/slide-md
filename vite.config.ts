import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Defaults to root (Vercel/Netlify/local dev). The GitHub Pages workflow
  // overrides this via `vite build --base=/slide-md/`, since this project
  // is served from a subpath there.
  plugins: [react()],
});
