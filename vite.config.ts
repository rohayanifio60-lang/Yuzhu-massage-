import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // Salin aset gambar src/assets dan file CNAME ke dist/, serta hindari menyalin lampiran chat internal.
      {
        name: 'copy-static-assets-and-cname',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
          const cnameSource = path.resolve(__dirname, 'public/CNAME');
          const cnameDest = path.resolve(distDir, 'CNAME');
          if (fs.existsSync(distDir) && fs.existsSync(cnameSource)) {
            fs.copyFileSync(cnameSource, cnameDest);
          }
          const internalAttachments = path.resolve(distDir, 'assets/aistudio');
          if (fs.existsSync(internalAttachments)) {
            fs.rmSync(internalAttachments, { recursive: true, force: true });
          }
        },
      },
    ],
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
