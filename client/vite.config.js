// client/vite.config.js

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Cổng Server của bạn: process.env.PORT || 5000
const SERVER_PORT = 5000; 

export default defineConfig({
  plugins: [react()],
  server: {
    // ⚠️ Thiết lập Proxy ở đây
    proxy: {
     
      '/api/v1': { 
        target: `http://localhost:${SERVER_PORT}`, 
       
        changeOrigin: true,
        secure: false, 
      }
    }
  }
})