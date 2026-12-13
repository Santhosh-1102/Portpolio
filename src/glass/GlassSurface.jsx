import { useMemo, useRef } from 'react'
import { resolveGlassMaterial } from './materials'

/**
 * Reusable Glass Surface Component
 * Clean GPU-composited multi-layer glass panel with light specular rim and hover glare.
 */
export default function GlassSurface({
  as: Component = 'div',
  material = 'frosted',
  blur,
  saturate,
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

  const mat = useMemo(
    () =>
      resolveGlassMaterial(material, {
        ...(blur !== undefined ? { blur } : {}),
        ...(saturate !== undefined ? { saturate } : {}),
      }),
    [material, blur, saturate],
  )

  const handlePointerMove = (e) => {
    if (interactive && hostRef.current && specularRef.current) {
      const rect = hostRef.current.getBoundingClientRect()
      const xPct = (((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100).toFixed(1)
      const yPct = (((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100).toFixed(1)

      specularRef.current.style.background = `radial-gradient(460px circle at ${xPct}% ${yPct}%, rgba(255,255,255,${
        0.18 * mat.specularIntensity
      }) 0%, rgba(255,255,255,${0.05 * mat.specularIntensity}) 26%, transparent 64%)`
      specularRef.current.style.opacity = '1'
    }
    if (onPointerMove) onPointerMove(e)
  }

  const handlePointerLeave = () => {
    if (specularRef.current) {
      specularRef.current.style.opacity = '0'
    }
  }

  const filterChain = `blur(${mat.blur}px) saturate(${mat.saturate}%)`

  return (
    <Component
      ref={hostRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-glass-material={mat.id}
      className={`glass-surface relative overflow-hidden ${
        borderBeam ? 'border-beam-card' : ''
      } ${className}`}
      style={{
        '--gs-tint-dark': tint || mat.tintDark,
        '--gs-tint-light': tint || mat.tintLight,
        '--gs-shadow-dark': mat.shadowDark,
        '--gs-shadow-light': mat.shadowLight,
        backdropFilter: filterChain,
        WebkitBackdropFilter: filterChain,
        ...style,
      }}
      {...rest}
    >
      {interactive && (
        <span
          ref={specularRef}
          data-glass-layer="true"
          aria-hidden="true"
          className="glass-layer pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 mix-blend-screen"
        />
      )}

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
