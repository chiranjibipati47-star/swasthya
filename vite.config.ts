import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is served from https://<user>.github.io/swasthya/
export default defineConfig({
  base: '/swasthya/',
  plugins: [react()],
});
