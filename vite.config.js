import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';
export default defineConfig(({ mode, command }) => ({
  base:
    process.env.VITE_BASE_PATH ||
    loadEnv(mode, process.cwd(), 'VITE_').VITE_BASE_PATH ||
    (command === 'build' ? './' : '/'),
  plugins: [
    react({
      babel:
        mode === 'e2e'
          ? { plugins: [['istanbul', { include: ['src/**/*'], exclude: [] }]] }
          : undefined,
    }),
    tailwind(),
  ],
}));
