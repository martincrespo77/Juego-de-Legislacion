/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

const THEME_COLOR = '#1e3a5f';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      // El registro se hace a mano en src/main.tsx (sólo en producción y si hay soporte).
      injectRegister: false,
      filename: 'sw.js',
      manifestFilename: 'manifest.webmanifest',
      // Los íconos ya entran por `globPatterns`; así el precache no repite entradas.
      includeManifestIcons: false,
      manifest: {
        id: './',
        name: 'Ingeniero Legal · Legislación FIE',
        short_name: 'Ingeniero Legal',
        description:
          'Juego de estudio de Legislación (FIE, 5.º año): campaña por unidades, simulacros, mazo de errores y guía oral. Funciona sin conexión.',
        lang: 'es-AR',
        dir: 'ltr',
        theme_color: THEME_COLOR,
        background_color: '#f3f5f8',
        display: 'standalone',
        orientation: 'any',
        start_url: './',
        scope: './',
        categories: ['education'],
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          { src: 'icons/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
        // Tipografías de Google: se cachean en el primer uso; sin red, la app cae a las fuentes del sistema.
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.origin === 'https://fonts.googleapis.com',
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'google-fonts-css', expiration: { maxEntries: 8, maxAgeSeconds: 60 * 60 * 24 * 365 } },
          },
          {
            urlPattern: ({ url }) => url.origin === 'https://fonts.gstatic.com',
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-files',
              cacheableResponse: { statuses: [0, 200] },
              expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 },
            },
          },
        ],
      },
    }),
  ],
  build: {
    // Red de seguridad: el banco de contenido crece por etapas; los chunks actuales quedan muy por debajo.
    chunkSizeWarningLimit: 700,
    rolldownOptions: {
      output: {
        // Vite 8 / Rolldown: separa dependencias estables y el banco de contenido en chunks dedicados,
        // para que un cambio en las preguntas no invalide el caché de React ni de los íconos.
        // El precache de vite-plugin-pwa (globPatterns **/*.js) incluye todos los chunks generados.
        codeSplitting: {
          groups: [
            { name: 'vendor-react', test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/, priority: 30 },
            { name: 'vendor-icons', test: /[\\/]node_modules[\\/]lucide-react[\\/]/, priority: 20 },
            { name: 'content-bank', test: /[\\/]src[\\/]data[\\/]/, priority: 10 },
          ],
        },
      },
    },
  },
  preview: {
    // `tailscale serve` reenvía con Host <equipo>.<tailnet>.ts.net; Vite bloquea hosts desconocidos por defecto.
    allowedHosts: ['.ts.net'],
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
