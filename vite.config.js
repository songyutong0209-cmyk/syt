import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // GitHub Pages project site: https://songyutong0209-cmyk.github.io/syt/
  base: '/syt/',
  server: {
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/work/**',
        '**/伦艺交流作品集.pdf', '**/宋雨曈+产品项目作品集.pdf'],
    },
  },
});
