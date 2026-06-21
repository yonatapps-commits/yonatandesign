import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

// https://vite.dev/config/
// `base` is conditional: under `build` it points at the GitHub Pages sub-path
// (the site is served from https://<user>.github.io/yonatandesign/), while the
// local dev server keeps the root so HMR and asset URLs stay correct.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/yonatandesign/' : '/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
}))
