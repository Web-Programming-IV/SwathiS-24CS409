import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration for BookNest Experiment 4 (Auth + Dashboard on port 5174)
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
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
