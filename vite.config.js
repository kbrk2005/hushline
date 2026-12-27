import { defineConfig } from 'vite';

// GitHub Pages serves this app from /hushline/, not from the domain root.
export default defineConfig({
  base: './',
});
