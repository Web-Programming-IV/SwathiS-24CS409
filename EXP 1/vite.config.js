import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration for BookNest Experiment 1 (port 5171)
// Proxies /api/status to EXP 1 (5002) and /api/auth to EXP 4 (5000)
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5171,
    proxy: {
      '/api/status': {
        target: 'http://localhost:5002',
        changeOrigin: true,
      },
      '/api/auth': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
