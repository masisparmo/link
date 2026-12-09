import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          const vcfSrc = path.resolve(__dirname, 'isparmo.vcf');
          if (fs.existsSync(distDir) && fs.existsSync(vcfSrc)) {
            fs.copyFileSync(vcfSrc, path.resolve(distDir, 'isparmo.vcf'));
          }
          const dataSrc = path.resolve(__dirname, 'data');
          if (fs.existsSync(distDir) && fs.existsSync(dataSrc)) {
            fs.cpSync(dataSrc, path.resolve(distDir, 'data'), {recursive: true, force: true});
          }
          for (const rootFile of [
            'apple-touch-icon.png',
            'favicon-32x32.png',
            'favicon-16x16.png',
            'favicon.ico',
            'llms.txt',
            'robots.txt',
            'sitemap.xml',
          ]) {
            const fileSrc = path.resolve(__dirname, rootFile);
            if (fs.existsSync(distDir) && fs.existsSync(fileSrc)) {
              fs.copyFileSync(fileSrc, path.resolve(distDir, rootFile));
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
