import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base: './'` makes the built site work from any folder or sub-path
// (GitHub Pages, Netlify, Vercel, a plain static host, etc.).
export default defineConfig({
  base: './',
  plugins: [react()],
});
