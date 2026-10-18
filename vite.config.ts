import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitest/config';

// BASE_PATH is "/moodboard-lab/" on a GitHub Pages project site and "/" everywhere else.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), tailwindcss()],
  test: { environment: 'jsdom' },
});
