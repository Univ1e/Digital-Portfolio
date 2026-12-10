import { defineConfig } from 'vite'

export default defineConfig({
  // Relative base keeps the build portable: GitHub Pages project sites,
  // a custom domain, or opening dist/index.html from disk all work.
  base: './',
  build: {
    target: 'es2020',
    cssCodeSplit: false,
  },
})
