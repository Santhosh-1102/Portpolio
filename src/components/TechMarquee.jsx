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
  return (
    <section
      aria-label="Core Technologies"
      className="relative py-12 overflow-x-clip border-y border-t-subtle bg-t-chip/40 [contain:layout_paint]"
    >
      <div className="space-y-4">
        <div className="flex w-max items-center gap-6 whitespace-nowrap animate-marquee-left hover:[animation-play-state:paused]">
          {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
            <span
              key={`r1-${idx}`}
              className="inline-flex items-center gap-5 font-display text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-t-primary"
            >
              <span>{item}</span>
              <span className="h-2 w-2 rounded-full bg-t-muted" />
            </span>
          ))}
        </div>

        <div className="flex w-max items-center gap-6 whitespace-nowrap animate-marquee-right hover:[animation-play-state:paused]">
          {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
            <span
              key={`r2-${idx}`}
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
