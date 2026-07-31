import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));

function copyRuntimeAssets() {
  return {
    name: 'quiet-ledger-runtime-assets',
    closeBundle() {
      const source = path.join(root, 'assets');
      const target = path.join(root, 'dist/web/assets');
      fs.rmSync(target, { recursive: true, force: true });
      fs.cpSync(source, target, { recursive: true });
    }
  };
}

export default defineConfig({
  root,
  base: './',
  publicDir: false,
  plugins: [copyRuntimeAssets()],
  server: {
    host: '127.0.0.1',
    port: 8000,
    strictPort: true,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8787',
        changeOrigin: false
      }
    }
  },
  build: {
    outDir: 'dist/web',
    emptyOutDir: true,
    sourcemap: true,
    target: 'es2022',
    assetsDir: '_app',
    rollupOptions: {
      input: path.join(root, 'index.html')
    }
  }
});
