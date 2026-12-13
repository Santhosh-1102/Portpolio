import { useEffect, useRef, useState } from 'react'

/**
 * Bidirectional scroll-reveal wrapper using IntersectionObserver + GPU CSS transforms.
 * Animates smoothly both when scrolling down and when scrolling back up.
 */
export function Reveal({ children, className = '', direction = 'up' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }

    const rect = el.getBoundingClientRect()
    const inViewOnMount = rect.top < window.innerHeight * 0.96 && rect.bottom > window.innerHeight * 0.04
    setVisible(inViewOnMount)

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
      },
      {
        rootMargin: '-2% 0px -4% 0px',
        threshold: 0.02,
      },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-reveal={direction}
      className={`reveal-block ${visible ? 'reveal-visible' : ''} ${className}`}
    >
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
