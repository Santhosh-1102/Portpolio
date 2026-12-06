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
 * Full-screen WebGL 2.0 / GLSL ES 3.0 Igloo Glacial Crystal Backdrop.
 * Capped at 1.0 DPR + dynamic scaling so scroll/pointer interaction runs effortlessly at 60-120fps.
 */
export default function StudioBackdropCanvas({ theme = 'light' }) {
  const canvasRef = useRef(null)
  const themeTargetRef = useRef(theme === 'light' ? 1 : 0)
  const [fallbackMode, setFallbackMode] = useState(false)

  useEffect(() => {
    themeTargetRef.current = theme === 'light' ? 1 : 0
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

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

    let qualityScale = 0.85
    let targetWidth = 1
    let targetHeight = 1

    const updateViewport = () => {
      // Soft atmospheric optical backdrop looks identical at <= 1.0 DPR while saving up to 75% fragment pixels
      const effectiveDpr = Math.max(0.6, Math.min(window.devicePixelRatio || 1, 1.0) * qualityScale)
      targetWidth = Math.max(1, Math.floor(window.innerWidth * effectiveDpr))
      targetHeight = Math.max(1, Math.floor(window.innerHeight * effectiveDpr))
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

    const onPointerMove = (e) => {
      mouse.tx = e.clientX / Math.max(1, window.innerWidth)
      mouse.ty = 1.0 - e.clientY / Math.max(1, window.innerHeight)
    }

    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      scrollState.target = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', updateViewport, { passive: true })
    onScroll()

    let rafId = 0
    const startTime = performance.now()
    let lastFrameTime = startTime
    let slowFrames = 0

    const drawFrame = (now) => {
      const dt = now - lastFrameTime
      lastFrameTime = now

      if (!reducedMotion && dt > 24 && qualityScale > 0.55) {
        slowFrames += 1
        if (slowFrames >= 6) {
          qualityScale = Math.max(0.55, qualityScale - 0.15)
          slowFrames = 0
          updateViewport()
        }
      } else {
        slowFrames = Math.max(0, slowFrames - 1)
      }

      mouse.x += (mouse.tx - mouse.x) * 0.08
      mouse.y += (mouse.ty - mouse.y) * 0.08
      scrollState.current += (scrollState.target - scrollState.current) * 0.12
      lightModeCurrent += (themeTargetRef.current - lightModeCurrent) * 0.12

      const elapsed = reducedMotion ? 1.5 : (now - startTime) * 0.001

      gl.useProgram(program)
      gl.bindVertexArray(vao)
      gl.uniform2f(uResolution, targetWidth, targetHeight)
      gl.uniform1f(uTime, elapsed)
      gl.uniform1f(uScroll, scrollState.current)
      gl.uniform2f(uMouse, mouse.x, mouse.y)
      gl.uniform1f(uLightMode, lightModeCurrent)
      gl.drawArrays(gl.TRIANGLES, 0, 3)

      if (!reducedMotion) {
        rafId = requestAnimationFrame(drawFrame)
      }
    }

    rafId = requestAnimationFrame(drawFrame)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', updateViewport)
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
              ? 'radial-gradient(circle at 25% 18%, #ffffff 0%, #dce2ee 45%, #8d99b2 100%)'
              : 'radial-gradient(circle at 25% 18%, rgba(255,255,255,0.09) 0%, rgba(16,17,22,0.92) 45%, #050507 100%)',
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
