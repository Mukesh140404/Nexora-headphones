import { Link } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { getFrameUrls } from '../lib/frameLoader'

export function FinalCtaSection() {
  const frames = getFrameUrls()
  const firstFrame = frames[0] ?? '/nexora/frames/frame_0001.webp'

  return (
    <section
      id="cta"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#040507] py-32 md:py-44"
    >
      {/* Subtle electric-blue ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[54vw] w-[54vw] max-h-[560px] max-w-[560px] rounded-full bg-blue-600/18 blur-[140px]"
      />

      {/* Subtle product silhouette backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25"
      >
        <img
          src={firstFrame}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_15%,#040507_82%)]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center md:px-12">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="font-mono text-[11px] tracking-[0.3em] text-blue-400 uppercase"
        >
          NEXORA X1
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.035em] leading-[1.02] text-white"
        >
          HEAR THE DIFFERENCE.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-5 max-w-md text-base sm:text-lg font-light text-slate-300"
        >
          Discover a new dimension of listening.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10"
        >
          <Link
            to="/x1"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-blue-400/50 bg-blue-500/15 px-8 py-4 font-mono text-xs tracking-[0.22em] text-white uppercase transition-all duration-300 hover:border-blue-400 hover:bg-blue-500/25 hover:shadow-[0_0_32px_rgba(59,130,246,0.35)]"
          >
            <span>EXPLORE NEXORA X1</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
