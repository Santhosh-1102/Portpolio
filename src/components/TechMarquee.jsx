import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

const ROW_ONE = [
  'JAVA 21 LTS',
  'SPRING BOOT 3',
  'SPRING SECURITY 6',
  'MICROSERVICES',
  'POSTGRESQL 16',
  'PGVECTOR HNSW',
]

const ROW_TWO = [
  'GEMINI API',
  'HYBRID RAG',
  'APACHE TIKA',
  'FEIGN CLIENT',
  'DOCKER MULTI-STAGE',
  'JUNIT 5 & SELENIUM',
]

export default function TechMarquee() {
  const wrapRef = useRef(null)
  const row1Ref = useRef(null)
  const row2Ref = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        row1Ref.current,
        { xPercent: -28 },
        {
          xPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        },
      )

      gsap.fromTo(
        row2Ref.current,
        { xPercent: 8 },
        {
          xPercent: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        },
      )
    }, wrapRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={wrapRef}
      aria-label="Kinetic Tech Stack"
      className="relative py-14 overflow-hidden border-y border-t-subtle bg-t-chip/40"
    >
      <div className="space-y-4">
        <div
          ref={row1Ref}
          className="flex items-center gap-6 whitespace-nowrap will-change-transform"
        >
          {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
            <span
              key={`k1-${idx}`}
              className="inline-flex items-center gap-5 font-display text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-t-primary"
            >
              <span>{item}</span>
              <span className="h-2 w-2 rounded-full bg-t-muted" />
            </span>
          ))}
        </div>

        <div
          ref={row2Ref}
          className="flex items-center gap-6 whitespace-nowrap will-change-transform"
        >
          {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
            <span
              key={`k2-${idx}`}
              className="inline-flex items-center gap-5 font-display text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-t-muted"
            >
              <span>{item}</span>
              <span className="h-2 w-2 rounded-full bg-t-primary/40" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
