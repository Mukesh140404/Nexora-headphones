import fs from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

function nexoraFramesPlugin(): Plugin {
  const virtualModuleId = 'virtual:nexora-frames'
  const resolvedVirtualModuleId = '\0' + virtualModuleId

  return {
    name: 'nexora-frames-manifest',
    resolveId(id) {
      if (id === virtualModuleId) {
        return resolvedVirtualModuleId
      }
    },
    load(id) {
      if (id === resolvedVirtualModuleId) {
        const framesDir = path.resolve(process.cwd(), 'public/nexora/frames')
        let frames: string[] = []
        if (fs.existsSync(framesDir)) {
          frames = fs
            .readdirSync(framesDir)
            .filter((file) => /\.(webp|png|jpe?g)$/i.test(file))
            .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
            .map((file) => `/nexora/frames/${file}`)
        }
        return `export const NEXORA_FRAMES = ${JSON.stringify(frames)};`
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), nexoraFramesPlugin()],
  base: '/Nexora-headphones/',
})
