export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',  
        assetFileNames: 'assets/[ext]/[name]-[hash][extname]'
      }
    }
  },
  base: '/',
  server: {
    port: 3000
  }
})