import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [tailwindcss(), react()],
  resolve: {
    alias: [
      {
        find: '@grok-bot/design-system/styles',
        replacement: path.resolve(__dirname, 'src/design-system/styles'),
      },
      {
        find: '@grok-bot/design-system',
        replacement: path.resolve(__dirname, 'src/design-system/index.ts'),
      },
      {
        find: '@grok-bot/core',
        replacement: path.resolve(__dirname, 'src/core/index.ts'),
      },
      {
        find: '@grok-bot/desktop/App',
        replacement: path.resolve(__dirname, 'src/desktop/DesktopApp.tsx'),
      },
      {
        find: '@grok-bot/mobile/App',
        replacement: path.resolve(__dirname, 'src/mobile/MobileApp.tsx'),
      },
      {
        find: '@muse/design-system/styles',
        replacement: path.resolve(__dirname, 'src/muse-design-system/styles'),
      },
      {
        find: '@muse/design-system',
        replacement: path.resolve(__dirname, 'src/muse-design-system/index.ts'),
      },
      {
        find: '@muse/core',
        replacement: path.resolve(__dirname, 'src/muse-core/index.ts'),
      },
      {
        find: '@muse/desktop/App',
        replacement: path.resolve(__dirname, 'src/muse-desktop/MuseDesktopApp.tsx'),
      },
      {
        find: '@muse/mobile/App',
        replacement: path.resolve(__dirname, 'src/muse-mobile/MuseMobileApp.tsx'),
      },
    ],
    dedupe: ['react', 'react-dom', 'zustand', 'framer-motion'],
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
});
