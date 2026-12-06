import { useEffect, useRef } from 'react'

const COSMIC_DARK = ['#818cf8', '#e879f9', '#22d3ee', '#a78bfa']
const COSMIC_LIGHT = ['#4f46e5', '#db2777', '#0891b2', '#7c3aed']
const OVERDRIVE_COLORS = ['#10b981', '#06b6d4', '#34d399', '#f43f5e']

export default function ParticleCanvas({ overdrive = false, theme = 'dark' }) {
  const canvasRef = useRef(null)
  const cursorRingRef = useRef(null)
  const cursorDotRef = useRef(null)
  const overdriveRef = useRef(overdrive)
  const themeRef = useRef(theme)

  useEffect(() => {
    overdriveRef.current = overdrive
  }, [overdrive])

  useEffect(() => {
    themeRef.current = theme
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isFinePointer = window.matchMedia('(pointer: fine)').matches

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const mouse = { x: -9999, y: -9999, active: false, pressed: false }
    const cursorPos = { x: -100, y: -100, ringX: -100, ringY: -100, hover: false }
    const ripples = []
    const sparks = []

    const particleCount = Math.min(86, Math.max(38, Math.floor((width * height) / 18500)))
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.75,
      vy: (Math.random() - 0.5) * 0.75,
      radius: Math.random() * 1.9 + 0.9,
      colorIndex: Math.floor(Math.random() * 4),
    }))

    const fontSize = 14
    let columns = Math.floor(width / 24)
    let drops = Array.from({ length: columns }, () => Math.random() * -40)
    const glyphs = '01JAVA$#@*SPRING<>BOOT{}AI'

    const onResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
      columns = Math.floor(width / 24)
      drops = Array.from({ length: columns }, () => Math.random() * -40)
    }

    const onMouseMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.active = true
      cursorPos.x = e.clientX
      cursorPos.y = e.clientY
      const target = e.target
      cursorPos.hover = Boolean(
        target?.closest('a, button, input, textarea, [role="tab"], article'),
      )
    }

    const onMouseDown = () => {
      mouse.pressed = true
    }

    const onMouseUp = () => {
      mouse.pressed = false
    }

    const onMouseLeave = () => {
      mouse.active = false
      mouse.pressed = false
    }

    const onClick = (e) => {
      if (prefersReduced) return
      const isLight = themeRef.current === 'light'
      const palette = overdriveRef.current
        ? OVERDRIVE_COLORS
        : isLight
          ? COSMIC_LIGHT
          : COSMIC_DARK
      const baseColor = palette[Math.floor(Math.random() * palette.length)]

      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        alpha: 0.9,
        color: baseColor,
      })
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 16,
        alpha: 0.65,
        color: isLight ? '#4f46e5' : '#22d3ee',
      })

      const sparkCount = overdriveRef.current ? 24 : 16
      for (let i = 0; i < sparkCount; i++) {
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.25
        const speed = 2.4 + Math.random() * 4.8
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          size: Math.random() * 2.2 + 1.2,
          color: palette[i % palette.length],
        })
      }
    }

    window.addEventListener('resize', onResize)
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)
    window.addEventListener('mouseleave', onMouseLeave)
    window.addEventListener('click', onClick)

    let frameId
    const render = () => {
      const isOverdrive = overdriveRef.current
      const isLight = themeRef.current === 'light'
      const palette = isOverdrive
        ? OVERDRIVE_COLORS
        : isLight
          ? COSMIC_LIGHT
          : COSMIC_DARK

      if (isOverdrive && !prefersReduced) {
        ctx.fillStyle = isLight ? 'rgba(243, 246, 255, 0.28)' : 'rgba(5, 6, 12, 0.24)'
        ctx.fillRect(0, 0, width, height)
      } else {
        ctx.clearRect(0, 0, width, height)
      }

      if (isFinePointer && !prefersReduced && cursorRingRef.current && cursorDotRef.current) {
        cursorPos.ringX += (cursorPos.x - cursorPos.ringX) * 0.2
        cursorPos.ringY += (cursorPos.y - cursorPos.ringY) * 0.2
        const scale = mouse.pressed ? 0.72 : cursorPos.hover ? 1.7 : 1
        cursorRingRef.current.style.transform = `translate3d(${cursorPos.ringX - 18}px, ${cursorPos.ringY - 18}px, 0) scale(${scale})`
        cursorRingRef.current.style.borderColor = isOverdrive
          ? 'rgba(16, 185, 129, 0.9)'
          : cursorPos.hover
            ? isLight
              ? 'rgba(79, 70, 229, 0.85)'
              : 'rgba(34, 211, 238, 0.9)'
            : isLight
              ? 'rgba(219, 39, 119, 0.5)'
              : 'rgba(232, 121, 249, 0.5)'
        cursorDotRef.current.style.transform = `translate3d(${cursorPos.x - 3}px, ${cursorPos.y - 3}px, 0)`
      }

      if (!prefersReduced) {
        if (isOverdrive) {
          ctx.font = `${fontSize}px "JetBrains Mono", monospace`
          for (let i = 0; i < drops.length; i++) {
            const char = glyphs[Math.floor(Math.random() * glyphs.length)]
            const x = i * 24
            const y = drops[i] * fontSize
            ctx.fillStyle = isLight
              ? i % 4 === 0
                ? 'rgba(8, 145, 178, 0.42)'
                : 'rgba(5, 150, 105, 0.36)'
              : i % 4 === 0
                ? 'rgba(34, 211, 238, 0.44)'
                : 'rgba(16, 185, 129, 0.38)'
            ctx.fillText(char, x, y)
            if (y > height && Math.random() > 0.975) drops[i] = 0
            drops[i] += 0.68
          }
        }

        for (let i = ripples.length - 1; i >= 0; i--) {
          const r = ripples[i]
          r.radius += isOverdrive ? 8 : 5.8
          r.alpha *= 0.93
          ctx.beginPath()
          ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2)
          ctx.strokeStyle = r.color
          ctx.globalAlpha = r.alpha
          ctx.lineWidth = isOverdrive ? 2.2 : 1.7
          ctx.stroke()
          ctx.globalAlpha = 1
          if (r.alpha < 0.03) ripples.splice(i, 1)
        }

        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i]
          s.x += s.vx
          s.y += s.vy
          s.vx *= 0.95
          s.vy *= 0.95
          s.alpha *= 0.92

          ctx.beginPath()
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2)
          ctx.fillStyle = s.color
          ctx.globalAlpha = s.alpha
          ctx.fill()
          ctx.globalAlpha = 1
          if (s.alpha < 0.04) sparks.splice(i, 1)
        }

        const speedBoost = isOverdrive ? 2.25 : 1
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i]
          const pColor = palette[p.colorIndex]

          if (mouse.active) {
            const dx = p.x - mouse.x
            const dy = p.y - mouse.y
            const dist = Math.hypot(dx, dy)
            if (mouse.pressed && dist < 240 && dist > 8) {
              const pull = (240 - dist) / 240
              p.vx -= (dx / dist) * pull * 0.35 + (dy / dist) * 0.14
              p.vy -= (dy / dist) * pull * 0.35 - (dx / dist) * 0.14
            } else if (dist < 150 && dist > 1) {
              const force = (150 - dist) / 150
              p.vx += (dx / dist) * force * 0.18
              p.vy += (dy / dist) * force * 0.18
            }
          }

          p.vx *= 0.99
          p.vy *= 0.99
          if (Math.abs(p.vx) < 0.14) p.vx += (Math.random() - 0.5) * 0.06
          if (Math.abs(p.vy) < 0.14) p.vy += (Math.random() - 0.5) * 0.06

          p.x += p.vx * speedBoost
          p.y += p.vy * speedBoost

          if (p.x < 0) p.x = width
          if (p.x > width) p.x = 0
          if (p.y < 0) p.y = height
          if (p.y > height) p.y = 0

          ctx.beginPath()
          ctx.arc(p.x, p.y, isOverdrive ? p.radius * 1.25 : p.radius, 0, Math.PI * 2)
          ctx.fillStyle = pColor
          ctx.globalAlpha = isLight ? 0.6 : 0.8
          ctx.fill()
          ctx.globalAlpha = 1

          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j]
            const dist = Math.hypot(p.x - q.x, p.y - q.y)
            if (dist < 135) {
              ctx.beginPath()
              ctx.moveTo(p.x, p.y)
              ctx.lineTo(q.x, q.y)
              ctx.strokeStyle = pColor
              ctx.globalAlpha = (1 - dist / 135) * (isOverdrive ? 0.35 : isLight ? 0.18 : 0.22)
              ctx.lineWidth = 0.9
              ctx.stroke()
              ctx.globalAlpha = 1
            }
          }

          if (mouse.active) {
            const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y)
            if (mDist < 175) {
              ctx.beginPath()
              ctx.moveTo(p.x, p.y)
              ctx.lineTo(mouse.x, mouse.y)
              ctx.strokeStyle = isOverdrive ? '#10b981' : isLight ? '#4f46e5' : '#22d3ee'
              ctx.globalAlpha = (1 - mDist / 175) * (isLight ? 0.34 : 0.42)
              ctx.lineWidth = 1.15
              ctx.stroke()
              ctx.globalAlpha = 1
            }
          }
        }
      }

      frameId = requestAnimationFrame(render)
    }

    frameId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      window.removeEventListener('mouseleave', onMouseLeave)
      window.removeEventListener('click', onClick)
    }
  }, [])

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-90"
      />
      <div
        ref={cursorRingRef}
        aria-hidden="true"
        className="hidden lg:block pointer-events-none fixed top-0 left-0 z-50 h-9 w-9 rounded-full border border-fuchsia-400/50 transition-[border-color] duration-200 will-change-transform shadow-[0_0_22px_rgba(34,211,238,0.28)]"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
      <div
        ref={cursorDotRef}
        aria-hidden="true"
        className="hidden lg:block pointer-events-none fixed top-0 left-0 z-50 h-1.5 w-1.5 rounded-full bg-cyan-400 will-change-transform shadow-[0_0_12px_#22d3ee]"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
    </>
  )
}
