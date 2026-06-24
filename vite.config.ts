import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
// `base` is the repo name in production so assets resolve correctly when the
// app is served from a GitHub Pages project subpath. Dev stays at root.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/workforce-ops-dashboard/' : '/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        // Split heavy vendor code so the charting library doesn't bloat the
        // main entry chunk and is cached independently of app code.
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          charts: ['recharts'],
        },
      },
    },
  },
}))
