// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  // Served under /lotus-bf/ on the course server; build with VITE_BASE=/ for a root-hosted site (e.g. Render).
  base: process.env.VITE_BASE || '/lotus-bf/',

  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    allowedHosts: ['hpc.psy.ntu.edu.tw'],
    host: "0.0.0.0",
    port: 3000,
    // The course API only accepts https.
    proxy: {
      '/terms': { target: 'https://hpc.psy.ntu.edu.tw:5000', changeOrigin: true },
      '/query': { target: 'https://hpc.psy.ntu.edu.tw:5000', changeOrigin: true },
      '/help': { target: 'https://hpc.psy.ntu.edu.tw:5000', changeOrigin: true },
    }
  }
})

