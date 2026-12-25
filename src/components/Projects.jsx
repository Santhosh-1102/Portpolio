import { useMemo, useState } from 'react'
import { ArrowUpRight, ExternalLink, Github, Sparkles } from 'lucide-react'
import { PROJECTS, PROJECT_CATEGORIES } from '../data/portfolioData'
import { GlassSurface } from '../glass'
import ProjectModal from './ProjectModal'
import ProjectVisual from './ProjectVisual'
import { Reveal } from './Reveal'
import TiltCard from './TiltCard'
import { sounds } from '../lib/audio'

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeProject, setActiveProject] = useState(null)

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS
    return PROJECTS.filter((p) => p.category === selectedCategory)
  }, [selectedCategory])

  const featuredList = useMemo(
    () => (selectedCategory === 'All' ? filteredProjects.filter((p) => p.featured) : filteredProjects),
    [selectedCategory, filteredProjects],
  )

  const otherList = useMemo(
    () => (selectedCategory === 'All' ? filteredProjects.filter((p) => !p.featured) : []),
    [selectedCategory, filteredProjects],
  )

  return (
    <section id="projects" className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-x-clip">
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <Reveal direction="left" className="max-w-2xl min-w-0">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-t-ice font-semibold mb-2">
              03 · Projects
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-t-primary tracking-tight">
              Selected{' '}
              <span className="text-glass-gradient">backend projects.</span>
            </h2>
          </Reveal>

          <Reveal direction="right" className="min-w-0">
            <GlassSurface
              material="crystal"
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 rounded-2xl p-1.5"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const active = selectedCategory === category
                return (
                  <button
                    key={category}
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      sounds.click()
                      setSelectedCategory(category)
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer ${
                      active
                        ? 'bg-t-primary text-t-page shadow-md font-semibold'
                        : 'text-t-secondary hover:text-t-primary hover:bg-t-chip'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </GlassSurface>
          </Reveal>
        </div>

        {/* Crisp Scannable Featured Cards Grid (1 card per project) */}
        <div
          className={`grid gap-6 ${
            featuredList.length === 4 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {featuredList.map((project) => (
            <Reveal key={`${selectedCategory}-${project.id}`} direction="up" className="min-w-0">
              <TiltCard maxTilt={4} glowColor="rgba(99, 216, 232, 0.12)" className="rounded-2xl h-full">
                <article
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setActiveProject(project)
                    }
                  }}
                  data-cursor="OPEN"
                  className="editorial-card cursor-pointer group focus:outline-none rounded-2xl overflow-hidden h-full flex flex-col"
                >
                  <ProjectVisual projectId={project.id} />

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-t-ice font-semibold">
                          {project.category}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-t-chip border border-t-subtle px-2.5 py-0.5 font-mono text-[10px] text-t-secondary">
                          <Sparkles className="w-3 h-3 text-t-ice shrink-0" />
                          {project.metric}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-t-primary leading-snug group-hover:text-t-ice transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-t-secondary leading-relaxed line-clamp-2">
                        {project.summary}
                      </p>
                    </div>

                    <div className="space-y-3 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-t-chip border border-t-subtle px-2 py-0.5 font-mono text-[10.5px] text-t-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.stack.length > 4 && (
                          <span className="rounded-md bg-t-chip px-2 py-0.5 font-mono text-[10.5px] text-t-muted">
                            +{project.stack.length - 4}
                          </span>
                        )}
                      </div>

                      <div className="pt-3 border-t border-t-subtle flex items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-1 font-semibold text-t-primary group-hover:underline">
                          <span>View Details</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                        <div
                          className="flex items-center gap-1.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                            className="inline-flex items-center gap-1 rounded-lg bg-t-chip border border-t-subtle px-2.5 py-1 font-mono text-[11px] text-t-secondary hover:text-t-primary hover:border-t-strong transition-colors"
                          >
                            <Github className="w-3 h-3" />
                            <span>GitHub</span>
                          </a>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${project.title} live site`}
                              className="inline-flex items-center gap-1 rounded-lg bg-t-chip border border-t-subtle px-2.5 py-1 font-mono text-[11px] text-t-secondary hover:text-t-primary hover:border-t-strong transition-colors"
                            >
                              <ExternalLink className="w-3 h-3" />
                              <span>Live</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {/* Compact Additional Repositories Strip (reduces vertical scroll heavily on mobile) */}
        {otherList.length > 0 && (
          <div className="space-y-4 pt-2">
            <div className="font-mono text-xs uppercase tracking-widest text-t-muted">
              More Repositories on GitHub
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {otherList.map((project) => (
                <article
                  key={project.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setActiveProject(project)
                    }
                  }}
                  className="editorial-card cursor-pointer group rounded-2xl p-5 flex flex-col justify-between space-y-3 focus:outline-none"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-t-ice font-semibold">
                        {project.category}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-t-muted group-hover:text-t-primary transition-colors" />
                    </div>
                    <h3 className="font-display text-base font-bold text-t-primary">
                      {project.title}
                    </h3>
                    <p className="text-xs text-t-secondary line-clamp-2 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-t-subtle">
                    <div className="flex flex-wrap gap-1">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-t-chip px-2 py-0.5 font-mono text-[10px] text-t-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${project.title} GitHub repository`}
                      className="p-1.5 rounded-lg text-t-muted hover:text-t-primary hover:bg-t-chip transition-colors shrink-0"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
