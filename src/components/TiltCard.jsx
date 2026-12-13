import { useRef } from 'react'

export default function TiltCard({
  children,
  className = '',
  maxTilt = 6,
  glowColor = 'rgba(255, 255, 255, 0.16)',
  onClick,
  style = {},
}) {
  const cardRef = useRef(null)
  const glareRef = useRef(null)

  const isFineHover = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches

  const handleMouseMove = (e) => {
    if (!isFineHover()) return
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / Math.max(rect.width, 1)
    const py = (e.clientY - rect.top) / Math.max(rect.height, 1)

    const rotateY = (px - 0.5) * maxTilt * 2
    const rotateX = (0.5 - py) * maxTilt * 2

    el.style.transition = 'transform 80ms ease-out'
    el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.012, 1.012, 1.012)`

    if (glareRef.current) {
      glareRef.current.style.opacity = '1'
      glareRef.current.style.background = `radial-gradient(360px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, ${glowColor}, transparent 70%)`
    }
  }

  const handleMouseLeave = () => {
    const el = cardRef.current
    if (el) {
      el.style.transition = 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)'
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)'
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = '0'
    }
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        ...style,
        transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)',
      }}
      className={`relative ${className}`}
    >
      <div
        ref={glareRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] z-20 transition-opacity duration-300 opacity-0"
      />
      {children}
    </div>
  )
}
