import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      '42a3-2803-9800-a507-801f-6da9-f9c6-98aa-77c7.ngrok-free.app'
    ]
  }
})
