import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves this repo under /abbys-signature/, so built assets
// must live under that path there. Vercel serves from the domain root,
// and sets VERCEL=1 during its builds, so use / there instead.
export default defineConfig({
  plugins: [react()],
  base: process.env.VERCEL ? '/' : '/abbys-signature/',
})
