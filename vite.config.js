// vite.config.js - Configuration for Vite bundler with React plugin
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
