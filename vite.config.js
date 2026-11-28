import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      // Cloudflare Pages uses a top-level 404 page for missing paths.
      input: [
        fileURLToPath(new URL('./index.html', import.meta.url)),
        fileURLToPath(new URL('./impressum/index.html', import.meta.url)),
        fileURLToPath(new URL('./datenschutz/index.html', import.meta.url)),
        fileURLToPath(new URL('./404.html', import.meta.url)),
      ],
    },
  },
});
