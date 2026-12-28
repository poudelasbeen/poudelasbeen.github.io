import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' makes the build work on any host or sub-folder
// (GitHub Pages project sites, Netlify, Vercel, nginx, ...).
export default defineConfig({
  plugins: [react()],
  base: './',
})
