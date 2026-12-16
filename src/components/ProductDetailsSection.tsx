import { motion } from 'motion/react'
import { getFrameUrls } from '../lib/frameLoader'

interface DetailPanel {
  tag: string
  title: string
  description: string
  frameIndexRatio: number
  imageClass: string
}

const DETAIL_PANELS: DetailPanel[] = [
  {
    tag: 'EARCUP GEOMETRY',
    title: 'BRUSHED TITANIUM & ELECTRIC ACCENT',
    description:
      'Concentric micro-machined aluminum and titanium surfaces meet a recessed electric-blue acoustic ring—crafted for tactile permanence.',
    frameIndexRatio: 0,
    imageClass: 'object-cover scale-[1.22] object-[68%_72%] group-hover:scale-[1.28]',
  },
  {
    tag: 'ACOUSTIC VENTING',
    title: 'PRECISION MICRO-PERFORATED CHAMBERS',
    description:
      'Laser-drilled acoustic ports regulate internal airflow and pressure equilibrium for distortion-free dynamic response.',
    frameIndexRatio: 0.99,
    imageClass: 'object-cover scale-[1.24] object-[34%_74%] group-hover:scale-[1.30]',
  },
  {
    tag: 'INTERNAL ASSEMBLY',
    title: 'COAXIAL TRANSDUCER & COPPER COILS',
    description:
      'Every internal circuit board, suspension ring, and copper voice coil is isolated within a rigid acoustic frame.',
    frameIndexRatio: 0.49,
    imageClass: 'object-cover scale-[1.08] object-center group-hover:scale-[1.14]',
  },
]

export function ProductDetailsSection() {
  const frames = getFrameUrls()
  const pickFrame = (ratio: number) => {
    if (frames.length === 0) return '/nexora/frames/frame_0001.webp'
    const idx = Math.min(
      frames.length - 1,
      Math.max(0, Math.round(ratio * (frames.length - 1))),
    )
    return frames[idx]
  }

  const heroDetailFrame = pickFrame(0.99)

  return (
    <section
      id="details"
      className="relative w-full border-t border-white/[0.06] bg-[#040507] py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Editorial Intro */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] tracking-[0.28em] text-blue-400 uppercase">
              04 / PRODUCT DETAILS
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-white">
              FORM FOLLOWS ACOUSTIC TRUTH.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-400 leading-relaxed">
            No decorative excess. Every curve, seam, and anodized chamfer serves
            structural rigidity and acoustic purity.
          </p>
        </motion.div>

        {/* Large Featured Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="group relative mt-14 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#07090e]"
        >
          <div className="relative aspect-[16/9] md:aspect-[21/10] w-full overflow-hidden">
            <img
              src={heroDetailFrame}
              alt="NEXORA X1 studio profile"
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#040507]/90 via-[#040507]/30 to-transparent"
            />
          </div>

          <div className="relative md:absolute md:inset-y-0 md:left-0 flex flex-col justify-end p-6 md:p-12 max-w-lg">
            <span className="font-mono text-[10px] tracking-[0.26em] text-blue-400 uppercase">
              MONOLITHIC FINISH
            </span>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-white">
              Anodized Obsidian & Brushed Metal
            </h3>
            <p className="mt-3 text-sm text-slate-300/85 leading-relaxed">
              Designed to age with quiet authority—combining matte acoustic
              polymers, supple ear cushions, and precision-turned metallic rings.
            </p>
          </div>
        </motion.div>

        {/* Three Close-Up Detail Panels */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {DETAIL_PANELS.map((panel, idx) => (
            <motion.article
              key={panel.tag}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.65, delay: idx * 0.1 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#07090e] transition-colors duration-300 hover:border-blue-400/30"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#040507]">
                <img
                  src={pickFrame(panel.frameIndexRatio)}
                  alt={panel.title}
                  loading="lazy"
                  className={`h-full w-full transition-transform duration-700 ease-out ${panel.imageClass}`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#07090e] via-transparent to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.24em] text-blue-400 uppercase">
                    {panel.tag}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-medium tracking-[-0.015em] text-white">
                    {panel.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {panel.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
