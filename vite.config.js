import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// https://vitejs.dev/config/
// Output goes to dist/ — ngris auto-detects Vite and publishes it.
export default defineConfig({
  plugins: [svelte()],
  build: {
    outDir: 'dist',
  },
});
