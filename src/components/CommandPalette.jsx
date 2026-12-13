import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  Command,
  Copy,
  ExternalLink,
  FileDown,
  FolderGit2,
  Github,
  Layers,
  Linkedin,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react'
import { PROFILE, PROJECTS } from '../data/portfolioData'
import { sounds } from '../lib/audio'

export default function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
}) {
  const [query, setQuery] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!open) {
      setQuery('')
      return undefined
    }
    sounds.transition()
    document.body.style.overflow = 'hidden'
    window.__lenis?.stop()

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.__lenis?.start()
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  const items = useMemo(() => {
    const scrollTo = (id) => {
      onClose()
      requestAnimationFrame(() => {
        const el = document.getElementById(id)
        if (!el) return
        if (window.__lenis) {
          window.__lenis.start()
          window.__lenis.scrollTo(el, { duration: 1.0 })
        } else {
          el.scrollIntoView({ behavior: 'smooth' })
        }
      })
    }

    const base = [
      {
        id: 'theme-toggle',
        group: 'Appearance',
        label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        hint: `Currently ${theme}`,
        icon: theme === 'dark' ? Sun : Moon,
        action: () => {
          onToggleTheme()
          onClose()
        },
      },
      {
        id: 'download-resume',
        group: 'Actions',
        label: 'Download Resume (PDF)',
        hint: 'PDF',
        icon: FileDown,
        action: () => {
          const link = document.createElement('a')
          link.href = PROFILE.resumeUrl
          link.download = 'Santhosh_N_Resume.pdf'
          document.body.appendChild(link)
          link.click()
          link.remove()
          onClose()
        },
      },
      {
        id: 'copy-email',
        group: 'Actions',
        label: copied ? 'Email Copied!' : `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        icon: copied ? Check : Copy,
        action: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email)
            sounds.success()
            setCopied(true)
            setTimeout(() => setCopied(false), 1800)
          } catch {
            window.location.href = `mailto:${PROFILE.email}`
          }
        },
      },
      {
        id: 'nav-about',
        group: 'Navigate',
        label: 'Go to About',
        hint: '#about',
        icon: Sparkles,
        action: () => scrollTo('about'),
      },
      {
        id: 'nav-arch',
        group: 'Navigate',
        label: 'Go to System Architecture',
        hint: '#architecture',
        icon: Layers,
        action: () => scrollTo('architecture'),
      },
      {
        id: 'nav-projects',
        group: 'Navigate',
        label: 'Go to Projects',
        hint: '#projects',
        icon: FolderGit2,
        action: () => scrollTo('projects'),
      },
      {
        id: 'nav-skills',
        group: 'Navigate',
        label: 'Go to Skills & Experience',
        hint: '#experience',
        icon: Command,
        action: () => scrollTo('experience'),
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Go to Contact Form',
        hint: '#contact',
        icon: ArrowRight,
        action: () => scrollTo('contact'),
      },
      {
        id: 'ext-github',
        group: 'Links',
        label: 'Open GitHub Profile (Santhosh-1102)',
        hint: 'External',
        icon: Github,
        action: () => {
          window.open(PROFILE.socials[0].url, '_blank', 'noreferrer')
          onClose()
        },
      },
      {
        id: 'ext-linkedin',
        group: 'Links',
        label: 'Open LinkedIn Profile',
        hint: 'External',
        icon: Linkedin,
        action: () => {
          window.open(PROFILE.socials[1].url, '_blank', 'noreferrer')
          onClose()
        },
      },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        group: 'GitHub Repos',
        label: p.title,
        hint: p.category,
        icon: ExternalLink,
        action: () => {
          window.open(p.repoUrl, '_blank', 'noreferrer')
          onClose()
        },
      })),
    ]

    const q = query.trim().toLowerCase()
    if (!q) return base
    return base.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q),
    )
  }, [query, copied, theme, onToggleTheme, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick Command Palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-black/65 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent="true"
            className="border-beam-card w-full max-w-xl max-h-[82dvh] flex flex-col rounded-2xl bg-t-surface border border-t-strong shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-t-subtle shrink-0">
              <Search className="w-4 h-4 text-t-primary shrink-0" />
              <input
                id="command-palette-search"
                name="command-search"
                autoFocus
                type="text"
                aria-label="Search sections, projects, or actions"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, projects, or actions..."
                className="w-full bg-transparent text-sm text-t-primary placeholder:text-t-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-lg p-1 text-t-muted hover:bg-t-chip hover:text-t-primary cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {items.length === 0 ? (
                <div className="py-8 text-center text-xs font-mono text-t-muted">
                  No matching commands found.
                </div>
              ) : (
                items.map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => sounds.hover()}
                      onClick={() => {
                        sounds.click()
                        item.action()
                      }}
                      className="w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left hover:bg-t-chip transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-t-chip border border-t-subtle text-t-primary group-hover:border-t-strong transition-colors">
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-t-primary truncate">
                            {item.label}
                          </div>
                          <div className="text-[11px] font-mono text-t-muted">{item.group}</div>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono text-t-muted shrink-0 hidden sm:inline">
                        {item.hint}
                      </span>
                    </button>
                  )
                })
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-t-subtle bg-t-chip flex items-center justify-between text-[11px] font-mono text-t-muted shrink-0">
              <span>Click to navigate</span>
              <span>ESC to close • Ctrl+K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
