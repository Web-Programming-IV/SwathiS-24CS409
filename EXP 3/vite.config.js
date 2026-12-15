import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration for BookNest Experiment 3 (Main Storefront on port 5173)
// Proxies /api/auth to EXP 4 (5000) and /api/books to EXP 2 (5001)
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api/auth': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/api/books': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      },
    },
  },
});
