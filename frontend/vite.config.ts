import { defineConfig } from 'vite';
import type { Plugin } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';
import checker from 'vite-plugin-checker';
import wasm from 'vite-plugin-wasm';
import tailwindcss from '@tailwindcss/vite';

/**
 * Keeps the module of `@biscuit-auth/biscuit-wasm` that loads its WebAssembly. The package declares
 * itself free of side effects, so a build that only imports names this module re-exports drops it,
 * and every call to the library then throws. This has to be a hook: the `treeshake.moduleSideEffects`
 * option does not override what the package declares.
 */
const keepBiscuitWasmInit: Plugin = {
  name: 'keep-biscuit-wasm-init',
  transform: {
    filter: { id: /@biscuit-auth\/biscuit-wasm\/module\/biscuit\.js$/ },
    handler: () => ({ moduleSideEffects: true }),
  },
};

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    port: 3000,
    strictPort: true,
  },
  build: {
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: (id: string) => {
          if (id.includes('@biscuit-auth/biscuit-wasm')) return 'vendor-biscuit';
          if (id.includes('codemirror') || id.includes('@codemirror')) return 'vendor-codemirror';
          if (id.includes('echarts') || id.includes('vue-echarts')) return 'vendor-charts';
          if (id.includes('node_modules')) {
            if (
              id.includes('vue') ||
              id.includes('vue-router') ||
              id.includes('pinia') ||
              id.includes('@tanstack/vue-query') ||
              id.includes('axios')
            ) {
              return 'vendor-core';
            }
          }
        },
      },
    },
  },
  plugins: [
    vue(),
    tailwindcss(),
    checker({
      overlay: false,
      eslint: {
        lintCommand: 'eslint --ext .js,.ts,.vue --ignore-path .gitignore ./src',
      },
      typescript: true,
      vueTsc: true,
    }),
    wasm(),
    keepBiscuitWasmInit,
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  define: {
    global: 'window',
  },
});
