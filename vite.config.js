import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: '/fp-ssry/',
  build: {
    outDir: 'docs'
  }
})
