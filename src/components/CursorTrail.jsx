import { useEffect, useRef, useState } from 'react'

// Custom cursor with trailing particles + magnetic hover detection.
// Falls back to native cursor on touch / reduced-motion.
export default function CursorTrail() {
  const dotRef = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return
    setEnabled(true)

    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx - 4}px, ${my - 4}px, 0)`
      }
    }
    window.addEventListener('mousemove', onMove)

    // Magnetic hover: scale the dot on interactive elements
    const hoverables = 'a, button, [data-magnetic], input, textarea'
    const onOver = (e) => {
      if (e.target.closest(hoverables) && dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx - 6}px, ${my - 6}px, 0) scale(1.8)`
        dotRef.current.style.opacity = '0.7'
      }
    }
    const onOut = (e) => {
      if (e.target.closest(hoverables) && dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx - 4}px, ${my - 4}px, 0) scale(1)`
        dotRef.current.style.opacity = '1'
      }
    }
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      setEnabled(false)
    }
  }, [])

  if (!enabled) return null

  return <div ref={dotRef} className="cursor-dot" />
}