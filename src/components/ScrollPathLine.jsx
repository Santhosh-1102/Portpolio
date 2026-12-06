import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

export default function ScrollPathLine() {
  const pathRef = useRef(null)

  useEffect(() => {
    const path = pathRef.current
    if (!path) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const length = path.getTotalLength()
    path.style.strokeDasharray = `${length}`
    path.style.strokeDashoffset = `${length}`

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 4000"
      preserveAspectRatio="none"
      className="pointer-events-none fixed inset-0 w-full h-full z-[1] opacity-25"
    >
      <defs>
        <linearGradient id="lusionRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#68738e" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#383e4e" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <path
        ref={pathRef}
        d="M 180 0 C 980 420, 120 900, 1180 1450 C 1380 1850, 180 2300, 1120 2850 C 1320 3250, 260 3650, 820 4000"
        fill="none"
        stroke="url(#lusionRibbon)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}
