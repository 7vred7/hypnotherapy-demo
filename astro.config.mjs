import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://7vred7.github.io',
  base: '/hypnotherapy-demo/',
  build: {
    inlineStylesheets: 'auto',
  },
});
