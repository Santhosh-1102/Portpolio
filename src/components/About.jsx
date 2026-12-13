import { Layers, ShieldCheck, Sparkles, Zap } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { GlassSurface } from '../glass'
import TiltCard from './TiltCard'
import { CountUp, Reveal } from './Reveal'

const ICON_MAP = {
  Zap,
  Layers,
  Sparkles,
  ShieldCheck,
}

export default function About() {
  return (
    <section id="about" className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-x-clip">
      <div className="mx-auto max-w-6xl space-y-8">
        <Reveal direction="left">
          <div className="max-w-2xl">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-t-ice font-semibold mb-2">
              01 · About Me
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-t-primary tracking-tight">
              Writing clean code and{' '}
              <span className="text-glass-gradient">dependable backends.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <Reveal className="lg:col-span-7 min-w-0" direction="left">
            <GlassSurface material="smoked" className="rounded-3xl p-6 sm:p-7 space-y-4">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-t-secondary leading-relaxed text-sm sm:text-base">
                  {paragraph}
                </p>
              ))}
              <div className="pt-1 flex flex-wrap gap-1.5">
                {[
                  'Java 21 & Spring Boot 3',
                  'Microservices & Feign',
                  'PostgreSQL & pgvector',
                  'RAG & Gemini AI',
                  'Docker & Render CI/CD',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-t-chip border border-t-subtle px-3 py-1 text-xs font-medium text-t-secondary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </GlassSurface>
          </Reveal>

          <div className="lg:col-span-5 min-w-0 grid grid-cols-2 gap-3.5">
            {PROFILE.stats.map((stat) => (
              <Reveal key={stat.label} direction="right" className="min-w-0">
                <TiltCard
                  maxTilt={5}
                  glowColor="rgba(99, 216, 232, 0.14)"
                  className="rounded-2xl h-full"
                >
                  <div className="editorial-card rounded-2xl p-4 sm:p-5 h-full">
                    <div className="font-display text-2xl sm:text-3xl font-bold text-t-primary">
                      <CountUp value={stat.value} />
                    </div>
                    <div className="mt-1.5 text-xs text-t-muted font-medium">
                      {stat.label}
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Compact 4-Strength Strip instead of 4 oversized mobile cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {PROFILE.pillars.map((pillar) => {
            const Icon = ICON_MAP[pillar.icon] || Sparkles
            return (
              <div key={pillar.title} className="editorial-card rounded-2xl p-4 sm:p-5 space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-t-chip border border-t-subtle text-t-ice">
                    <Icon className="w-4 h-4" />
                  </span>
                  <h3 className="font-display text-sm font-semibold text-t-primary">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-xs text-t-muted leading-relaxed line-clamp-3">
                  {pillar.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
