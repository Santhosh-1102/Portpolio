import { useState } from 'react'
import {
  Briefcase,
  ChevronDown,
  Cpu,
  GraduationCap,
  Layers,
  MapPin,
  Sparkles,
} from 'lucide-react'
import { EXPERIENCE, SKILL_GROUPS } from '../data/portfolioData'
import { GlassSurface } from '../glass'
import { Reveal } from './Reveal'
import TiltCard from './TiltCard'

const NODE_ANGLES = [-90, -18, 54, 126, 198]

function formatNodeShortLabel(name) {
  if (name.startsWith('Git,')) return 'Git & Tools'
  if (name.startsWith('Spring Boot')) return 'Spring Boot'
  if (name.startsWith('Spring Security')) return 'Security 6'
  return name.split(/[\s,(]+/)[0]
}

export default function SkillsExperience() {
  const [activeSkillTab, setActiveSkillTab] = useState(0)
  const [selectedSkillIdx, setSelectedSkillIdx] = useState(0)
  const [expandedIndex, setExpandedIndex] = useState(0)

  const currentSkillGroup = SKILL_GROUPS[activeSkillTab]
  const activeSkill = currentSkillGroup.skills[selectedSkillIdx] || currentSkillGroup.skills[0]

  const handleTabChange = (idx) => {
    setActiveSkillTab(idx)
    setSelectedSkillIdx(0)
  }

  const orbitRadius = 92
  const selectedAngleRad = (NODE_ANGLES[selectedSkillIdx % NODE_ANGLES.length] * Math.PI) / 180
  const lineEndX = 160 + Math.cos(selectedAngleRad) * orbitRadius
  const lineEndY = 144 + Math.sin(selectedAngleRad) * orbitRadius

  return (
    <section id="experience" className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-x-clip">
      <div className="mx-auto max-w-6xl">
        <Reveal direction="left">
          <div className="max-w-2xl mb-14">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-t-muted font-semibold mb-3">
              04 · Skills &amp; Experience
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-t-primary tracking-tight">
              Technical skills and{' '}
              <span className="text-glass-gradient">
                practical experience.
              </span>
            </h2>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Sticky Interactive Skills Panel */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-24 min-w-0" direction="left">
            <TiltCard maxTilt={4} glowColor="rgba(255, 255, 255, 0.16)" className="rounded-3xl">
              <GlassSurface material="liquid" borderBeam sweep className="rounded-3xl p-5 sm:p-6 space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-t-chip border border-t-subtle text-t-primary">
                      <Cpu className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-bold text-t-primary">Core Skills</h3>
                      <p className="text-[11px] font-mono text-t-muted truncate">
                        Select any skill to inspect details
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-t-chip p-1 border border-t-subtle">
                  {SKILL_GROUPS.map((group, idx) => (
                    <button
                      key={group.category}
                      type="button"
                      onClick={() => handleTabChange(idx)}
                      className={`px-2 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer truncate ${
                        activeSkillTab === idx
                          ? 'bg-t-primary text-t-page shadow-sm font-semibold'
                          : 'text-t-secondary hover:text-t-primary'
                      }`}
                    >
                      {group.shortLabel}
                    </button>
                  ))}
                </div>

                <div className="relative mx-auto h-64 sm:h-72 w-full max-w-[290px] sm:max-w-[320px] flex items-center justify-center">
                  <svg
                    viewBox="0 0 320 288"
                    className="pointer-events-none absolute inset-0 w-full h-full"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="constellationBeam" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.55" />
                        <stop offset="100%" stopColor="#383e4e" stopOpacity="0.9" />
                      </linearGradient>
                    </defs>
                    <line
                      x1="160"
                      y1="144"
                      x2={lineEndX}
                      y2={lineEndY}
                      stroke="url(#constellationBeam)"
                      strokeWidth="1.75"
                      strokeDasharray="4 4"
                    />
                  </svg>

                  <div className="pointer-events-none absolute h-48 w-48 sm:h-52 sm:w-52 rounded-full border border-zinc-400/30 animate-orbit" />
                  <div className="pointer-events-none absolute h-36 w-36 sm:h-40 sm:w-40 rounded-full border border-dashed border-zinc-500/35 animate-orbit-reverse" />

                  <div className="relative z-10 flex h-20 w-20 flex-col items-center justify-center rounded-full bg-t-primary p-[1.5px] shadow-md">
                    <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-t-surface">
                      <Layers className="w-4 h-4 text-t-primary mb-0.5" />
                      <span className="font-mono text-[10px] font-bold tracking-wider text-t-primary">
                        {currentSkillGroup.coreLabel}
                      </span>
                    </div>
                  </div>

                  {currentSkillGroup.skills.map((skill, idx) => {
                    const angleRad = (NODE_ANGLES[idx % NODE_ANGLES.length] * Math.PI) / 180
                    const x = Math.cos(angleRad) * orbitRadius
                    const y = Math.sin(angleRad) * orbitRadius
                    const isSelected = selectedSkillIdx === idx
                    const shortName = formatNodeShortLabel(skill.name)

                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => setSelectedSkillIdx(idx)}
                        onMouseEnter={() => setSelectedSkillIdx(idx)}
                        style={{ transform: `translate(${x}px, ${y}px)` }}
                        className={`absolute z-20 px-2.5 py-1.5 rounded-xl font-mono text-[11px] font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-t-primary text-t-page scale-105 shadow-md'
                            : 'glass-panel text-t-primary border-t-subtle hover:border-t-strong hover:scale-105'
                        }`}
                      >
                        {shortName}
                      </button>
                    )
                  })}
                </div>

                <div
                  key={`${activeSkillTab}-${activeSkill.name}`}
                  className="rounded-2xl bg-t-chip border border-t-subtle p-4 space-y-2.5 animate-fade-up"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-bold text-t-primary">
                      {activeSkill.name}
                    </span>
                    <span className="rounded-full bg-t-primary text-t-page px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider shrink-0">
                      {activeSkill.badge}
                    </span>
                  </div>
                  <p className="text-xs text-t-secondary leading-relaxed">{activeSkill.details}</p>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-t-muted mr-1">
                      Used in:
                    </span>
                    {activeSkill.usedIn.map((proj) => (
                      <span
                        key={proj}
                        className="inline-flex items-center gap-1 rounded-md bg-t-input border border-t-subtle px-2 py-0.5 font-mono text-[10px] text-t-primary font-semibold"
                      >
                        <Sparkles className="w-2.5 h-2.5" />
                        {proj}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {currentSkillGroup.skills.map((skill, idx) => (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => setSelectedSkillIdx(idx)}
                      className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition-all cursor-pointer ${
                        selectedSkillIdx === idx
                          ? 'bg-t-primary text-t-page font-semibold'
                          : 'bg-t-chip text-t-muted border border-t-subtle hover:text-t-primary hover:border-t-strong'
                      }`}
                    >
                      {skill.name}
                    </button>
                  ))}
                </div>
              </GlassSurface>
            </TiltCard>
          </Reveal>

          {/* Right: Experience & Education Timeline */}
          <div className="lg:col-span-7 min-w-0 relative pl-6 sm:pl-8 space-y-5">
            <div className="absolute left-2 sm:left-3 top-2 bottom-2 w-0.5 bg-gradient-to-b from-t-primary via-t-muted to-transparent rounded-full overflow-hidden">
              <div className="animate-timeline-pulse absolute left-0 right-0 h-20 bg-gradient-to-b from-transparent via-white to-transparent" />
            </div>

            {EXPERIENCE.map((item, idx) => {
              const isExpanded = expandedIndex === idx
              const isEducation = item.type === 'Education'
              return (
                <Reveal
                  key={`${item.company}-${item.period}`}
                  direction={idx % 2 === 0 ? 'right' : 'left'}
                  className="min-w-0"
                >
                  <div className="relative">
                    <span
                      style={{ boxShadow: '0 0 0 4px var(--bg-page)' }}
                      className={`absolute -left-[22px] sm:-left-[26px] top-6 flex h-4 w-4 items-center justify-center rounded-full transition-transform duration-300 ${
                        isExpanded
                          ? 'scale-125 bg-t-primary shadow-md'
                          : 'bg-t-muted border border-t-strong'
                      }`}
                    />

                    <GlassSurface
                      material={isExpanded ? 'frosted' : 'satin'}
                      onClick={() => setExpandedIndex(isExpanded ? -1 : idx)}
                      className="rounded-2xl p-5 sm:p-6 transition-transform duration-300 cursor-pointer hover:-translate-y-0.5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-t-primary font-semibold mb-1">
                            {isEducation ? (
                              <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                            ) : (
                              <Briefcase className="w-3.5 h-3.5 shrink-0" />
                            )}
                            <span>{item.period}</span>
                            <span className="text-t-muted">•</span>
                            <span className="text-t-muted">{item.type}</span>
                          </div>
                          <h3 className="font-display text-lg sm:text-xl font-bold text-t-primary">
                            {item.role}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 text-sm text-t-secondary mt-0.5">
                            <span className="font-semibold text-t-primary">{item.company}</span>
                            <span className="text-t-muted">•</span>
                            <span className="inline-flex items-center gap-1 text-xs text-t-muted">
                              <MapPin className="w-3 h-3 shrink-0" />
                              {item.location}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
                          aria-expanded={isExpanded}
                          className="p-1.5 rounded-lg bg-t-chip text-t-secondary hover:text-t-primary cursor-pointer shrink-0"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-300 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>

                      <p className="mt-3 text-sm text-t-secondary leading-relaxed">
                        {item.summary}
                      </p>

                      {isExpanded && (
                        <div className="mt-4 pt-4 border-t border-t-subtle space-y-3 animate-fade-up">
                          <ul className="space-y-2">
                            {item.highlights.map((highlight) => (
                              <li
                                key={highlight}
                                className="flex items-start gap-2.5 text-sm text-t-secondary"
                              >
                                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-t-primary shrink-0" />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {item.tech.map((t) => (
                              <span
                                key={t}
                                className="rounded-md bg-t-chip border border-t-subtle px-2.5 py-0.5 font-mono text-[11px] text-t-secondary"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </GlassSurface>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
