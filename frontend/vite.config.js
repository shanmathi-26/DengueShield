import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      devOptions: {
        enabled: true
      },
      manifest: {
        name: 'DengueShield',
        short_name: 'DengueShield',
        description: 'AI-Powered Dengue Management Platform',
        theme_color: '#0e7c66',
        icons: [
          {
            src: 'https://cdn-icons-png.flaticon.com/512/8212/8212629.png', // Temporary placeholder icon
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:8080',
      '/uploads': 'http://localhost:8080'
    }
  }
});
