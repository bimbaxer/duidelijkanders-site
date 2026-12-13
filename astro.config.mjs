import { defineConfig } from 'astro/config';

// Testversie op GitHub Pages. Bij de overstap naar duidelijkanders.nl:
// site wordt 'https://duidelijkanders.nl' en base wordt '/'.
export default defineConfig({
  site: 'https://bimbaxer.github.io',
  base: '/duidelijkanders-site',
  trailingSlash: 'always',
});
