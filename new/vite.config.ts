import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export default defineConfig({
  base: './',
  experimental: {
    renderBuiltUrl(filename, { hostType }) {
      // These SVG URLs are used only by Home. Keep the same document-relative
      // href in the prerendered SVG and the client render.
      if (
        hostType === 'js' &&
        /\/(?:bosroute|kookaburra_animatie)-[^/]+\.svg$/.test(filename)
      )
        return `./${filename}`;
    },
  },
  ssr: { noExternal: ['gsap'] },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'inline-theme-init',
      transformIndexHtml: {
        order: 'pre',
        handler(html: string): string {
          const themeInit: string = readFileSync(
            new URL('./src/theme-init.js', import.meta.url),
            'utf8',
          );
          return html.replace(
            '<!-- theme-init -->',
            (): string => `<script>\n${themeInit}</script>`,
          );
        },
      },
    },
  ],
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        over: resolve(import.meta.dirname, 'over/index.html'),
        projecten: resolve(import.meta.dirname, 'projecten/index.html'),
        contact: resolve(import.meta.dirname, 'contact/index.html'),
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    restoreMocks: true,
  },
});
