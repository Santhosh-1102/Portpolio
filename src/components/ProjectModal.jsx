import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, ExternalLink, Github, Sparkles, X } from 'lucide-react'
import { GlassSurface } from '../glass'
import ProjectVisual from './ProjectVisual'
import { sounds } from '../lib/audio'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined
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
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 280, damping: 25 }}
            className="w-full max-w-3xl max-h-[90dvh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <GlassSurface
              material="frosted"
              borderBeam
              interactive={false}
              className="relative w-full max-h-[90dvh] flex flex-col rounded-3xl overflow-hidden"
            >
              <div
                data-lenis-prevent="true"
                className="w-full max-h-[90dvh] overflow-y-auto overflow-x-hidden overscroll-contain"
              >
                <div className="relative p-6 sm:p-8 bg-gradient-to-br from-[#0F1219] via-[#151A26] to-[#1D2434] border-b border-white/15">
                  <button
                    type="button"
                    onClick={() => {
                      sounds.click()
                      onClose()
                    }}
                    aria-label="Close project details"
                    className="absolute top-4 right-4 rounded-full bg-black/50 p-2 text-white hover:bg-black/80 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/90 mb-3 pr-10">
                    <span className="rounded-full bg-black/45 border border-white/15 px-3 py-1">
                      {project.category}
                    </span>
                    <span className="rounded-full bg-black/45 border border-white/15 px-3 py-1">
                      {project.year}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/10 border border-white/20 px-3 py-1 font-semibold text-[#63D8E8]">
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      {project.metric}
                    </span>
                  </div>

                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl sm:text-3xl font-bold text-white"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-zinc-300 text-sm sm:text-base">{project.subtitle}</p>
                </div>

                <div className="p-6 sm:p-8 space-y-6">
                  <ProjectVisual projectId={project.id} compact />

                  <p className="text-t-secondary leading-relaxed text-base">{project.summary}</p>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-t-chip border border-t-subtle p-5">
                      <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-t-primary mb-2">
                        Problem
                      </h4>
                      <p className="text-sm text-t-secondary leading-relaxed">{project.challenge}</p>
                    </div>
                    <div className="rounded-2xl bg-t-chip border border-t-subtle p-5">
                      <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-t-primary mb-2">
                        Approach &amp; Implementation
                      </h4>
                      <p className="text-sm text-t-secondary leading-relaxed">{project.solution}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-t-primary mb-3">
                      Key Highlights
                    </h4>
                    <ul className="space-y-2.5">
                      {project.impact.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-t-secondary">
                          <CheckCircle2 className="w-4 h-4 text-t-ice shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-t-muted mb-2.5">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg bg-t-chip border border-t-subtle px-3 py-1 font-mono text-xs text-t-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-t-subtle flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-t-primary text-t-page px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-t-primary text-t-page px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity"
                      >
                        <Github className="w-4 h-4" />
                        <span>View on GitHub</span>
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={onClose}
                      className="text-sm text-t-muted hover:text-t-primary transition-colors cursor-pointer"
                    >
                      Close (Esc)
                    </button>
                  </div>
                </div>
              </div>
            </GlassSurface>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
