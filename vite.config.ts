import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig(({ isSsrBuild }) => {
  const rootDir = import.meta.dirname;
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const clientDistDir = path.resolve(rootDir, 'dist/client');
          const rootDistDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          if (fs.existsSync(srcAssets)) {
            if (fs.existsSync(clientDistDir)) {
              fs.cpSync(srcAssets, path.join(clientDistDir, 'src/assets'), {
                recursive: true,
                force: true,
              });
            }
            if (fs.existsSync(rootDistDir)) {
              fs.cpSync(srcAssets, path.join(rootDistDir, 'src/assets'), {
                recursive: true,
                force: true,
              });
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    build: isSsrBuild
      ? {}
      : {
          chunkSizeWarningLimit: 600,
          rolldownOptions: {
            output: {
              manualChunks(id) {
                if (id.includes('node_modules/firebase') || id.includes('node_modules/@firebase')) {
                  return 'firebase-vendor';
                }
                if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
                  return 'react-vendor';
                }
                if (id.includes('node_modules/lucide-react')) {
                  return 'icons-vendor';
                }
              },
            },
          },
        },
    ...(isSsrBuild ? { ssr: { noExternal: true } } : {}),
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
