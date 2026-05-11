import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: './', // Add this line to make paths relative
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})

