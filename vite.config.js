import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // essentiel pour GitLab Pages
  css: {
    postcss: './postcss.config.js', // assure l’intégration Tailwind
  },
});
