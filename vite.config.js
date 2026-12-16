import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  root: './nomeProgetto',
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'https://openaccess-api.clevelandart.org',
        changeOrigin: true,
        secure: true,
      },
    },
  },
})