import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    port: 3000,
    strictPort: true,
    proxy: { '^/api/v1/': process.env.CERTISCHOLAR_CORE_DEV_ORIGIN || 'http://127.0.0.1:8000' },
  },
})

