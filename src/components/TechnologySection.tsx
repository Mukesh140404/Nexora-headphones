import { motion } from 'motion/react'
import { useState } from 'react'
import { getFrameUrls } from '../lib/frameLoader'

interface TechFeature {
  index: string
  title: string
  subtitle: string
  description: string
}

const FEATURES: TechFeature[] = [
  {
    index: '01',
    title: 'Adaptive Noise Cancellation',
    subtitle: 'DYNAMIC ACOUSTIC ISOLATION',
    description:
      'Continuously samples your surrounding environment and shapes an inverse acoustic field in real time, preserving pure silence without pressure or coloration.',
  },
  {
    index: '02',
    title: 'Spatial Audio',
    subtitle: 'DIMENSIONAL SOUNDSTAGE',
    description:
      'Renders an expansive three-dimensional acoustic space that anchors instruments and vocals naturally around you as you move.',
  },
  {
    index: '03',
    title: 'Titanium Acoustic Architecture',
    subtitle: 'RIGID TRANSDUCER CHASSIS',
    description:
      'Precision-machined titanium housings eliminate unwanted resonance, allowing every micro-dynamic transient to emerge with effortless clarity.',
  },
  {
    index: '04',
    title: 'All-Day Comfort',
    subtitle: 'BALANCED ERGONOMIC GEOMETRY',
    description:
      'Contoured memory-cushion earpads and a weight-distributed headband contour naturally to your silhouette for hours of fatigue-free listening.',
  },
  {
    index: '05',
    title: 'Intelligent Connectivity',
    subtitle: 'SEAMLESS MULTI-DEVICE FLOW',
    description:
      'Pairs instantaneously and transitions effortlessly between your primary workstation, tablet, and mobile devices without manual switching.',
  },
]

export function TechnologySection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const frames = getFrameUrls()
  const explodedFrame =
    frames[Math.floor(frames.length * 0.49)] ?? '/nexora/frames/frame_0048.webp'

  return (
    <section
      id="technology"
      className="relative w-full border-t border-white/[0.06] bg-[#040507] py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <span className="font-mono text-[11px] tracking-[0.28em] text-blue-400 uppercase">
            03 / TECHNOLOGY
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-white">
            ACOUSTIC ENGINEERING, REFINED TO ITS ESSENCE.
          </h2>
          <p className="mt-4 text-base text-slate-400 leading-relaxed">
            Every system inside NEXORA X1 is conceived as a single cohesive
            instrument—uniting acoustic isolation, spatial precision, and
            tactile ergonomics.
          </p>
        </motion.div>

        {/* Architectural Split Layout */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left: Feature List */}
          <div className="lg:col-span-6 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {FEATURES.map((feature, idx) => {
              const isActive = activeIndex === idx
              return (
                <motion.button
                  key={feature.index}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className="group w-full py-7 text-left transition-colors focus:outline-none"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs tracking-[0.2em] transition-colors duration-300 ${
                          isActive ? 'text-blue-400' : 'text-slate-600'
                        }`}
                      >
                        {feature.index}
                      </span>
                      <div>
                        <h3
                          className={`font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] transition-colors duration-300 ${
                            isActive
                              ? 'text-white'
                              : 'text-slate-300 group-hover:text-white'
                          }`}
                        >
                          {feature.title}
                        </h3>
                        <p className="mt-1 font-mono text-[10px] tracking-[0.22em] text-slate-500 uppercase">
                          {feature.subtitle}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.9)] scale-125'
                          : 'bg-white/15'
                      }`}
                    />
                  </div>

                  <p
                    className={`mt-4 pl-8 text-sm leading-relaxed transition-colors duration-300 ${
                      isActive ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {feature.description}
                  </p>
                </motion.button>
              )
            })}
          </div>

          {/* Right: Sticky Exploded Acoustic Architecture Visual */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#07090e]"
            >
              <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-64 rounded-full bg-blue-500/15 blur-[90px]" />
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={explodedFrame}
                  alt="NEXORA X1 internal acoustic architecture"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out"
                  style={{
                    transform: `scale(${1 + activeIndex * 0.025})`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#07090e] via-transparent to-transparent"
                />
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.07] px-6 py-4">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.22em] text-blue-400 uppercase">
                    ACTIVE FOCUS — {FEATURES[activeIndex].index}
                  </span>
                  <p className="mt-1 text-sm font-medium text-white">
                    {FEATURES[activeIndex].title}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-slate-500 uppercase">
                  INTERNAL VIEW
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
