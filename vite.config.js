import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/renovys/',  // <-- IMPORTANT ! le nom de ton repo GitLab
  plugins: [react()],
});
