import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
      '@assets': path.resolve(import.meta.dirname, './src/assets'),
      '@components': path.resolve(import.meta.dirname, './src/components'),
      '@data': path.resolve(import.meta.dirname, './src/data'),
      '@styles': path.resolve(import.meta.dirname, './src/styles'),
      '@context': path.resolve(import.meta.dirname, './src/context'),
      '@store': path.resolve(import.meta.dirname, './src/store'),
      '@api': path.resolve(import.meta.dirname, './src/api'),
      '@utils': path.resolve(import.meta.dirname, './src/utils'),
      '@pages': path.resolve(import.meta.dirname, './src/pages'),
      '@server': path.resolve(import.meta.dirname, './server'),
    },
  },

  server: { 
    proxy: { 
      '/api': 'http://localhost:3000' 
    },
  },

  css: {
    preprocessorOptions: {
      scss: {
        silenceDeprecations: ['legacy-js-api', 'global-builtin', 'import'],
      },
    },
  },

});
