/// <reference types="vitest" />
import { readdirSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import pkg from './package.json';

const BUILD_ID = (process.env.GITHUB_SHA ?? 'local').slice(0, 7);

/** version.json: which build is live. figures.json: every figure, saved for offline use after the app has opened. */
const offlineLists = (): Plugin => ({
  name: 'offline-lists',
  apply: 'build',
  generateBundle() {
    const figures = readdirSync('public/figures', { recursive: true, withFileTypes: true })
      .filter((f) => f.isFile() && /\.(webp|png|svg)$/.test(f.name))
      .map((f) => `${f.parentPath.replace(/\\/g, '/').replace(/^public\//, '')}/${f.name}`);
    this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ build: BUILD_ID }) });
    this.emitFile({ type: 'asset', fileName: 'figures.json', source: JSON.stringify(figures) });
  }
});

// Relative base + HashRouter: the build works from any sub-path (GitHub Pages,
// Netlify, Vercel) and a refresh never 404s.
export default defineConfig({
  base: './',
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)),
    __BUILD_ID__: JSON.stringify(BUILD_ID)
  },
  plugins: [
    react(),
    offlineLists(),
    VitePWA({
      registerType: 'prompt',
      injectRegister: false,
      includeAssets: ['favicon.png', 'apple-touch-icon.png', 'icons/*.png', 'brand/*.webp'],
      manifestFilename: 'manifest.webmanifest',
      manifest: {
        id: './',
        name: 'OrthoCore Vault',
        short_name: 'OrthoCore',
        description: 'Master the Fundamentals. Practice with Evidence.',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'any',
        background_color: '#F7F8FA',
        theme_color: '#102C43',
        lang: 'en',
        categories: ['medical', 'education', 'reference'],
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 9 * 1024 * 1024,
        // App code and all text is precached, so every topic works offline. Figures are NOT part of an
        // update: with hundreds of them, one failed download on a phone blocked the whole new version.
        // They are cached when seen, and lib/offline.ts saves the rest quietly in the background.
        globPatterns: ['**/*.{js,css,html,png,webp,svg,webmanifest}'],
        globIgnores: ['figures/**'],
        runtimeCaching: [{
          urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.includes('/figures/'),
          handler: 'StaleWhileRevalidate',
          options: { cacheName: 'figures', cacheableResponse: { statuses: [200] } }
        }],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true
      }
    })
  ],
  test: { environment: 'node', include: ['src/**/*.test.ts'] },
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        // Parallel downloads and better caching: the big topic text is separate from app code and libraries.
        manualChunks(id) {
          if (id.includes('node_modules')) return /react|scheduler|react-router/.test(id) ? 'vendor' : undefined;
          if (id.includes('/src/content/packs/') || id.includes('/src/content/topics/')) return 'topics';
          return undefined;
        }
      }
    }
  }
});
