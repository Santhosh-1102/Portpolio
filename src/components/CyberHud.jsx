import { useEffect, useState } from 'react'
import { Aperture } from 'lucide-react'
import { GlassSurface } from '../glass'

export default function CyberHud({ activeSection }) {
  const [scrollPct, setScrollPct] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const pct = docHeight > 0 ? Math.round((window.scrollY / docHeight) * 100) : 0
      setScrollPct(Math.min(100, Math.max(0, pct)))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed bottom-4 left-4 z-40 hidden sm:block">
      <GlassSurface
        material="crystal"
        className="flex items-center gap-2.5 rounded-2xl px-3.5 py-2"
      >
        <div className="flex items-end gap-0.5 h-4 px-0.5" aria-hidden="true">
          {[0, 120, 240, 80].map((delay, i) => (
            <span
              key={i}
              style={{
                animation: `eq-dance ${0.7 + i * 0.14}s ease-in-out ${delay}ms infinite`,
              }}
              className="w-1 h-full rounded-full origin-bottom bg-t-primary/80"
            />
          ))}
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px] text-t-secondary border-l border-t-subtle pl-2.5">
          <Aperture className="w-3.5 h-3.5 text-t-primary" />
          <span className="uppercase text-t-muted">{activeSection}</span>
          <span className="hidden lg:inline text-t-muted">|</span>
          <span className="hidden lg:inline text-[10px] text-t-muted">OPTICS: GLSL 3.0</span>
          <span className="text-t-muted">|</span>
          <span className="text-t-primary font-semibold">{scrollPct}%</span>
        </div>
      </GlassSurface>
    </div>
  )
}
