import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  // Used by the build-time render: gsap ships ESM that Node cannot import directly.
  ssr: { noExternal: ['gsap', '@gsap/react'] },
})

