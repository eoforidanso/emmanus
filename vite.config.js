import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    // scripts/postbuild.js reads dist/.vite/manifest.json to preload each
    // route's own code, then deletes it so it isn't published.
    manifest: true,
  },
  server: {
    port: 5174,
    strictPort: true,
  },
})
