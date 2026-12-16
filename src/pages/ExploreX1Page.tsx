import { Link } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Footer } from '../components/Footer'
import {
  getFrameUrls,
  preloadAllFrames,
  resolveDrawableFrame,
} from '../lib/frameLoader'

const INSPECTION_ANGLES = [
  { label: 'FRONT PROFILE', ratio: 0 },
  { label: 'EXPLODED CORE', ratio: 0.49 },
  { label: 'REAR PROFILE', ratio: 0.99 },
]

export function ExploreX1Page() {
  const frames = getFrameUrls()
  const totalFrames = frames.length
  const [frameIndex, setFrameIndex] = useState(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    preloadAllFrames()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || totalFrames === 0) return
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    const draw = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const cssW = rect.width
      const cssH = rect.height

      const targetW = Math.max(1, Math.round(cssW * dpr))
      const targetH = Math.max(1, Math.round(cssH * dpr))
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW
        canvas.height = targetH
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = '#040507'
      ctx.fillRect(0, 0, cssW, cssH)

      const img = resolveDrawableFrame(frameIndex)
      if (!img) return

      const imgRatio = img.naturalWidth / img.naturalHeight
      const canvasRatio = cssW / cssH
      const drawW = canvasRatio > imgRatio ? cssH * imgRatio : cssW
      const drawH = canvasRatio > imgRatio ? cssH : cssW / imgRatio
      const offsetX = (cssW - drawW) / 2
      const offsetY = (cssH - drawH) / 2

      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH)
    }

    const raf = window.requestAnimationFrame(draw)
    window.addEventListener('resize', draw, { passive: true })
    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('resize', draw)
    }
  }, [frameIndex, totalFrames])

  return (
    <main className="min-h-screen bg-[#040507] pt-24 text-white">
      <section className="mx-auto max-w-7xl px-6 pb-24 md:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-slate-400 uppercase transition-colors hover:text-white"
            >
              <span>←</span>
              <span>BACK TO STORY</span>
            </Link>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mt-4 font-display text-4xl sm:text-6xl font-semibold tracking-[-0.03em] text-white"
            >
              NEXORA X1
            </motion.h1>
            <p className="mt-3 max-w-xl text-base text-slate-400">
              Inspect the complete 3D sequence frame by frame—from the brushed
              titanium exterior to the coaxial acoustic core.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {INSPECTION_ANGLES.map((angle) => {
              const targetIdx = Math.round(angle.ratio * (totalFrames - 1))
              const isSelected = Math.abs(frameIndex - targetIdx) <= 2
              return (
                <button
                  key={angle.label}
                  type="button"
                  onClick={() => setFrameIndex(targetIdx)}
                  className={`rounded-full border px-4 py-2 font-mono text-[10px] tracking-[0.2em] uppercase transition-all ${
                    isSelected
                      ? 'border-blue-400/60 bg-blue-500/20 text-white'
                      : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {angle.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Interactive Frame Inspector */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#040507]">
          <div className="relative aspect-[16/9] w-full">
            <canvas
              ref={canvasRef}
              className="block h-full w-full"
              aria-label="Interactive NEXORA X1 frame inspector"
            />
          </div>

          <div className="flex flex-col gap-4 border-t border-white/[0.08] bg-[#07090e] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4 flex-1">
              <span className="font-mono text-[11px] tracking-[0.2em] text-blue-400 uppercase shrink-0">
                SCRUB SEQUENCE
              </span>
              <input
                type="range"
                min={0}
                max={Math.max(0, totalFrames - 1)}
                value={frameIndex}
                onChange={(e) => setFrameIndex(Number(e.target.value))}
                aria-label="Scrub NEXORA X1 product sequence"
                className="w-full accent-blue-500 cursor-pointer"
              />
            </div>
            <span className="font-mono text-xs tabular-nums text-slate-400">
              FRAME {String(frameIndex + 1).padStart(2, '0')} /{' '}
              {String(totalFrames).padStart(2, '0')}
            </span>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
