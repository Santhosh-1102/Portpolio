import { ArrowUp } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export default function Footer() {
  return (
    <footer className="border-t border-t-subtle py-10 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-t-muted">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-t-primary text-t-page text-[10px] font-bold">
            {PROFILE.initials}
          </span>
          <span>
            &copy; {new Date().getFullYear()} {PROFILE.name}. Crafted with React, WebGL 2.0 &amp; Liquid Glass Optics.
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            if (window.__lenis) {
              window.__lenis.scrollTo(0, { duration: 1.2 })
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-t-chip border border-t-subtle px-3.5 py-1.5 text-xs font-medium text-t-secondary hover:text-t-primary hover:border-t-strong transition-all cursor-pointer"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  )
}
