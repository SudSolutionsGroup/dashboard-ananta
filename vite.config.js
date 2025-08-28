import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        chunkFileNames: 'assets/js/[name]-[hash].js',     // ← Así tal cual
        entryFileNames: 'assets/js/[name]-[hash].js',    // ← Así tal cual  
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]' // ← Así tal cual
      }
    }
  },
  base: '/',
  server: {
    port: 3000
  }
})