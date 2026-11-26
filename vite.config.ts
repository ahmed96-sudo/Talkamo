import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // PHP backend (run `php -S localhost:8000` in the project root)
  server: { proxy: { '/backend': 'http://localhost:8000' } },
})
