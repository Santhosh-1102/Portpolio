import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, ArrowUpRight, Command, FileDown, Github, Moon, Sun } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { GlassSurface } from '../glass'
import SoundManager from './SoundManager'
import { sounds } from '../lib/audio'

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({
  activeSection,
  onOpenPalette,
  theme,
  onToggleTheme,
}) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const progressBarRef = useRef(null)

  useEffect(() => {
    let ticking = false
    const syncScroll = () => {
      ticking = false
      const y = window.scrollY
      const nextScrolled = y > 24
      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled))

      if (progressBarRef.current) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight
        const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0
        progressBarRef.current.style.transform = `scaleX(${progress})`
      }
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(syncScroll)
      }
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false)
      onScroll()
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    syncScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const handleNavClick = (id) => {
    sounds.click()
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (!el) return
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { duration: 1.0 })
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className="fixed top-0 inset-x-0 z-40 pointer-events-none transform-gpu">
      <div className="h-[2px] w-full bg-t-chip overflow-hidden">
        <div
          ref={progressBarRef}
          className="h-full origin-left bg-t-primary/70 will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <div className="px-4 sm:px-6 pt-3">
        <GlassSurface
          material="crystal"
          interactive={scrolled}
          className={`mx-auto max-w-6xl pointer-events-auto transition-colors duration-200 rounded-2xl px-4 sm:px-6 py-2.5 lg:py-3 ${
            scrolled ? 'border-t-strong shadow-xl' : ''
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault()
                sounds.click()
                setMobileOpen(false)
                if (window.__lenis) {
                  window.__lenis.scrollTo(0, { duration: 1.0 })
                } else {
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }
              }}
              className="group flex items-center gap-2.5 focus:outline-none min-w-0"
            >
              <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-t-primary border border-t-subtle text-sm font-bold text-t-page shadow-md transition-transform duration-300 group-hover:scale-105">
                {PROFILE.initials}
              </span>
              <span className="font-display text-base sm:text-lg font-semibold tracking-tight text-t-primary truncate">
                {PROFILE.name}
              </span>
            </a>

            <nav
              aria-label="Primary"
              className="hidden lg:flex items-center gap-1 rounded-full bg-t-chip p-1 border border-t-subtle"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <button
                    key={item.id}
                    onMouseEnter={() => sounds.hover()}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-colors duration-200 cursor-pointer ${
                      isActive ? 'text-t-page' : 'text-t-secondary hover:text-t-primary'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-t-primary shadow-md"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                )
              })}
            </nav>

            <div className="hidden lg:flex items-center gap-2">
              <a
                href={PROFILE.socials[0].url}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="inline-flex items-center justify-center rounded-xl bg-t-chip border border-t-subtle p-2 text-t-secondary hover:text-t-primary hover:border-t-strong transition-all duration-200"
              >
                <Github className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => {
                  sounds.click()
                  onToggleTheme()
                }}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="inline-flex items-center justify-center rounded-xl bg-t-chip border border-t-subtle p-2 text-t-secondary hover:text-t-primary hover:border-t-strong transition-all duration-200 cursor-pointer"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-zinc-200" />
                ) : (
                  <Moon className="w-4 h-4 text-zinc-800" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  sounds.click()
                  onOpenPalette()
                }}
                title="Open Command Palette (Ctrl+K)"
                className="inline-flex items-center gap-1.5 rounded-xl bg-t-chip border border-t-subtle px-2.5 py-2 text-xs font-mono text-t-secondary hover:text-t-primary hover:border-t-strong transition-all cursor-pointer"
              >
                <Command className="w-3.5 h-3.5" />
                <span>Ctrl+K</span>
              </button>

              <SoundManager />

              <button
                onClick={() => handleNavClick('contact')}
                className="btn-shine group inline-flex items-center gap-1 rounded-xl bg-t-primary text-t-page px-3.5 py-2 text-sm font-semibold shadow-lg transition-transform duration-300 hover:scale-105 cursor-pointer"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

            <div className="flex lg:hidden items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="p-2 rounded-xl bg-t-chip border border-t-subtle text-t-secondary cursor-pointer"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-zinc-200" />
                ) : (
                  <Moon className="w-4 h-4 text-zinc-800" />
                )}
              </button>
              <SoundManager />
              <button
                type="button"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex items-center justify-center rounded-xl p-2 text-t-primary hover:bg-t-chip transition-colors cursor-pointer"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {mobileOpen && (
            <div className="lg:hidden mt-3 pt-3 border-t border-t-subtle flex flex-col gap-1.5 bg-t-surface rounded-2xl p-3 shadow-lg max-h-[75svh] overflow-y-auto overscroll-contain">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-t-primary text-t-page font-semibold'
                        : 'text-t-secondary hover:bg-t-chip hover:text-t-primary'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              })}
              <a
                href={PROFILE.resumeUrl}
                download="Santhosh_N_Resume.pdf"
                onClick={() => {
                  sounds.click()
                  setMobileOpen(false)
                }}
                className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-t-primary hover:bg-t-chip flex items-center gap-2"
              >
                <FileDown className="w-4 h-4 text-t-ice" />
                <span>Download Resume (PDF)</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenPalette()
                }}
                className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-mono text-t-primary hover:bg-t-chip cursor-pointer flex items-center gap-2"
              >
                <Command className="w-4 h-4" />
                <span>Quick Search (Ctrl+K)</span>
              </button>
              <button
                onClick={() => handleNavClick('contact')}
                className="mt-1 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-t-primary text-t-page px-4 py-2.5 text-sm font-semibold cursor-pointer"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </GlassSurface>
      </div>
    </header>
  )
}
