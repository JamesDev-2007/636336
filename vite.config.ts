// vite.config.ts

import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');
    return {
      // THIS IS THE MAIN FIX. It tells Vite and Vercel that your
      // index.html file is located inside the 'src' folder.
      root: 'src',

      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          // This alias must also be updated to work with the new root.
          '@': path.resolve(__dirname, 'src'),
        }
      },
      // This tells Vite where to put the final build folder for deployment.
      build: {
        outDir: '../dist'
      }
    };
});