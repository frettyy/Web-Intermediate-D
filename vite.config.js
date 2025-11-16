import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "favicon.png",
        "icons/*",
        "offline.html",
        "leaflet/leaflet.js",
        "leaflet/leaflet.css",
        "leaflet/images/*",
      ],
      workbox: {
        globPatterns: ["**/*.{js,css,html,png,svg,ico,json}"],

        navigateFallback: "/offline.html",

        runtimeCaching: [
          // Cache untuk API Dicoding Stories
          {
            urlPattern: /^https:\/\/story-api\.dicoding\.dev\/v1\/stories/,
            handler: "NetworkFirst",
            options: {
              cacheName: "stories-cache",
              networkTimeoutSeconds: 5,
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 24 * 60 * 60, // 1 hari
              },
            },
          },

          // Cache untuk tile map (jika pakai leaflet tile eksternal)
          {
            urlPattern: /^https:\/\/{s}\.tile\.openstreetmap\.org\/.*/,
            handler: "CacheFirst",
            options: {
              cacheName: "osm-tiles-cache",
              expiration: {
                maxEntries: 200,
                maxAgeSeconds: 7 * 24 * 60 * 60, // 7 hari
              },
            },
          },
        ],
      },

      manifest: {
        name: "Starter Project",
        short_name: "StarterApp",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#3b82f6",
        icons: [
          {
            src: "icons/icon-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "icons/icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],

  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
