import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Aperture, Eye, Layers, Sparkles } from 'lucide-react'
import { GlassSurface, MATERIAL_LIST } from '../glass'
import { Reveal } from './Reveal'
import ScrambleText from './ScrambleText'
import { sounds } from '../lib/audio'

export default function GlassMaterialLab({ theme = 'light' }) {
  const [activeId, setActiveId] = useState('liquid')
  const [customBlur, setCustomBlur] = useState(null)
  const activeMat = MATERIAL_LIST.find((m) => m.id === activeId) || MATERIAL_LIST[1]
  const effectiveBlur = customBlur ?? activeMat.blur
  const isLight = theme === 'light'

  const handleSelect = (id) => {
    sounds.click()
    setActiveId(id)
    setCustomBlur(null)
  }

  return (
    <section id="materials" className="relative py-28 sm:py-36 px-4 sm:px-6 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <Reveal direction="left" className="max-w-2xl">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.24em] text-t-muted font-semibold mb-3">
              <ScrambleText text="01 // Optical Material System" />
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-t-primary tracking-tight">
              Physical glass surfaces with{' '}
              <span className="text-glass-gradient">
                real refraction.
              </span>
            </h2>
          </Reveal>

          <Reveal direction="right" className="max-w-md">
            <p className="text-sm sm:text-base text-t-secondary leading-relaxed">
              Six reusable optical materials engineered for deep obsidian and luminous alabaster
              studio lighting—featuring Fresnel edge catchlights, internal reflections, and live
              diffusion control.
            </p>
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Material Selector Grid */}
          <Reveal direction="left" className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3.5">
            {MATERIAL_LIST.map((mat) => {
              const selected = mat.id === activeId
              return (
                <button
                  key={mat.id}
                  type="button"
                  onClick={() => handleSelect(mat.id)}
                  onMouseEnter={() => sounds.hover()}
                  className="text-left focus:outline-none cursor-pointer group"
                >
                  <GlassSurface
                    material={mat.id}
                    sweep={selected}
                    className={`rounded-2xl p-4 h-full transition-transform duration-300 ${
                      selected
                        ? 'scale-[1.02] ring-1 ring-t-strong'
                        : 'hover:scale-[1.01] opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-t-muted">
                        IOR {mat.ior.toFixed(2)}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          selected ? 'bg-t-primary' : 'bg-t-muted/40'
                        }`}
                      />
                    </div>
                    <div className="font-display text-sm sm:text-base font-bold text-t-primary">
                      {mat.name}
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-t-muted">
                      Blur {mat.blur}px · Disp {mat.dispersion}
                    </div>
                  </GlassSurface>
                </button>
              )
            })}
          </Reveal>

          {/* Right: Live Optical Refraction Comparison Stage (Theme-Adaptive Studio Calibration Grid) */}
          <Reveal direction="right" className="lg:col-span-7">
            <div
              className={`relative rounded-3xl overflow-hidden border border-t-subtle p-6 sm:p-10 min-h-[380px] flex flex-col justify-between transition-colors duration-300 ${
                isLight ? 'bg-[#cdd5e2]' : 'bg-[#07080b]'
              }`}
            >
              {/* High-Contrast Architectural Calibration Pattern Behind the Live Glass */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage: isLight
                    ? `
                      radial-gradient(circle at 22% 30%, rgba(255,255,255,0.92) 0%, transparent 46%),
                      radial-gradient(circle at 78% 72%, rgba(15,23,42,0.22) 0%, transparent 48%),
                      linear-gradient(125deg, transparent 42%, rgba(255,255,255,0.72) 48%, rgba(15,23,42,0.12) 54%, transparent 60%),
                      repeating-linear-gradient(90deg, rgba(15,23,42,0.14) 0px, rgba(15,23,42,0.14) 1px, transparent 1px, transparent 36px)
                    `
                    : `
                      radial-gradient(circle at 22% 30%, rgba(255,255,255,0.34) 0%, transparent 45%),
                      radial-gradient(circle at 78% 72%, rgba(212,212,216,0.26) 0%, transparent 48%),
                      linear-gradient(125deg, transparent 42%, rgba(255,255,255,0.2) 48%, rgba(255,255,255,0.04) 54%, transparent 60%),
                      repeating-linear-gradient(90deg, rgba(255,255,255,0.12) 0px, rgba(255,255,255,0.12) 1px, transparent 1px, transparent 36px)
                    `,
                }}
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display text-6xl sm:text-8xl font-black tracking-tighter select-none ${
                  isLight ? 'text-slate-900/20' : 'text-white/20'
                }`}
              >
                OPTICS · {activeMat.ior.toFixed(2)}
              </div>

              {/* Floating Live Material Slab Over Calibration Pattern */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeMat.id}-${effectiveBlur}`}
                  initial={{ opacity: 0.72, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.72, scale: 0.99 }}
                  transition={{ duration: 0.22 }}
                  className="relative z-10 my-auto"
                >
                  <GlassSurface
                    material={activeMat.id}
                    blur={effectiveBlur}
                    sweep
                    borderBeam={activeMat.id === 'liquid' || activeMat.id === 'optical'}
                    className="rounded-3xl p-6 sm:p-8"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <div className="inline-flex items-center gap-2 rounded-full bg-t-chip border border-t-subtle px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-t-primary">
                        <Aperture className="w-3.5 h-3.5" />
                        <span>{activeMat.name}</span>
                      </div>
                      <span className="font-mono text-xs text-t-secondary">
                        n = {activeMat.ior.toFixed(2)} · σ = {effectiveBlur}px
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-t-primary mb-2">
                      Live Optical Specimen
                    </h3>
                    <p className="text-sm sm:text-base text-t-secondary leading-relaxed max-w-xl">
                      {activeMat.shortDesc} Inspect how edge catchlights, internal thickness, and
                      surface blur modulate contrast against the architectural calibration grid.
                    </p>

                    <div className="mt-6 pt-5 border-t border-t-subtle grid grid-cols-3 gap-4 text-xs font-mono">
                      <div>
                        <div className="text-t-muted flex items-center gap-1">
                          <Eye className="w-3 h-3" /> Diffusion
                        </div>
                        <div className="mt-1 text-t-primary font-semibold">{effectiveBlur}px Gaussian</div>
                      </div>
                      <div>
                        <div className="text-t-muted flex items-center gap-1">
                          <Sparkles className="w-3 h-3" /> Dispersion
                        </div>
                        <div className="mt-1 text-t-primary font-semibold">±{activeMat.dispersion} RGB</div>
                      </div>
                      <div>
                        <div className="text-t-muted flex items-center gap-1">
                          <Layers className="w-3 h-3" /> Specular
                        </div>
                        <div className="mt-1 text-t-primary font-semibold">
                          {Math.round(activeMat.specularIntensity * 100)}% Fresnel
                        </div>
                      </div>
                    </div>
                  </GlassSurface>
                </motion.div>
              </AnimatePresence>

              {/* Live Surface Diffusion Tuner */}
              <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl glass-panel px-4 py-3">
                <label
                  htmlFor="glass-blur-slider"
                  className="font-mono text-xs text-t-secondary flex items-center gap-2"
                >
                  <span>Surface Diffusion Blur</span>
                  <span className="text-t-primary font-semibold">{effectiveBlur}px</span>
                </label>
                <input
                  id="glass-blur-slider"
                  type="range"
                  min={0}
                  max={36}
                  value={effectiveBlur}
                  onChange={(e) => setCustomBlur(Number(e.target.value))}
                  className="w-44 sm:w-56 accent-current text-t-primary cursor-pointer"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
