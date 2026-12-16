import { Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/[0.07] bg-[#040507]/80 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-12"
      >
        <Link
          to="/"
          className="group flex items-center gap-2.5 text-white no-underline"
        >
          <span className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.9)] transition-transform duration-300 group-hover:scale-125" />
          <span className="font-display text-sm font-semibold tracking-[0.28em] uppercase">
            NEXORA
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <a
            href="/#product-reveal"
            className="text-xs font-medium tracking-[0.16em] text-slate-400 uppercase transition-colors hover:text-white"
          >
            Reveal
          </a>
          <a
            href="/#technology"
            className="text-xs font-medium tracking-[0.16em] text-slate-400 uppercase transition-colors hover:text-white"
          >
            Technology
          </a>
          <a
            href="/#details"
            className="text-xs font-medium tracking-[0.16em] text-slate-400 uppercase transition-colors hover:text-white"
          >
            Craft
          </a>
        </div>

        <Link
          to="/x1"
          className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 font-mono text-[11px] tracking-[0.18em] text-white uppercase transition-all duration-300 hover:border-blue-400/60 hover:bg-blue-500/15"
        >
          NEXORA X1
        </Link>
      </nav>
    </header>
  )
}
