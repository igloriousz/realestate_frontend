// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  // Görseller public/images altında hazır optimize; Cloudflare Images binding'i gerekmesin.
  adapter: cloudflare({ imageService: 'passthrough' }),
  // Linkin üzerine gelince sayfayı önceden çeker: tıklama anında açılır.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },

  vite: {
    plugins: [tailwindcss()]
  }
});
