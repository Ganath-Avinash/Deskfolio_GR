import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// On Vercel, api/contact.js runs by itself. This makes it answer during npm run dev too.
const contactForm = (mode) => ({
  name: 'contact-form',
  configureServer(server) {
    const env = loadEnv(mode, process.cwd(), ['RESEND_', 'CONTACT_'])
    server.middlewares.use('/api/contact', async (req, res) => {
      Object.assign(process.env, env)
      let body = ''
      for await (const part of req) if (body.length <= 20000) body += part
      const { POST } = await server.ssrLoadModule('/api/contact.js')
      const answer = req.method === 'POST'
        ? await POST(new Request('http://localhost/api/contact', {
          method: 'POST', body, headers: { 'content-type': req.headers['content-type'] || '', 'sec-fetch-site': req.headers['sec-fetch-site'] || '', 'x-real-ip': req.socket.remoteAddress },
        }))
        : new Response(null, { status: 405 })
      res.statusCode = answer.status
      res.setHeader('Content-Type', 'application/json')
      res.end(await answer.text())
    })
  },
})

export default defineConfig(({ mode }) => ({
  plugins: [react(), contactForm(mode)],
  // keep the many small stickers out of the script, so the page starts sooner
  build: { assetsInlineLimit: 0 },
}))
