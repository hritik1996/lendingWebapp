import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        // Suppress Bootstrap deprecation warnings
        silenceDeprecations: ['import', 'global-builtin', 'color-functions']
      }
    }
  },
  optimizeDeps: {
    include: ['react-tooltip']
  }
})
