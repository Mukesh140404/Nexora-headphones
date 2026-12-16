import { motion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import {
  type FrameLoadProgress,
  getFrameUrls,
  preloadAllFrames,
  resolveDrawableFrame,
  unsubscribeProgress,
} from '../lib/frameLoader'

interface StoryMoment {
  eyebrow: string
  headline: string
  caption: string
  range: [number, number, number, number]
  align: 'left' | 'right' | 'center'
}

const STORY_MOMENTS: StoryMoment[] = [
  {
    eyebrow: '01 / SILHOUETTE',
    headline: 'DESIGNED BEYOND EXPECTATIONS.',
    caption: 'Sculpted acoustic geometry balanced for effortless presence.',
    range: [0.05, 0.13, 0.27, 0.34],
    align: 'left',
  },
  {
    eyebrow: '02 / ARCHITECTURE',
    headline: 'PRECISION IN EVERY DETAIL.',
    caption: 'Every internal transducer, coil, and chamber engineered as one.',
    range: [0.38, 0.45, 0.60, 0.67],
    align: 'right',
  },
  {
    eyebrow: '03 / IMMERSION',
    headline: 'AN EXPERIENCE WITHOUT LIMITS.',
    caption: 'Pure spatial clarity that moves with you in every direction.',
    range: [0.71, 0.78, 0.91, 0.98],
    align: 'center',
  },
]

function MomentOverlay({
  moment,
  scrollYProgress,
}: {
  moment: StoryMoment
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress']
}) {
  const opacity = useTransform(scrollYProgress, moment.range, [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, moment.range, [28, 0, 0, -24])

  const alignClasses =
    moment.align === 'left'
      ? 'items-start text-left md:left-16 lg:left-24 left-6 right-6 md:right-auto max-w-lg'
      : moment.align === 'right'
        ? 'items-start md:items-end text-left md:text-right md:right-16 lg:right-24 left-6 right-6 md:left-auto max-w-lg'
        : 'items-center text-center left-6 right-6 mx-auto max-w-2xl'

  return (
    <motion.div
      style={{ opacity, y }}
      className={`pointer-events-none absolute bottom-20 md:bottom-auto md:top-1/2 md:-translate-y-1/2 z-20 flex flex-col ${alignClasses}`}
    >
      <span className="font-mono text-[11px] tracking-[0.28em] text-blue-400/90 uppercase mb-3">
        {moment.eyebrow}
      </span>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.05] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
        {moment.headline}
      </h2>
      <p className="mt-3 text-sm sm:text-base text-slate-300/85 leading-relaxed max-w-md drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
        {moment.caption}
      </p>
    </motion.div>
  )
}

export function ScrollSequence() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const frameCounterRef = useRef<HTMLSpanElement>(null)

  const frames = getFrameUrls()
  const totalFrames = frames.length

  const [loadProgress, setLoadProgress] = useState<FrameLoadProgress>({
    loaded: 0,
    failed: 0,
    total: totalFrames,
    ratio: 0,
    isComplete: totalFrames === 0,
  })

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  // Dynamic background lighting tied to scroll progress
  const glowX = useTransform(scrollYProgress, [0, 0.5, 1], ['35%', '50%', '65%'])
  const glowOpacity = useTransform(scrollYProgress, [0, 0.45, 0.55, 1], [0.22, 0.42, 0.42, 0.25])

  // Preload all frames once on mount
  useEffect(() => {
    const handleProgress = (snapshot: FrameLoadProgress) => {
      setLoadProgress(snapshot)
    }

    preloadAllFrames(handleProgress)

    return () => {
      unsubscribeProgress(handleProgress)
    }
  }, [])

  // High-DPI Canvas rendering + scroll-synchronized rAF loop (zero React state updates on scroll)
  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container || totalFrames === 0) return

    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    let rafId: number | null = null
    let lastDrawnIndex = -1
    let needsResize = true
    let cssWidth = 0
    let cssHeight = 0

    const computeScrollProgress = (): number => {
      const rect = container.getBoundingClientRect()
      const scrollable = rect.height - window.innerHeight
      if (scrollable <= 0) return 0
      const raw = -rect.top / scrollable
      return Math.min(1, Math.max(0, raw))
    }

    const syncCanvasSize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      cssWidth = rect.width
      cssHeight = rect.height

      const targetW = Math.max(1, Math.round(cssWidth * dpr))
      const targetH = Math.max(1, Math.round(cssHeight * dpr))

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW
        canvas.height = targetH
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      needsResize = false
    }

    const drawFrame = (frameIndex: number) => {
      if (needsResize) {
        syncCanvasSize()
      }
      if (cssWidth === 0 || cssHeight === 0) return

      const img = resolveDrawableFrame(frameIndex)
      ctx.fillStyle = '#040507'
      ctx.fillRect(0, 0, cssWidth, cssHeight)

      if (!img) return

      const imgRatio = img.naturalWidth / img.naturalHeight
      const canvasRatio = cssWidth / cssHeight

      // Use cover on landscape/desktop, contain on narrow portrait screens so the product is never clipped
      const useContain = canvasRatio < imgRatio * 0.85
      let drawW: number
      let drawH: number

      if (useContain) {
        drawW = cssWidth
        drawH = cssWidth / imgRatio
      } else if (canvasRatio > imgRatio) {
        drawW = cssWidth
        drawH = cssWidth / imgRatio
      } else {
        drawH = cssHeight
        drawW = cssHeight * imgRatio
      }

      const offsetX = (cssWidth - drawW) / 2
      const offsetY = (cssHeight - drawH) / 2

      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH)
    }

    const render = () => {
      rafId = null
      const progress = computeScrollProgress()
      const targetIndex = Math.round(progress * (totalFrames - 1))

      // Update DOM progress indicators without triggering React re-renders
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`
      }
      if (frameCounterRef.current) {
        const padded = String(targetIndex + 1).padStart(2, '0')
        const totalPadded = String(totalFrames).padStart(2, '0')
        frameCounterRef.current.textContent = `${padded} / ${totalPadded}`
      }

      if (targetIndex !== lastDrawnIndex || needsResize) {
        drawFrame(targetIndex)
        lastDrawnIndex = targetIndex
      }
    }

    const scheduleRender = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(render)
      }
    }

    const handleResize = () => {
      needsResize = true
      lastDrawnIndex = -1
      scheduleRender()
    }

    // Initial draw
    scheduleRender()

    window.addEventListener('scroll', scheduleRender, { passive: true })
    window.addEventListener('resize', handleResize, { passive: true })

    return () => {
      window.removeEventListener('scroll', scheduleRender)
      window.removeEventListener('resize', handleResize)
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [totalFrames, loadProgress.loaded])

  const percent = Math.round(loadProgress.ratio * 100)

  return (
    <section
      id="product-reveal"
      ref={containerRef}
      aria-label="NEXORA X1 3D Product Reveal"
      className="relative h-[360vh] md:h-[440vh] w-full bg-[#040507]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#040507]">
        {/* Dynamic electric-blue ambient studio lighting */}
        <motion.div
          aria-hidden="true"
          style={{
            opacity: glowOpacity,
            left: glowX,
          }}
          className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-[62vw] w-[62vw] max-h-[680px] max-w-[680px] rounded-full bg-blue-500/20 blur-[130px] z-0"
        />

        {/* Scroll-driven HTML Canvas */}
        <canvas
          ref={canvasRef}
          className="relative z-10 block h-full w-full"
          aria-label="Interactive 3D rotation of NEXORA X1 headphones"
        />

        {/* Soft edge vignette to blend frame edges seamlessly into obsidian background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_48%,#040507_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 z-10 bg-gradient-to-b from-[#040507] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 z-10 bg-gradient-to-t from-[#040507] to-transparent"
        />

        {/* Synchronized Story Text Overlays */}
        {STORY_MOMENTS.map((moment) => (
          <MomentOverlay
            key={moment.eyebrow}
            moment={moment}
            scrollYProgress={scrollYProgress}
          />
        ))}

        {/* Minimal Scroll Progress Indicator */}
        <div className="pointer-events-none absolute bottom-7 left-6 right-6 md:left-16 md:right-16 z-20 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
            <span className="font-mono text-[10px] tracking-[0.26em] text-slate-400 uppercase">
              NEXORA X1 SEQUENCE
            </span>
          </div>

          <div className="flex items-center gap-4 flex-1 max-w-xs">
            <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                ref={progressBarRef}
                style={{ transform: 'scaleX(0)' }}
                className="h-full w-full origin-left bg-gradient-to-r from-blue-500 to-sky-300"
              />
            </div>
            <span
              ref={frameCounterRef}
              className="font-mono text-[11px] tabular-nums text-slate-400 min-w-[54px] text-right"
            >
              01 / {String(totalFrames).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Premium Asset Loading Indicator */}
        {!loadProgress.isComplete && (
          <div
            role="status"
            aria-live="polite"
            className="absolute top-20 right-6 md:right-16 z-30 flex items-center gap-3 rounded-full border border-white/10 bg-[#070a10]/85 px-4 py-2 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
            <span className="font-mono text-[11px] tracking-[0.18em] text-slate-300 uppercase">
              LOADING SEQUENCE {percent}%
            </span>
          </div>
        )}
      </div>
    </section>
  )
}
