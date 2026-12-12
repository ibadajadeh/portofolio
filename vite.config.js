import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = ''
    req.on('data', (chunk) => {
      raw += chunk
      if (raw.length > 15 * 1024 * 1024) {
        reject(new Error('Payload too large'))
        req.destroy()
      }
    })
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {})
      } catch (err) {
        reject(err)
      }
    })
    req.on('error', reject)
  })
}

function serializeProjectsModule(projects) {
  const entries = projects.map((p) => {
    const obj = {
      id: String(p.id ?? ''),
      title: String(p.title ?? ''),
      description: String(p.description ?? ''),
      image: String(p.image ?? ''),
      tech: Array.isArray(p.tech) ? p.tech.map(String) : [],
      github: String(p.github ?? ''),
      ...(p.live ? { live: String(p.live) } : {}),
      ...(p.accent ? { accent: String(p.accent) } : {}),
    }
    return `  ${JSON.stringify(obj, null, 2).replace(/\n/g, '\n  ')},`
  })
  return `export const projects = [\n${entries.join('\n')}\n]\n`
}

function projectsFileSyncPlugin() {
  return {
    name: 'projects-file-sync',
    configureServer(server) {
      server.middlewares.use('/__api/projects', async (req, res, next) => {
        if (req.method === 'GET') {
          res.statusCode = 200
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: true, devSync: true }))
          return
        }

        if (req.method !== 'POST') {
          next()
          return
        }

        try {
          const body = await readJsonBody(req)
          if (!Array.isArray(body.projects)) {
            res.statusCode = 400
            res.end(JSON.stringify({ ok: false, error: 'Invalid projects array' }))
            return
          }

          const targetPath = path.resolve(process.cwd(), 'src/data/projects.js')
          const content = serializeProjectsModule(body.projects)
          fs.writeFileSync(targetPath, content, 'utf-8')

          res.statusCode = 200
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: true, count: body.projects.length }))
        } catch (err) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: false, error: err.message }))
        }
      })

      server.middlewares.use('/__api/upload-project-image', async (req, res, next) => {
        if (req.method !== 'POST') {
          next()
          return
        }

        try {
          const body = await readJsonBody(req)
          const { filename, dataUrl } = body
          if (!filename || !dataUrl) {
            res.statusCode = 400
            res.end(JSON.stringify({ ok: false, error: 'Missing file payload' }))
            return
          }

          const match = /^data:image\/(png|jpeg|jpg|webp|svg\+xml);base64,(.+)$/i.exec(dataUrl)
          if (!match) {
            res.statusCode = 400
            res.end(JSON.stringify({ ok: false, error: 'Unsupported image format' }))
            return
          }

          const extMap = {
            png: '.png',
            jpeg: '.jpg',
            jpg: '.jpg',
            webp: '.webp',
            'svg+xml': '.svg',
          }
          const ext = extMap[match[1].toLowerCase()] || '.png'
          const baseName = path
            .basename(filename, path.extname(filename))
            .toLowerCase()
            .replace(/[^a-z0-9-_]+/g, '-')
            .replace(/(^-|-$)/g, '')
          const safeName = `${baseName || 'project'}-${Date.now()}${ext}`

          const dir = path.resolve(process.cwd(), 'public/projects')
          fs.mkdirSync(dir, { recursive: true })
          fs.writeFileSync(path.join(dir, safeName), Buffer.from(match[2], 'base64'))

          res.statusCode = 200
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: true, path: `/projects/${safeName}` }))
        } catch (err) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: false, error: err.message }))
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] }),
    projectsFileSyncPlugin(),
  ],
})
