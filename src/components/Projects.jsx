import { useMemo, useState } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Github,
  Sparkles,
} from 'lucide-react'
import { PROJECTS, PROJECT_CATEGORIES } from '../data/portfolioData'
import { GlassSurface } from '../glass'
import ProjectModal from './ProjectModal'
import { Reveal } from './Reveal'
import TiltCard from './TiltCard'
import ScrambleText from './ScrambleText'
import { sounds } from '../lib/audio'

const PLATE_MATERIALS = ['liquid', 'optical', 'smoked', 'crystal', 'frosted', 'satin']

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeProject, setActiveProject] = useState(null)

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS
    return PROJECTS.filter((p) => p.category === selectedCategory)
  }, [selectedCategory])

  return (
    <section id="projects" className="relative py-28 sm:py-40 px-4 sm:px-6 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        {/* Section Header + Category Glass Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
          <Reveal direction="left" className="max-w-2xl">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.24em] text-t-muted font-semibold mb-3">
              <ScrambleText text="04 // Selected Works" />
            </span>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-t-primary tracking-tight leading-[1.05]">
              Projects engineered for{' '}
              <span className="text-glass-gradient">
                reliability &amp; scale.
              </span>
            </h2>
          </Reveal>

          <Reveal direction="right">
            <GlassSurface
              material="crystal"
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1.5 rounded-2xl p-1.5"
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
                    className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer ${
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

        {/* Expanded Vertical Alternating Showcase Rows (increases page depth & left/right scroll choreography) */}
        <div className="space-y-16 sm:space-y-24">
          {filteredProjects.map((project, idx) => {
            const isEven = idx % 2 === 0
            const plateMaterial = PLATE_MATERIALS[idx % PLATE_MATERIALS.length]

            return (
              <div
                key={`${selectedCategory}-${project.id}`}
                className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center"
              >
                {/* Left / Right Alternating Optical Project Plate */}
                <Reveal
                  direction={isEven ? 'left' : 'right'}
                  className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <TiltCard maxTilt={5} glowColor="rgba(255, 255, 255, 0.16)" className="rounded-3xl">
                    <article
                      onClick={() => setActiveProject(project)}
                      data-cursor="INSPECT ↗"
                      className="cursor-pointer group"
                    >
                      <GlassSurface
                        material={plateMaterial}
                        sweep={idx === 0 || idx === 1}
                        borderBeam={project.featured}
                        className="rounded-3xl p-6 sm:p-8 space-y-6"
                      >
                        {/* Top Optical Header Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full bg-t-chip border border-t-subtle px-3.5 py-1 text-xs font-mono text-t-primary">
                            {String(idx + 1).padStart(2, '0')} // {project.category}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-t-chip border border-t-subtle px-3.5 py-1 text-xs font-semibold text-t-primary">
                            <Sparkles className="w-3.5 h-3.5" />
                            {project.metric}
                          </span>
                        </div>

                        {/* Inner Non-Backdrop Specimen Card (avoids double nested backdrop-filter GPU pass) */}
                        <div className="rounded-2xl bg-t-surface/75 border border-t-subtle p-5 sm:p-6 space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <span className="h-2.5 w-2.5 rounded-full bg-t-muted/50" />
                              <span className="h-2.5 w-2.5 rounded-full bg-t-muted/75" />
                              <span className="h-2.5 w-2.5 rounded-full bg-t-primary/80" />
                            </div>
                            <span className="font-mono text-[11px] uppercase tracking-wider text-t-muted">
                              {project.year}
                            </span>
                          </div>

                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <FolderGit2 className="w-4 h-4 text-t-secondary shrink-0" />
                              <span className="font-mono text-xs sm:text-sm text-t-primary truncate">
                                github.com/Santhosh-1102/{project.id}
                              </span>
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-t-muted group-hover:text-t-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                          </div>

                          <div className="pt-2 border-t border-t-subtle flex flex-wrap gap-1.5">
                            {project.stack.slice(0, 5).map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md bg-t-chip border border-t-subtle px-2.5 py-0.5 font-mono text-[11px] text-t-secondary"
                              >
                                {tech}
                              </span>
                            ))}
                            {project.stack.length > 5 && (
                              <span className="rounded-md bg-t-chip px-2 py-0.5 font-mono text-[11px] text-t-muted">
                                +{project.stack.length - 5}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Action Bar */}
                        <div className="flex items-center justify-between pt-1">
                          <span className="font-mono text-xs font-semibold text-t-primary group-hover:underline">
                            Open Full Case Study ↗
                          </span>
                          <div
                            className="flex items-center gap-2"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${project.title} GitHub repository`}
                              className="inline-flex items-center gap-1.5 rounded-xl bg-t-chip border border-t-subtle px-3 py-1.5 text-xs font-mono text-t-secondary hover:text-t-primary hover:border-t-strong transition-colors"
                            >
                              <Github className="w-3.5 h-3.5" />
                              <span>Source</span>
                            </a>
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`${project.title} live site`}
                                className="inline-flex items-center gap-1.5 rounded-xl bg-t-chip border border-t-subtle px-3 py-1.5 text-xs font-mono text-t-secondary hover:text-t-primary hover:border-t-strong transition-colors"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>Live</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </GlassSurface>
                    </article>
                  </TiltCard>
                </Reveal>

                {/* Opposite Column: Full Engineering Brief & Impact */}
                <Reveal
                  direction={isEven ? 'right' : 'left'}
                  className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <GlassSurface
                    material="frosted"
                    className="rounded-3xl p-7 sm:p-9 space-y-5"
                  >
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-t-muted mb-2">
                        {project.subtitle}
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-t-primary tracking-tight">
                        {project.title}
                      </h3>
                    </div>

                    <p className="text-sm sm:text-base text-t-secondary leading-relaxed">
                      {project.summary}
                    </p>

                    <div className="space-y-2.5 pt-2">
                      {project.impact.map((bullet) => (
                        <div key={bullet} className="flex items-start gap-2.5 text-xs sm:text-sm text-t-secondary">
                          <CheckCircle2 className="w-4 h-4 text-t-primary shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-t-subtle flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          sounds.click()
                          setActiveProject(project)
                        }}
                        className="btn-shine inline-flex items-center gap-2 rounded-xl bg-t-primary text-t-page px-5 py-2.5 text-xs sm:text-sm font-semibold shadow-lg hover:scale-[1.02] transition-transform cursor-pointer"
                      >
                        <span>Inspect Architecture &amp; Impact</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                      <span className="font-mono text-xs text-t-muted">
                        Material: {plateMaterial}
                      </span>
                    </div>
                  </GlassSurface>
                </Reveal>
              </div>
            )
          })}
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  )
}
