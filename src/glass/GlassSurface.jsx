import { useMemo, useRef } from 'react'
import { resolveGlassMaterial } from './materials'

/**
 * Reusable Physical Optical Glass Component
 * Rock-solid GPU-composited multi-layer optical glass that never tears or drops
 * backdrop blur during smooth Lenis/GSAP transforms across Chromium, Safari, and Firefox.
 */
export default function GlassSurface({
  as: Component = 'div',
  material = 'frosted',
  blur,
  saturate,
  contrast,
  dispersion,
  tint,
  interactive = true,
  sweep = false,
  borderBeam = false,
  className = '',
  style = {},
  onPointerMove,
  children,
  ...rest
}) {
  const hostRef = useRef(null)
  const specularRef = useRef(null)
  const rimRef = useRef(null)

  const mat = useMemo(
    () =>
      resolveGlassMaterial(material, {
        ...(blur !== undefined ? { blur } : {}),
        ...(saturate !== undefined ? { saturate } : {}),
        ...(contrast !== undefined ? { contrast } : {}),
        ...(dispersion !== undefined ? { dispersion } : {}),
      }),
    [material, blur, saturate, contrast, dispersion],
  )

  const handlePointerMove = (e) => {
    if (interactive && hostRef.current) {
      const rect = hostRef.current.getBoundingClientRect()
      const xPct = (((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100).toFixed(1)
      const yPct = (((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100).toFixed(1)

      if (specularRef.current) {
        specularRef.current.style.background = `radial-gradient(520px circle at ${xPct}% ${yPct}%, rgba(255,255,255,${
          0.18 * mat.specularIntensity
        }) 0%, rgba(255,255,255,${0.05 * mat.specularIntensity}) 26%, transparent 64%)`
        specularRef.current.style.opacity = '1'
      }
      if (rimRef.current) {
        const angle = Math.round(
          (Math.atan2(e.clientY - (rect.top + rect.height / 2), e.clientX - (rect.left + rect.width / 2)) *
            180) /
            Math.PI +
            90,
        )
        rimRef.current.style.setProperty('--fresnel-angle', `${angle}deg`)
      }
    }
    if (onPointerMove) onPointerMove(e)
  }

  const handlePointerLeave = () => {
    if (specularRef.current) {
      specularRef.current.style.opacity = '0'
    }
  }

  const filterChain = `blur(${mat.blur}px) saturate(${mat.saturate}%) contrast(${mat.contrast}%)`

  return (
    <Component
      ref={hostRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-glass-material={mat.id}
      className={`glass-surface relative overflow-hidden isolate ${
        borderBeam ? 'border-beam-card' : ''
      } ${className}`}
      style={{
        '--gs-blur': `${mat.blur}px`,
        '--gs-tint-dark': tint || mat.tintDark,
        '--gs-tint-light': tint || mat.tintLight,
        '--gs-shadow-dark': mat.shadowDark,
        '--gs-shadow-light': mat.shadowLight,
        '--gs-fresnel-opacity': mat.fresnelOpacity,
        backdropFilter: filterChain,
        WebkitBackdropFilter: filterChain,
        ...style,
      }}
      {...rest}
    >
      {/* Layer 1: Fresnel Specular Catchlight Edge Ring (1px physical beveled edge reflection) */}
      <span
        ref={rimRef}
        data-glass-layer="true"
        aria-hidden="true"
        className="glass-layer glass-fresnel-rim pointer-events-none absolute inset-0 rounded-[inherit]"
      />

      {/* Layer 2: Internal Reflection Lip + Chromatic Dispersion Rim */}
      {mat.dispersion >= 1.5 && (
        <span
          data-glass-layer="true"
          aria-hidden="true"
          className="glass-layer glass-dispersion-rim pointer-events-none absolute inset-[1px] rounded-[inherit]"
        />
      )}

      {/* Layer 3: Mouse-Responsive Directional Studio Specular Highlight */}
      {interactive && (
        <span
          ref={specularRef}
          data-glass-layer="true"
          aria-hidden="true"
          className="glass-layer pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 mix-blend-screen"
        />
      )}

      {/* Layer 4: Subtle Studio Light Sweep */}
      {sweep && (
        <span
          data-glass-layer="true"
          aria-hidden="true"
          className="glass-layer glass-light-sweep pointer-events-none absolute inset-0 rounded-[inherit]"
        />
      )}

      {children}
    </Component>
  )
}
