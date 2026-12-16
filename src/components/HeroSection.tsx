import { motion } from 'motion/react'
import { getFrameUrls } from '../lib/frameLoader'

export function HeroSection() {
  const frames = getFrameUrls()
  const firstFrame = frames[0] ?? '/nexora/frames/frame_0001.webp'

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#040507] pt-24 pb-10"
    >
      {/* Subtle electric-blue studio ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 h-[58vw] w-[58vw] max-h-[620px] max-w-[620px] rounded-full bg-blue-600/15 blur-[140px]"
      />

      {/* Product prominently displayed — first frame visible immediately */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full w-full flex items-center justify-center"
        >
          <img
            src={firstFrame}
            alt="NEXORA X1 flagship headphones"
            fetchPriority="high"
            decoding="sync"
            className="h-full w-full object-contain md:object-cover opacity-90 select-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_38%,#040507_92%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#040507] via-[#040507]/75 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#040507]/85 to-transparent"
          />
        </motion.div>
      </div>

      {/* Top brand micro-label */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12 pt-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
          <span className="font-mono text-[10px] tracking-[0.26em] text-slate-300 uppercase">
            NEXORA — SERIES X1
          </span>
        </motion.div>
      </div>

      {/* Bottom Hero Copy & Scroll-Down Indicator */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start justify-end px-6 md:px-12 pt-48 md:pt-64">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display max-w-4xl text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.035em] leading-[0.98] text-white"
        >
          ENGINEERED TO MOVE YOU.
        </motion.h1>

        <div className="mt-6 flex w-full flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-lg text-base sm:text-lg font-light leading-relaxed text-slate-300/90"
          >
            Experience sound without boundaries. Precision engineered for those
            who demand more.
          </motion.p>

          {/* Small Scroll-Down Indicator */}
          <motion.a
            href="#product-reveal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="group inline-flex items-center gap-3 text-slate-400 transition-colors hover:text-white"
          >
            <span className="font-mono text-[10px] tracking-[0.28em] uppercase">
              SCROLL TO EXPLORE
            </span>
            <span className="relative flex h-8 w-5 items-start justify-center rounded-full border border-white/20 p-1">
              <motion.span
                animate={{ y: [0, 10, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="h-1.5 w-1 rounded-full bg-blue-400"
              />
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  )
}
