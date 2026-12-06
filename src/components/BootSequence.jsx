import { useEffect, useState } from 'react'
import { Terminal } from 'lucide-react'

const BOOT_LOGS = [
  '[OK] INITIALIZING_JVM_21_RUNTIME...',
  '[OK] COMPILING_GLSL_ES3_OPTICAL_SHADERS...',
  '[OK] GENERATING_SDF_BEVEL_DISPLACEMENT...',
  '[OK] LAUNCHING_LIQUID_GLASS_PORTFOLIO...',
]

export default function BootSequence({ onComplete }) {
  const [step, setStep] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete()
      return
    }

    const t1 = setTimeout(() => setStep(1), 110)
    const t2 = setTimeout(() => setStep(2), 260)
    const t3 = setTimeout(() => setStep(3), 420)
    const t4 = setTimeout(() => setStep(4), 590)
    const tExit = setTimeout(() => setExiting(true), 780)
    const tDone = setTimeout(() => onComplete(), 1060)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
      clearTimeout(t4)
      clearTimeout(tExit)
      clearTimeout(tDone)
    }
  }, [onComplete])

  const progress = Math.min(100, step * 25)

  return (
    <div
      aria-hidden={exiting}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-t-page px-6 transition-all duration-500 ${
        exiting ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      <div className="relative w-full max-w-md rounded-3xl glass-panel border-beam-card p-7 space-y-6 text-center">
        <div className="relative mx-auto h-24 w-24 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-dashed border-zinc-400/50 animate-orbit" />
          <div className="absolute inset-2 rounded-full border border-zinc-500/40 animate-orbit-reverse" />
          <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-t-primary border border-t-subtle font-display text-xl font-bold text-t-page shadow-xl">
            SN
          </div>
        </div>

        <div>
          <div className="font-mono text-xs uppercase tracking-[0.25em] text-t-muted mb-1">
            System Boot // v2026.12
          </div>
          <div className="font-display text-xl font-bold text-t-primary">
            Santhosh N Portfolio
          </div>
        </div>

        <div className="space-y-2 text-left">
          <div className="h-1.5 w-full rounded-full bg-t-chip overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-zinc-400 via-white to-zinc-300 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="rounded-xl bg-t-surface border border-t-subtle p-3.5 font-mono text-[11px] space-y-1.5 min-h-[104px]">
            {BOOT_LOGS.slice(0, step).map((line) => (
              <div key={line} className="flex items-center gap-2 text-t-secondary animate-fade-up">
                <Terminal className="w-3 h-3 text-t-primary shrink-0" />
                <span className="truncate">{line}</span>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setExiting(true)
            setTimeout(onComplete, 220)
          }}
          className="text-xs font-mono text-t-muted hover:text-t-primary transition-colors cursor-pointer"
        >
          [ Skip Boot ]
        </button>
      </div>
    </div>
  )
}
