import { ArrowRight, Cpu, Layers, Server, ShieldCheck } from 'lucide-react'
import { ARCHITECTURE_SYSTEMS } from '../data/portfolioData'
import { GlassSurface } from '../glass'
import { Reveal } from './Reveal'
import ScrambleText from './ScrambleText'
import TiltCard from './TiltCard'

const STAGE_ICONS = [ShieldCheck, Server, Cpu, Layers]
const CHAPTER_MATERIALS = ['liquid', 'smoked', 'frosted']

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="relative py-28 sm:py-40 px-4 sm:px-6 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <Reveal direction="left" className="max-w-3xl mb-20">
          <span className="inline-block font-mono text-xs uppercase tracking-[0.24em] text-t-muted font-semibold mb-3">
            <ScrambleText text="03 // System Architecture" />
          </span>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-t-primary tracking-tight leading-[1.05]">
            Three production blueprints built on{' '}
            <span className="text-glass-gradient">
              clean Java layers.
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-t-secondary leading-relaxed">
            Expanded end-to-end backend pipelines—tracing security boundaries, state machines, vector
            retrieval, and containerized CI/CD delivery across every system.
          </p>
        </Reveal>

        {/* Expanded Vertical Architecture Chapters (No cramped tabs—stacked down the page) */}
        <div className="space-y-24 sm:space-y-32">
          {ARCHITECTURE_SYSTEMS.map((sys, sysIdx) => {
            const summaryFromLeft = sysIdx % 2 === 0
            const summaryMaterial = CHAPTER_MATERIALS[sysIdx % CHAPTER_MATERIALS.length]

            return (
              <div key={sys.id} className="space-y-8">
                {/* Architectural Chapter Banner */}
                <Reveal direction={summaryFromLeft ? 'left' : 'right'}>
                  <GlassSurface
                    material={summaryMaterial}
                    sweep={sysIdx === 0}
                    borderBeam={sysIdx === 0}
                    className="rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                  >
                    <div className="space-y-2.5 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest text-t-muted">
                        <span className="rounded-full bg-t-chip border border-t-subtle px-3 py-1 text-t-primary font-semibold">
                          Blueprint 0{sysIdx + 1}
                        </span>
                        <span>{sys.period}</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-4xl font-bold text-t-primary tracking-tight">
                        {sys.title}
                      </h3>
                      <p className="text-sm sm:text-base text-t-secondary leading-relaxed">
                        {sys.summary}
                      </p>
                    </div>

                    <GlassSurface
                      material="crystal"
                      className="shrink-0 inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs text-t-primary"
                    >
                      <span>4-Tier Optical Pipeline</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </GlassSurface>
                  </GlassSurface>
                </Reveal>

                {/* 4 Physical Glass Stage Slabs (Alternating Left/Right Flow) */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
                  {sys.layers.map((layer, idx) => {
                    const Icon = STAGE_ICONS[idx % STAGE_ICONS.length]
                    const enterFrom = idx < 2 ? 'left' : 'right'
                    const cardMaterial =
                      idx === 0 ? 'crystal' : idx === 1 ? 'satin' : idx === 2 ? 'liquid' : 'smoked'

                    return (
                      <Reveal key={`${sys.id}-${layer.stage}`} direction={enterFrom}>
                        <TiltCard maxTilt={6} glowColor="rgba(255, 255, 255, 0.16)" className="rounded-2xl h-full">
                          <GlassSurface
                            material={cardMaterial}
                            className="rounded-2xl p-6 h-full flex flex-col justify-between space-y-5"
                          >
                            <div className="space-y-3.5">
                              <div className="flex items-center justify-between">
                                <span className="font-mono text-[11px] uppercase tracking-wider text-t-muted">
                                  {layer.stage}
                                </span>
                                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-t-chip border border-t-subtle text-t-primary">
                                  <Icon className="w-4 h-4" />
                                </span>
                              </div>
                              <h4 className="font-display text-base font-bold text-t-primary">
                                {layer.tech}
                              </h4>
                              <p className="text-xs sm:text-sm text-t-secondary leading-relaxed">
                                {layer.detail}
                              </p>
                            </div>
                            <div className="h-px w-full bg-gradient-to-r from-white/30 to-transparent" />
                          </GlassSurface>
                        </TiltCard>
                      </Reveal>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
