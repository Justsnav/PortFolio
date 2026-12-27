import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vite uses this file, not vite.config.ts, when both exist.
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // Lets "@/data/portfolio" point to "src/data/portfolio"
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
