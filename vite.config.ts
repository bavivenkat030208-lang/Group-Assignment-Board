import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base works on Vercel (served from /) and GitHub Pages (served from /<repo>/) because routing uses HashRouter.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? './' : '/',
  // The Supabase integration injects NEXT_PUBLIC_* names; only these public values reach the browser.
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
}));
