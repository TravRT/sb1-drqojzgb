import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

function copyPublicSafe(): import('vite').Plugin {
  return {
    name: 'copy-public-safe',
    apply: 'build',
    closeBundle() {
      const publicDir = path.resolve(__dirname, 'public');
      const distDir = path.resolve(__dirname, 'dist');
      const entries = fs.readdirSync(publicDir);
      for (const entry of entries) {
        if (entry.includes(' ')) continue; // skip files with spaces (broken inodes)
        const src = path.join(publicDir, entry);
        const dest = path.join(distDir, entry);
        try {
          fs.copyFileSync(src, dest);
        } catch {}
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), copyPublicSafe()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    copyPublicDir: false,
  },
});
