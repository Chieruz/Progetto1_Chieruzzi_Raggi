import tailwindcss from "@tailwindcss/vite";
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'


export default defineConfig({
  devtools: {

    apply: 'serve',
  },
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/iiif': {
        target: 'https://openaccess-api.clevelandart.org',
        changeOrigin: true,
        headers: {
          Referer: 'https://openaccess-api.clevelandart.org',
        },
      },
    },
  },
})

// https://openaccess-api.clevelandart.org