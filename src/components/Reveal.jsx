import { useEffect, useRef, useState } from 'react'

/**
 * Scroll-reveal wrapper that observes a stationary outer container (`ref`)
 * while animating the inner layer, avoiding IntersectionObserver feedback jitter.
 * On touch/narrow screens, reveals settle cleanly once without edge bouncing.
 */
export function Reveal({ children, className = '', direction = 'up' }) {
  const triggerRef = useRef(null)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const el = triggerRef.current
    if (!el) return undefined

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setVisible(true)
      return undefined
    }

    const isMobileOrTouch =
      window.innerWidth < 768 || window.matchMedia('(hover: none)').matches

    const rect = el.getBoundingClientRect()
    const inViewOnMount = rect.top < window.innerHeight * 0.96 && rect.bottom > 0
    setVisible(inViewOnMount)

    if (inViewOnMount && isMobileOrTouch) {
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (isMobileOrTouch) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
          }
          return
        }
        setVisible(entry.isIntersecting)
      },
      {
        rootMargin: isMobileOrTouch ? '0px 0px -6% 0px' : '-2% 0px -4% 0px',
        threshold: 0.02,
      },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={triggerRef} className={className}>
      <div
        data-reveal={direction}
        className={`reveal-block ${visible ? 'reveal-visible' : ''} h-full`}
      >
        {children}
      </div>
    </div>
  )
}

export function CountUp({ value }) {
  const ref = useRef(null)
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const match = String(value).match(/^(\d+)(.*)$/)
    if (!match) return undefined

    const target = parseInt(match[1], 10)
    const suffix = match[2] || ''

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const duration = 850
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
