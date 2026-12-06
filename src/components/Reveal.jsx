import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'

const DIRECTION_FROM = {
  left: { opacity: 0.92, x: -58, y: 14, scale: 1 },
  right: { opacity: 0.92, x: 58, y: 14, scale: 1 },
  zoom: { opacity: 0.92, x: 0, y: 24, scale: 0.975 },
  up: { opacity: 0.92, x: 0, y: 28, scale: 1 },
}

export function Reveal({ children, className = '', direction = 'up' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const fromVars = DIRECTION_FROM[direction] || DIRECTION_FROM.up
    const enterBackFrom = { ...fromVars, y: -Math.abs(fromVars.y || 0) }

    const ctx = gsap.context(() => {
      const rect = el.getBoundingClientRect()
      const alreadyVisible =
        rect.top < window.innerHeight * 0.94 && rect.bottom > window.innerHeight * 0.06

      if (!alreadyVisible) {
        gsap.set(el, rect.top >= window.innerHeight * 0.94 ? fromVars : enterBackFrom)
      }

      ScrollTrigger.create({
        trigger: el,
        start: 'top 94%',
        end: 'bottom 6%',
        onEnter: () => {
          gsap.fromTo(
            el,
            fromVars,
            {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              duration: 0.65,
              ease: 'liquidGlass',
              overwrite: 'auto',
            },
          )
        },
        onEnterBack: () => {
          gsap.fromTo(
            el,
            enterBackFrom,
            {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              duration: 0.65,
              ease: 'liquidGlass',
              overwrite: 'auto',
            },
          )
        },
        onLeave: () => {
          gsap.set(el, enterBackFrom)
        },
        onLeaveBack: () => {
          gsap.set(el, fromVars)
        },
      })
    }, ref)

    return () => ctx.revert()
  }, [direction])

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  )
}

export function CountUp({ value }) {
  const ref = useRef(null)
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const match = String(value).match(/^(\d+)(.*)$/)
    if (!match) return

    const target = parseInt(match[1], 10)
    const suffix = match[2] || ''

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        const duration = 900
        const start = performance.now()
        const tick = (now) => {
          const progress = Math.min(1, (now - start) / duration)
          const eased = 1 - Math.pow(1 - progress, 3)
          const current = Math.round(target * eased)
          setDisplay(`${current}${suffix}`)
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.3 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [value])

  return <span ref={ref}>{display}</span>
}
