import { defineConfig } from 'astro/config';

// https://astro.build/config
// NOTE: If you rename the GitHub repo, update `site` and `base` to match.
// `site` = https://<your-github-username>.github.io
// `base` = '/<your-repo-name>/'
export default defineConfig({
  site: 'https://YOUR-USERNAME.github.io',
  base: '/hypnotherapy-demo/',
  build: {
    inlineStylesheets: 'auto',
  },
});
