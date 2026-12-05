import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
    host: true,
    // Allow Cloudflare Tunnel domains (*.trycloudflare.com) to access the Vite dev server
    allowedHosts: true
  }
});

