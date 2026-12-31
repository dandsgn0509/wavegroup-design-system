import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const src = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  plugins: [react()],
  base: './',
  define: { __BUILD_DATE__: JSON.stringify(new Date().toLocaleDateString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit', year: 'numeric' })) },
  // Ví dụ trong preview/examples viết import y như ứng dụng thật
  resolve: {
    alias: {
      '@wavegroup/design-system/styles.css': src('./src/styles.css'),
      '@wavegroup/design-system': src('./src/index.ts'),
    },
  },
  build: { chunkSizeWarningLimit: 2000 },
});
