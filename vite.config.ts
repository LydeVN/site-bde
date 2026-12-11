import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// En développement, /api et /uploads sont relayés vers l'API Symfony (même origine : cookies simples, pas de CORS).
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const target = env.API_PROXY_TARGET || 'http://127.0.0.1:8000'
  return {
    // Sous-dossier de publication (GitHub Pages : /nom-du-depot/). Par défaut, la racine.
    base: env.VITE_BASE || '/',
    plugins: [react()],
    server: { port: 5172, proxy: { '/api': target, '/uploads': target } },
  }
})
