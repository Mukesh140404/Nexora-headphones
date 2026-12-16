import { Link } from '@tanstack/react-router'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#040507] py-16 text-slate-400">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-white no-underline"
            >
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              <span className="font-display text-sm font-semibold tracking-[0.28em] uppercase">
                NEXORA
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
              Precision acoustic instruments engineered for pure, uncolored
              listening.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-[10px] tracking-[0.24em] text-slate-500 uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="/#hero"
                  className="transition-colors hover:text-white"
                >
                  Overview
                </a>
              </li>
              <li>
                <a
                  href="/#product-reveal"
                  className="transition-colors hover:text-white"
                >
                  Product Reveal
                </a>
              </li>
              <li>
                <a
                  href="/#technology"
                  className="transition-colors hover:text-white"
                >
                  Technology
                </a>
              </li>
              <li>
                <a
                  href="/#details"
                  className="transition-colors hover:text-white"
                >
                  Craft & Details
                </a>
              </li>
            </ul>
          </div>

          {/* Product Links */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-[10px] tracking-[0.24em] text-slate-500 uppercase">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/x1" className="transition-colors hover:text-white">
                  NEXORA X1
                </Link>
              </li>
              <li>
                <a
                  href="/#technology"
                  className="transition-colors hover:text-white"
                >
                  Titanium Architecture
                </a>
              </li>
              <li>
                <a
                  href="/#technology"
                  className="transition-colors hover:text-white"
                >
                  Adaptive ANC
                </a>
              </li>
              <li>
                <a
                  href="/#technology"
                  className="transition-colors hover:text-white"
                >
                  Spatial Audio
                </a>
              </li>
            </ul>
          </div>

          {/* Social Placeholders */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-[10px] tracking-[0.24em] text-slate-500 uppercase">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#instagram"
                  onClick={(e) => e.preventDefault()}
                  className="transition-colors hover:text-white"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="#x"
                  onClick={(e) => e.preventDefault()}
                  className="transition-colors hover:text-white"
                >
                  X / Twitter
                </a>
              </li>
              <li>
                <a
                  href="#youtube"
                  onClick={(e) => e.preventDefault()}
                  className="transition-colors hover:text-white"
                >
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-slate-600 sm:flex-row sm:items-center">
          <p>© {CURRENT_YEAR} NEXORA Audio. All rights reserved.</p>
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase">
            ENGINEERED TO MOVE YOU
          </p>
        </div>
      </div>
    </footer>
  )
}
