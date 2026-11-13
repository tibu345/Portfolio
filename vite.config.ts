import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';
import { imagetools } from 'vite-imagetools';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** `import img from './x.png?cover'` → responsive AVIF/WebP sources (see src/vite-env.d.ts). */
const IMAGE_PRESETS: Record<string, string> = {
  cover: '640;1280',
  portrait: '480;825',
};

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    imagetools({
      defaultDirectives: (url) => {
        const preset = Object.keys(IMAGE_PRESETS).find((key) => url.searchParams.has(key));
        if (!preset) return new URLSearchParams();
        return new URLSearchParams({ w: IMAGE_PRESETS[preset], format: 'avif;webp', withoutEnlargement: '', as: 'picture' });
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
