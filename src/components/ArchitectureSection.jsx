import { useState } from 'react'
import { Cpu, Layers, Server, ShieldCheck } from 'lucide-react'
import { ARCHITECTURE_SYSTEMS } from '../data/portfolioData'
import { GlassSurface } from '../glass'
import ProjectVisual from './ProjectVisual'
import { Reveal } from './Reveal'
import { sounds } from '../lib/audio'

const STAGE_ICONS = [ShieldCheck, Server, Cpu, Layers]
const DIAGRAM_IDS = {
  'intellidesk-arch': 'intellidesk',
  'delivery-arch': 'delivery-microservices',
  'library-arch': 'libraryhub',
  'manufacturing-arch': 'manufacturing-analytics',
}
const TAB_LABELS = {
  'intellidesk-arch': 'IntelliDesk AI',
  'delivery-arch': 'Delivery Backend',
  'library-arch': 'LibraryHub',
  'manufacturing-arch': 'Manufacturing BI',
}

export default function ArchitectureSection() {
  const [selectedIdx, setSelectedIdx] = useState(0)
  const activeSystem = ARCHITECTURE_SYSTEMS[selectedIdx]
  const diagramId = DIAGRAM_IDS[activeSystem.id]

  return (
    <section id="architecture" className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-x-clip">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <Reveal direction="left" className="max-w-2xl">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-t-ice font-semibold mb-2">
              02 · System Design
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-t-primary tracking-tight">
              Backend architecture{' '}
              <span className="text-glass-gradient">under the hood.</span>
            </h2>
          </Reveal>

          <Reveal direction="right">
            <GlassSurface
              material="crystal"
              role="tablist"
              aria-label="Select system architecture"
              className="flex flex-wrap gap-1.5 rounded-2xl p-1.5"
            >
              {ARCHITECTURE_SYSTEMS.map((sys, idx) => {
                const active = selectedIdx === idx
                return (
                  <button
                    key={sys.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      sounds.click()
                      setSelectedIdx(idx)
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-t-primary text-t-page shadow-md font-semibold'
                        : 'text-t-secondary hover:text-t-primary hover:bg-t-chip'
                    }`}
                  >
                    {TAB_LABELS[sys.id] || sys.title.split(' ')[0]}
                  </button>
                )
              })}
            </GlassSurface>
          </Reveal>
        </div>

        <GlassSurface
          material="smoked"
          borderBeam
          className="rounded-3xl p-5 sm:p-8 grid lg:grid-cols-12 gap-6 lg:gap-8 items-center"
        >
          <div className="lg:col-span-5 space-y-3 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-t-muted">
              <span className="rounded-full bg-t-chip border border-t-subtle px-2.5 py-0.5 text-t-ice font-semibold">
                {activeSystem.period}
              </span>
              <span>4-Layer Flow</span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-t-primary">
              {activeSystem.title}
            </h3>
            <p className="text-sm text-t-secondary leading-relaxed">
              {activeSystem.summary}
            </p>
          </div>

          <div className="lg:col-span-7 min-w-0">
            {diagramId && <ProjectVisual projectId={diagramId} compact />}
          </div>
        </GlassSurface>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {activeSystem.layers.map((layer, idx) => {
            const Icon = STAGE_ICONS[idx % STAGE_ICONS.length]
            return (
              <div
                key={`${activeSystem.id}-${layer.stage}`}
                className="editorial-card rounded-2xl p-5 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-t-muted">
                      {layer.stage}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-t-chip border border-t-subtle text-t-ice">
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <h4 className="font-display text-sm sm:text-base font-bold text-t-primary">
                    {layer.tech}
                  </h4>
                  <p className="text-xs text-t-secondary leading-relaxed">
                    {layer.detail}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
