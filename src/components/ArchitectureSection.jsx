import { ArrowRight, Cpu, Layers, Server, ShieldCheck } from 'lucide-react'
import { ARCHITECTURE_SYSTEMS } from '../data/portfolioData'
import { GlassSurface } from '../glass'
import ProjectVisual from './ProjectVisual'
import { Reveal } from './Reveal'
import TiltCard from './TiltCard'

const STAGE_ICONS = [ShieldCheck, Server, Cpu, Layers]
const DIAGRAM_IDS = {
  'intellidesk-arch': 'intellidesk',
  'delivery-arch': 'delivery-microservices',
  'library-arch': 'libraryhub',
}

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-x-clip">
      <div className="mx-auto max-w-6xl">
        <Reveal direction="left" className="max-w-3xl mb-16 sm:mb-20">
          <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-t-ice font-semibold mb-3">
            02 · System Design
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-t-primary tracking-tight leading-[1.08]">
            How the main projects are{' '}
            <span className="text-glass-gradient">
              structured underneath.
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-t-secondary leading-relaxed">
            Service boundaries, authentication, persistence, AI retrieval, and test automation across
            three recent backend systems.
          </p>
        </Reveal>

        <div className="space-y-20 sm:space-y-28">
          {ARCHITECTURE_SYSTEMS.map((sys, sysIdx) => {
            const summaryFromLeft = sysIdx % 2 === 0
            const diagramId = DIAGRAM_IDS[sys.id]

            return (
              <div key={sys.id} className="space-y-6 sm:space-y-8">
                <Reveal direction={summaryFromLeft ? 'left' : 'right'}>
                  <GlassSurface
                    material="smoked"
                    borderBeam={sysIdx === 0}
                    className="rounded-3xl p-6 sm:p-8 lg:p-10 grid lg:grid-cols-12 gap-8 items-center"
                  >
                    <div className="lg:col-span-6 space-y-3 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider text-t-muted">
                        <span className="rounded-full bg-t-chip border border-t-subtle px-3 py-1 text-t-ice font-semibold">
                          System 0{sysIdx + 1}
                        </span>
                        <span>{sys.period}</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-t-primary tracking-tight">
                        {sys.title}
                      </h3>
                      <p className="text-sm sm:text-base text-t-secondary leading-relaxed">
                        {sys.summary}
                      </p>
                      <div className="pt-2 inline-flex items-center gap-2 font-mono text-xs text-t-muted">
                        <span>4-Layer Architecture</span>
                        <ArrowRight className="w-3.5 h-3.5 text-t-ice" />
                      </div>
                    </div>

                    <div className="lg:col-span-6 min-w-0">
                      {diagramId && <ProjectVisual projectId={diagramId} compact />}
                    </div>
                  </GlassSurface>
                </Reveal>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
                  {sys.layers.map((layer, idx) => {
                    const Icon = STAGE_ICONS[idx % STAGE_ICONS.length]
                    const enterFrom = idx < 2 ? 'left' : 'right'

                    return (
                      <Reveal key={`${sys.id}-${layer.stage}`} direction={enterFrom} className="min-w-0">
                        <TiltCard maxTilt={4} glowColor="rgba(99, 216, 232, 0.12)" className="rounded-2xl h-full">
                          <div className="editorial-card rounded-2xl p-6 h-full flex flex-col justify-between space-y-4">
                            <div className="space-y-3">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-[11px] uppercase tracking-wider text-t-muted">
                                  {layer.stage}
                                </span>
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-t-chip border border-t-subtle text-t-ice">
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
                            <div className="h-px w-full bg-gradient-to-r from-white/15 to-transparent" />
                          </div>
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
