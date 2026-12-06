import { useEffect, useRef, useState } from 'react'

export default function StudioCursor() {
  const ringRef = useRef(null)
  const dotRef = useRef(null)
  const [label, setLabel] = useState('')
  const labelRef = useRef('')
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!isFine || reduced) return
    setEnabled(true)

    const pos = { x: -100, y: -100, rx: -100, ry: -100 }
    let pressed = false
    let hovering = false

    const onMove = (e) => {
      pos.x = e.clientX
      pos.y = e.clientY

      const cursorEl = e.target?.closest('[data-cursor]')
      const nextLabel = cursorEl?.getAttribute('data-cursor') || ''
      if (labelRef.current !== nextLabel) {
        labelRef.current = nextLabel
        setLabel(nextLabel)
      }

      hovering = Boolean(
        cursorEl || e.target?.closest('a, button, input, textarea, [role="tab"]'),
      )
    }

    const onDown = () => {
      pressed = true
    }
    const onUp = () => {
      pressed = false
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown, { passive: true })
    window.addEventListener('mouseup', onUp, { passive: true })

    let rafId
    const tick = () => {
      pos.rx += (pos.x - pos.rx) * 0.2
      pos.ry += (pos.y - pos.ry) * 0.2

      if (ringRef.current) {
        const scale = pressed ? 0.78 : labelRef.current ? 1.8 : hovering ? 1.4 : 1
        ringRef.current.style.transform = `translate3d(${pos.rx - 20}px, ${pos.ry - 20}px, 0) scale(${scale})`
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x - 3}px, ${pos.y - 3}px, 0)`
      }
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-50 flex h-10 w-10 items-center justify-center rounded-full border transition-[background-color,border-color] duration-200 will-change-transform ${
          label
            ? 'bg-t-primary border-t-primary text-t-page shadow-lg'
            : 'border-t-strong bg-transparent'
        }`}
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      >
        {label && (
          <span className="font-mono text-[6px] font-bold tracking-wider uppercase select-none">
            {label}
          </span>
        )}
      </div>

      {!label && (
        <div
          ref={dotRef}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-50 h-1.5 w-1.5 rounded-full bg-t-primary will-change-transform"
          style={{ transform: 'translate3d(-100px, -100px, 0)' }}
        />
      )}
    </>
  )
}
