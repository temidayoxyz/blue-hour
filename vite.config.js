import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/blue-hour/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        releases: resolve(__dirname, 'releases.html'),
        about: resolve(__dirname, 'about.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
