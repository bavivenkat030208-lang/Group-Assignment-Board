import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base works on Vercel (served from /) and GitHub Pages (served from /<repo>/) because routing uses HashRouter.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? './' : '/',
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
}));
