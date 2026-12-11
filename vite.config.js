import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative asset URLs support future static hosting under a subdirectory.
  base: './',
  server: {
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/work/**',
        '**/伦艺交流作品集.pdf', '**/宋雨曈+产品项目作品集.pdf'],
    },
  },
});
