import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  // Keep fonts out of the stylesheet, so a page only fetches the ones it uses.
  build: { assetsInlineLimit: (file) => (file.endsWith('.woff2') ? false : undefined) },
  // Used only by the build-time render in scripts/prerender.mjs.
  ssr: { noExternal: ['gsap', '@gsap/react', 'motion', 'lucide-react'] },
})

