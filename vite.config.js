import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // GitHub Pages serves this repo from /Personal_portfolio_website/, not the
  // domain root, so every asset URL needs that prefix.
  base: '/Personal_portfolio_website/',
})
