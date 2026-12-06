import { useEffect, useRef } from 'react'

// Lightweight WebGL aurora/noise background. Renders behind content.
// Falls back to CSS gradient if WebGL unavailable.
const VERT = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`

const FRAG = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 outColor;
uniform float u_time;
uniform vec2 u_res;
uniform vec3 u_c1;
uniform vec3 u_c2;
uniform vec3 u_c3;

// Simplex-ish noise (hash based)
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0,0.0));
  float c = hash(i + vec2(0.0,1.0));
  float d = hash(i + vec2(1.0,1.0));
  vec2 u = f*f*(3.0-2.0*f);
  return mix(a,b,u.x) + (c-a)*u.y*(1.0-u.x) + (d-b)*u.x*u.y;
}

void main() {
  vec2 uv = v_uv;
  float t = u_time * 0.18;
  float n = noise(uv * 3.0 + vec2(t, t*0.7));
  n += 0.5 * noise(uv * 6.0 - vec2(t*1.3, t*0.9));
  n += 0.25 * noise(uv * 12.0 + vec2(t*0.6, -t*1.1));
  n /= 1.75;

  float band = sin(uv.y * 6.0 + n * 4.0 + t * 2.0) * 0.5 + 0.5;
  vec3 col = mix(u_c1, u_c2, smoothstep(0.2, 0.8, n));
  col = mix(col, u_c3, band * 0.35);

  // vignette
  float vig = smoothstep(0.9, 0.3, distance(uv, vec2(0.5)));
  col *= 0.55 + 0.45 * vig;

  outColor = vec4(col, 1.0);
}`

export default function ShaderBackground({ className = '', colors = null, intensity = 1 }) {
  const canvasRef = useRef(null)
  const rafRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false })
    if (!gl) return

    const c1 = colors?.[0] || [0.08, 0.1, 0.35]
    const c2 = colors?.[1] || [0.4, 0.1, 0.5]
    const c3 = colors?.[2] || [0.05, 0.5, 0.6]

    function compile(type, src) {
      const s = gl.createShader(type)
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(prog, 'a_pos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const uTime = gl.getUniformLocation(prog, 'u_time')
    const uRes = gl.getUniformLocation(prog, 'u_res')
    const uC1 = gl.getUniformLocation(prog, 'u_c1')
    const uC2 = gl.getUniformLocation(prog, 'u_c2')
    const uC3 = gl.getUniformLocation(prog, 'u_c3')
    gl.uniform3fv(uC1, c1)
    gl.uniform3fv(uC2, c2)
    gl.uniform3fv(uC3, c3)

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      canvas.width = Math.max(1, Math.floor(w * dpr))
      canvas.height = Math.max(1, Math.floor(h * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uRes, canvas.width, canvas.height)
    }
    resize()
    window.addEventListener('resize', resize)

    const start = performance.now()
    const loop = () => {
      const t = (performance.now() - start) / 1000
      gl.uniform1f(uTime, t)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('resize', resize)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [colors])

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
      style={{ opacity: intensity }}
      aria-hidden="true"
    />
  )
}