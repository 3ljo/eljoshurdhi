import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// On Vercel, the files in api/ run as functions. Locally this runs the same
// files, with the key from .env.local.
const localApi = env => ({
  name: 'local-api',
  configureServer(server) {
    for (const name of ['waiter', 'rates']) server.middlewares.use(`/api/${name}`, async (req, res) => {
      process.env.GEMINI_API_KEY ||= env.GEMINI_API_KEY
      const chunks = []
      for await (const c of req) chunks.push(c)
      try {
        const handle = (await server.ssrLoadModule(`/api/${name}.js`))[req.method]
        if (!handle) { res.statusCode = 405; res.end(); return }
        const r = await handle(new Request(`http://localhost/api/${name}`, {
          method: req.method, headers: req.headers, body: req.method === 'GET' ? undefined : Buffer.concat(chunks),
        }))
        res.statusCode = r.status
        res.setHeader('content-type', 'application/json')
        res.end(await r.text())
      } catch (e) {
        console.error(e)
        res.statusCode = 500
        res.end('{"error":"server"}')
      }
    })
  },
})

export default defineConfig(({ mode }) => ({
  plugins: [react(), localApi(loadEnv(mode, process.cwd(), ''))],
  server: { port: 5180, strictPort: true },
}))
