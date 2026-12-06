import { Layers, ShieldCheck, Sparkles, Zap } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { GlassSurface } from '../glass'
import TiltCard from './TiltCard'
import { CountUp, Reveal } from './Reveal'
import ScrambleText from './ScrambleText'

const ICON_MAP = {
  Zap,
  Layers,
  Sparkles,
  ShieldCheck,
}

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36 px-4 sm:px-6 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <Reveal direction="left">
          <div className="max-w-2xl mb-14">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.22em] text-t-muted font-semibold mb-3">
              <ScrambleText text="02 // About Me" />
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-t-primary tracking-tight">
              Engineering clarity out of{' '}
              <span className="text-glass-gradient">
                complex systems.
              </span>
            </h2>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 items-start mb-12">
          <Reveal className="lg:col-span-7" direction="left">
            <TiltCard maxTilt={3} glowColor="rgba(255, 255, 255, 0.14)" className="rounded-3xl">
              <GlassSurface material="frosted" sweep className="rounded-3xl p-6 sm:p-8 space-y-5">
                {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-t-secondary leading-relaxed text-base sm:text-lg">
                    {paragraph}
                  </p>
                ))}
                <div className="pt-2 flex flex-wrap gap-2">
                  {[
                    'Java 21 & Spring Boot 3',
                    'Microservices & Feign',
                    'PostgreSQL & pgvector',
                    'RAG & Gemini AI',
                    'Docker & Render CI/CD',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-t-chip border border-t-subtle px-3.5 py-1 text-xs font-medium text-t-secondary hover:border-t-strong hover:text-t-primary transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </GlassSurface>
            </TiltCard>
          </Reveal>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {PROFILE.stats.map((stat) => (
              <Reveal key={stat.label} direction="right">
                <TiltCard
                  maxTilt={10}
                  glowColor="rgba(255, 255, 255, 0.18)"
                  className="rounded-2xl h-full"
                >
                  <GlassSurface material="crystal" className="group rounded-2xl p-5 sm:p-6 h-full">
                    <div className="font-display text-3xl sm:text-4xl font-bold text-t-primary">
                      <CountUp value={stat.value} />
                    </div>
                    <div className="mt-2 text-xs sm:text-sm text-t-muted font-medium">
                      {stat.label}
                    </div>
                  </GlassSurface>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROFILE.pillars.map((pillar, idx) => {
            const Icon = ICON_MAP[pillar.icon] || Sparkles
            const dir = idx < 2 ? 'left' : 'right'
            const mat = idx === 0 ? 'satin' : idx === 1 ? 'smoked' : idx === 2 ? 'liquid' : 'frosted'
            return (
              <Reveal key={pillar.title} direction={dir}>
                <TiltCard
                  maxTilt={9}
                  glowColor="rgba(255, 255, 255, 0.16)"
                  className="rounded-2xl h-full"
                >
                  <GlassSurface
                    material={mat}
                    className="group rounded-2xl p-6 h-full"
                  >
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-t-chip border border-t-subtle text-t-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-t-primary mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-t-muted leading-relaxed">{pillar.description}</p>
                  </GlassSurface>
                </TiltCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
