import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // 👇 esto asegura que los assets se sirvan con rutas relativas en producción (Vercel, GitHub Pages, etc.)
  base: './',
})
