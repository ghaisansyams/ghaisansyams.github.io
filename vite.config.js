import { resolve } from 'node:path'
import { defineConfig, loadEnv } from 'vite'

// Serves /api/chat during `npm run dev` and `npm run preview`, using the same handler Vercel runs.
// The empty prefix loads every variable from .env, but only on the server: none of it reaches the browser.
function chatApi(mode) {
  const attach = server => {
    Object.assign(process.env, loadEnv(mode, process.cwd(), ''))
    server.middlewares.use('/api/chat', async (req, res) => {
      const { default: handler } = await server.ssrLoadModule?.('/server/chat.js') ?? await import('./server/chat.js')
      handler(req, res)
    })
  }
  return { name: 'chat-api', configureServer: attach, configurePreviewServer: s => {
    Object.assign(process.env, loadEnv(mode, process.cwd(), ''))
    s.middlewares.use('/api/chat', async (req, res) => (await import('./server/chat.js')).default(req, res))
  } }
}

export default defineConfig(({ mode }) => ({
  plugins: [chatApi(mode)],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        work: resolve(import.meta.dirname, 'work.html'),
        mita: resolve(import.meta.dirname, 'mita.html'),
        games: resolve(import.meta.dirname, 'games.html'),
      },
    },
  },
}))
