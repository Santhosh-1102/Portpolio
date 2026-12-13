import { useEffect, useRef, useState } from 'react'
import { STUDIO_FRAGMENT_SHADER, STUDIO_VERTEX_SHADER } from '../shaders/studioBackdrop.glsl'

function compileShader(gl, type, source) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

function createProgram(gl, vsSource, fsSource) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSource)
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSource)
  if (!vs || !fs) return null
  const program = gl.createProgram()
  if (!program) return null
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  gl.deleteShader(vs)
  gl.deleteShader(fs)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return null
  }
  return program
}

/**
 * Renders the Igloo-inspired icy crystal WebGL 2.0 background.
 * Uses activity-driven rendering (animates smoothly on pointer/scroll/theme changes,
 * then settles idle so Chromium doesn't endlessly re-blur backdrop cards).
 */
export default function StudioBackdropCanvas({ theme = 'light' }) {
  const canvasRef = useRef(null)
  const themeTargetRef = useRef(theme === 'light' ? 1 : 0)
  const wakeRef = useRef(null)
  const [fallbackMode, setFallbackMode] = useState(false)

  useEffect(() => {
    themeTargetRef.current = theme === 'light' ? 1 : 0
    if (wakeRef.current) wakeRef.current()
  }, [theme])

  useEffect(() => {
    const isCoarseTouch =
      window.matchMedia('(pointer: coarse)').matches &&
      !window.matchMedia('(pointer: fine)').matches
    if (window.innerWidth < 768 || isCoarseTouch) {
      setFallbackMode(true)
      return undefined
    }
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const handleContextLost = (e) => {
      e.preventDefault()
      setFallbackMode(true)
    }
    canvas.addEventListener('webglcontextlost', handleContextLost)

    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    })

    if (!gl) {
      setFallbackMode(true)
      return
    }

    const program = createProgram(gl, STUDIO_VERTEX_SHADER, STUDIO_FRAGMENT_SHADER)
    if (!program) {
      setFallbackMode(true)
      return
    }

    const vao = gl.createVertexArray()
    gl.bindVertexArray(vao)
    gl.useProgram(program)

    const uResolution = gl.getUniformLocation(program, 'uResolution')
    const uTime = gl.getUniformLocation(program, 'uTime')
    const uScroll = gl.getUniformLocation(program, 'uScroll')
    const uMouse = gl.getUniformLocation(program, 'uMouse')
    const uLightMode = gl.getUniformLocation(program, 'uLightMode')

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let targetWidth = 1
    let targetHeight = 1

    const updateViewport = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.0) * 0.85
      targetWidth = Math.max(1, Math.floor(window.innerWidth * dpr))
      targetHeight = Math.max(1, Math.floor(window.innerHeight * dpr))
      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth
        canvas.height = targetHeight
        gl.viewport(0, 0, targetWidth, targetHeight)
      }
    }

    updateViewport()

    const mouse = { x: 0.5, y: 0.42, tx: 0.5, ty: 0.42 }
    const scrollState = { current: 0, target: 0 }
    let lightModeCurrent = themeTargetRef.current

    let rafId = 0
    let activeUntil = performance.now() + 900
    const startTime = performance.now()

    const drawFrame = (now) => {
      rafId = 0

      mouse.x += (mouse.tx - mouse.x) * 0.1
      mouse.y += (mouse.ty - mouse.y) * 0.1
      scrollState.current += (scrollState.target - scrollState.current) * 0.15
      lightModeCurrent += (themeTargetRef.current - lightModeCurrent) * 0.14

      const elapsed = reducedMotion ? 1.5 : (now - startTime) * 0.001

      gl.useProgram(program)
      gl.bindVertexArray(vao)
      gl.uniform2f(uResolution, targetWidth, targetHeight)
      gl.uniform1f(uTime, elapsed)
      gl.uniform1f(uScroll, scrollState.current)
      gl.uniform2f(uMouse, mouse.x, mouse.y)
      gl.uniform1f(uLightMode, lightModeCurrent)
      gl.drawArrays(gl.TRIANGLES, 0, 3)

      const needsMoreSmoothing =
        Math.abs(mouse.tx - mouse.x) > 0.002 ||
        Math.abs(mouse.ty - mouse.y) > 0.002 ||
        Math.abs(scrollState.target - scrollState.current) > 0.001 ||
        Math.abs(themeTargetRef.current - lightModeCurrent) > 0.01

      if (!reducedMotion && (now < activeUntil || needsMoreSmoothing)) {
        rafId = requestAnimationFrame(drawFrame)
      }
    }

    const wake = (duration = 700) => {
      activeUntil = Math.max(activeUntil, performance.now() + duration)
      if (!rafId) {
        rafId = requestAnimationFrame(drawFrame)
      }
    }
    wakeRef.current = () => wake(700)

    const onPointerMove = (e) => {
      mouse.tx = e.clientX / Math.max(1, window.innerWidth)
      mouse.ty = 1.0 - e.clientY / Math.max(1, window.innerHeight)
      wake(500)
    }

    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      scrollState.target = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0
      wake(500)
    }

    const onResize = () => {
      updateViewport()
      wake(400)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    onScroll()
    wake(600)

    return () => {
      wakeRef.current = null
      if (rafId) cancelAnimationFrame(rafId)
      canvas.removeEventListener('webglcontextlost', handleContextLost)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      gl.deleteVertexArray(vao)
      gl.deleteProgram(program)
    }
  }, [])

  if (fallbackMode) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-colors duration-500"
        style={{
          background:
            theme === 'light'
              ? 'radial-gradient(circle at 25% 18%, #ffffff 0%, #eceff5 48%, #d5dceb 100%)'
              : 'radial-gradient(circle at 22% 18%, rgba(99,216,232,0.06) 0%, #11131A 42%, #08090D 100%)',
        }}
      />
    )
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full block"
    />
  )
}
