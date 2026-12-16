import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration for BookNest Experiment 5 (port 5175)
// Proxies /api/books to EXP 2 (5001) and /api/auth to EXP 4 (5000)
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5175,
    proxy: {
      '/api/books': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      },
      '/api/auth': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
