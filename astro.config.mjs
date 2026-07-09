import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://bswxyz.github.io/bramble-home/
// Built output goes to ./docs so Pages can serve straight from main + /docs.
export default defineConfig({
  site: 'https://bswxyz.github.io',
  base: '/bramble-home',
  outDir: './docs',
});
