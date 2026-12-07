import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Project Pages URL is https://lildosnear.github.io/abbys-signature/
  // so built assets must live under /abbys-signature/, not site root.
  base: '/abbys-signature/',
})
