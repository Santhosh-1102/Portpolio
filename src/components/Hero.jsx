import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Layers,
  Linkedin,
  Mail,
  Play,
  Terminal,
  X,
} from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { GlassSurface } from '../glass'
import ScrambleText from './ScrambleText'
import MagneticWrap from './MagneticWrap'
import { gsap } from '../lib/gsap'
import { sounds } from '../lib/audio'

const CODE_TABS = [
  {
    id: 'profile',
    filename: 'Developer.java',
    lines: [
      { num: '01', content: 'public record Developer(String name, String role) {', color: 'text-zinc-400' },
      { num: '02', content: `  static final String NAME = "${PROFILE.name}";`, color: 'text-white' },
      { num: '03', content: '  static final String CORE = "Java 21 • Spring Boot 3";', color: 'text-zinc-200' },
      { num: '04', content: '  static final String[] DATA = {"PostgreSQL", "pgvector", "Redis"};', color: 'text-zinc-300' },
      { num: '05', content: '  static final String[] AI = {"Gemini API", "Spring AI", "RAG"};', color: 'text-zinc-200' },
      { num: '06', content: '  static final String[] OPS = {"Docker", "JUnit 5", "Render CI/CD"};', color: 'text-zinc-300' },
      { num: '07', content: '}', color: 'text-zinc-400' },
    ],
  },
  {
    id: 'shipped',
    filename: 'repos.log',
    lines: [
      { num: '01', content: '[✓] IntelliDesk — Spring Boot 3 + RAG + Gemini AI', color: 'text-white' },
      { num: '02', content: '[✓] LibraryHub — Spring MVC + Security 6 + Render', color: 'text-zinc-200' },
      { num: '03', content: '[✓] food_delivery_microservices — Feign + 40+ Tests', color: 'text-zinc-300' },
      { num: '04', content: '[✓] BankingPortal-Api — JWT + MySQL + Postman', color: 'text-zinc-200' },
      { num: '05', content: '[✓] Movie-Booking-System — API Gateway + Registry', color: 'text-zinc-300' },
    ],
  },
]

const BOOT_SEQUENCE = [
  { num: '01', content: '$ mvn spring-boot:run -Dspring.profiles.active=prod', color: 'text-zinc-300' },
  { num: '02', content: ':: Spring Boot :: (v3.3.5) | Java 21 LTS', color: 'text-white' },
  { num: '03', content: '[INFO] PostgreSQL 16 + pgvector HNSW index ready', color: 'text-zinc-200' },
  { num: '04', content: '[INFO] Redis 7 TTL OTP cache connected (:6379)', color: 'text-zinc-300' },
  { num: '05', content: '[INFO] Spring Security 6 JWT filter chain active', color: 'text-zinc-200' },
  { num: '06', content: '[READY] Portfolio API online in 1.18s — 200 OK', color: 'text-emerald-400' },
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [copied, setCopied] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('profile')
  const [booting, setBooting] = useState(false)
  const [bootStep, setBootStep] = useState(0)

  const sectionRef = useRef(null)
  const leftRef = useRef(null)
  const rightRef = useRef(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length)
    }, 3200)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      if (leftRef.current) {
        gsap.to(leftRef.current, {
          x: -140,
          opacity: 0.08,
          scale: 0.95,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        })
      }
      if (rightRef.current) {
        gsap.to(rightRef.current, {
          x: 110,
          opacity: 0.92,
          ease: 'liquidGlass',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!booting) return
    if (bootStep >= BOOT_SEQUENCE.length) return
    const timer = setTimeout(() => {
      setBootStep((prev) => prev + 1)
    }, 240)
    return () => clearTimeout(timer)
  }, [booting, bootStep])

  const triggerBoot = () => {
    sounds.click()
    setActiveTab('boot')
    setBootStep(1)
    setBooting(true)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      sounds.success()
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const currentLines =
    activeTab === 'boot'
      ? BOOT_SEQUENCE.slice(0, bootStep)
      : (CODE_TABS.find((t) => t.id === activeTab) || CODE_TABS[0]).lines

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center pt-28 pb-24 px-4 sm:px-6 overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-6xl w-full grid lg:grid-cols-12 gap-8 items-end">
        {/* Left Editorial Column */}
        <div ref={leftRef} className="lg:col-span-8 space-y-8 animate-fade-up will-change-transform">
          <div className="flex flex-wrap items-center gap-3">
            <GlassSurface
              material="crystal"
              className="inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-mono text-t-secondary"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{PROFILE.availability}</span>
            </GlassSurface>
            <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-t-muted">
              // {PROFILE.location}
            </span>
          </div>

          <div className="space-y-4">
            <div className="font-mono text-xs sm:text-sm uppercase tracking-[0.28em] text-t-muted font-semibold">
              <ScrambleText text={`SANTHOSH N — ${PROFILE.handle}`} />
            </div>

            <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-bold tracking-[-0.035em] leading-[0.95] text-t-primary">
              Architecting{' '}
              <span className="text-glass-gradient animate-gradient-text">
                resilient
              </span>
              <br />
              Java &amp; AI systems.
            </h1>

            <div className="flex items-center gap-3 text-lg sm:text-2xl font-medium text-t-secondary pt-1">
              <span className="font-mono text-t-muted">&gt;_</span>
              <ScrambleText
                key={roleIndex}
                text={PROFILE.roles[roleIndex]}
                className="text-t-primary font-display font-semibold"
              />
            </div>
          </div>

          <p className="max-w-xl text-base sm:text-lg text-t-secondary leading-relaxed">
            {PROFILE.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <MagneticWrap strength={0.3}>
              <a
                href="#projects"
                data-cursor="EXPLORE"
                className="btn-shine group inline-flex items-center gap-2.5 rounded-full bg-t-primary text-t-page px-7 py-4 text-sm font-semibold shadow-2xl transition-all duration-300 hover:scale-[1.04]"
              >
                <span>Selected Works</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticWrap>

            <MagneticWrap strength={0.22}>
              <button
                type="button"
                onClick={copyEmail}
                data-cursor="COPY"
                className="cursor-pointer focus:outline-none"
              >
                <GlassSurface
                  material="crystal"
                  sweep
                  className="btn-shine inline-flex items-center gap-2 rounded-full px-6 py-4 text-sm font-medium text-t-primary transition-transform duration-200 hover:scale-[1.02]"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-500" />
                      <span className="text-emerald-500 font-semibold">Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-t-muted" />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </GlassSurface>
              </button>
            </MagneticWrap>

            <MagneticWrap strength={0.22}>
              <button
                type="button"
                onClick={() => {
                  sounds.click()
                  setDrawerOpen(true)
                }}
                data-cursor="CODE"
                className="cursor-pointer focus:outline-none"
              >
                <GlassSurface
                  material="optical"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-4 text-sm font-mono text-t-primary transition-transform duration-200 hover:scale-[1.02]"
                >
                  <Code2 className="w-4 h-4" />
                  <span>Developer.java</span>
                </GlassSurface>
              </button>
            </MagneticWrap>
          </div>
        </div>

        {/* Right Liquid Glass Stack Telemetry Card */}
        <div
          ref={rightRef}
          className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end gap-4 animate-fade-up will-change-transform"
          style={{ animationDelay: '160ms' }}
        >
          <GlassSurface
            material="liquid"
            sweep
            borderBeam
            className="w-full max-w-xs rounded-3xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-t-muted">
              <span className="inline-flex items-center gap-1.5 text-t-primary font-semibold">
                <Layers className="w-3.5 h-3.5" />
                Stack Telemetry
              </span>
              <span>2026</span>
            </div>

            <div className="space-y-2 font-mono text-xs">
              {[
                { k: 'CORE', v: 'Java 21 • Spring Boot 3' },
                { k: 'DATA', v: 'PostgreSQL 16 • pgvector' },
                { k: 'AI / RAG', v: 'Gemini API • Apache Tika' },
                { k: 'DEVOPS', v: 'Docker • JUnit 5 • Render' },
              ].map((row) => (
                <div
                  key={row.k}
                  className="flex items-center justify-between gap-3 py-1.5 border-b border-t-subtle last:border-b-0"
                >
                  <span className="text-t-muted">{row.k}</span>
                  <span className="text-t-primary font-medium text-right">{row.v}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.socials[0].url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="p-2 rounded-xl bg-t-chip border border-t-subtle text-t-secondary hover:text-t-primary hover:border-t-strong transition-all"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.socials[1].url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 rounded-xl bg-t-chip border border-t-subtle text-t-secondary hover:text-t-primary hover:border-t-strong transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email"
                  className="p-2 rounded-xl bg-t-chip border border-t-subtle text-t-secondary hover:text-t-primary hover:border-t-strong transition-all"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
              <span className="font-mono text-[11px] text-t-primary font-semibold">
                6 Public Repos
              </span>
            </div>
          </GlassSurface>
        </div>
      </div>

      {/* Scroll Hint */}
      <a
        href="#materials"
        aria-label="Scroll to Optical Material System"
        className="hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 items-center gap-2 text-[11px] font-mono uppercase tracking-[0.25em] text-t-muted hover:text-t-primary transition-colors"
      >
        <span>Scroll to explore</span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
      </a>

      {/* Interactive Developer.java & Spring Boot Runner Modal Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Developer.java Console"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.93, y: 16 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="border-beam-card w-full max-w-2xl rounded-3xl bg-[#09090c] border border-white/15 shadow-2xl overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-white/10 bg-white/[0.03]">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-zinc-600" />
                  <span className="h-3 w-3 rounded-full bg-zinc-500" />
                  <span className="h-3 w-3 rounded-full bg-zinc-300" />
                </div>

                <div className="flex items-center gap-1.5">
                  {CODE_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setBooting(false)
                        setActiveTab(tab.id)
                      }}
                      className={`px-3 py-1 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                        activeTab === tab.id
                          ? 'bg-white text-zinc-950 font-semibold'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {tab.filename}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={triggerBoot}
                    className="inline-flex items-center gap-1 rounded-lg bg-white/10 border border-white/25 px-3 py-1 text-xs font-mono text-white hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Run</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close code console"
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 font-mono text-xs sm:text-sm space-y-2.5 min-h-[260px]">
                {currentLines.map((line) => (
                  <div
                    key={`${activeTab}-${line.num}`}
                    className="flex items-start gap-4 animate-fade-up"
                  >
                    <span className="select-none text-zinc-600">{line.num}</span>
                    <span className={`${line.color} break-words`}>{line.content}</span>
                  </div>
                ))}
                {activeTab === 'boot' && bootStep >= BOOT_SEQUENCE.length && (
                  <div className="pt-2 flex items-center gap-2 text-xs text-emerald-400 animate-pulse">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Listening on :8080 — Ready for requests</span>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
