'use client'

import { useEffect, useRef } from 'react'

const R = 1
const RX = 0.7
const r = 0.17
const U = 256
const V = 64
const GRID_U = 48
const GRID_V = 14
const TILT = Math.acos(1 / 3.35)
const LEAN = (7 * Math.PI) / 180
const EXTENT = R + r + 0.03
const TURN_MS = 60000

type RGB = [number, number, number]
const hex = (h: string): RGB => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB
const mix = (a: RGB, b: RGB, t: number): RGB => a.map((c, i) => c + (b[i] - c) * t) as RGB

const studio: [number, RGB][] = [
  [-1, hex('#0d0118')],
  [-0.45, hex('#2c0752')],
  [-0.25, hex('#6a1bc4')],
  [-0.13, hex('#c04dff')],
  [0, hex('#ffe3f4')],
  [0.15, hex('#ff3d9e')],
  [0.3, hex('#e0249a')],
  [0.55, hex('#9b2cf0')],
  [0.85, hex('#ff8fd2')],
  [1, hex('#fff4fb')],
]

function ramp(t: number): RGB {
  if (t <= studio[0][0]) return studio[0][1]
  for (let k = 1; k < studio.length; k++) {
    const [t1, c1] = studio[k]
    const [t0, c0] = studio[k - 1]
    if (t <= t1) return mix(c0, c1, (t - t0) / (t1 - t0))
  }
  return studio[studio.length - 1][1]
}

function studioPixels() {
  const px = new Uint8Array(256 * 4)
  for (let k = 0; k < 256; k++) {
    const c = ramp((k / 255) * 2 - 1)
    px.set([...c.map(Math.round), 255], k * 4)
  }
  return px
}

const f = (n: number) => n.toFixed(6)

const vertexShader = `#version 300 es
in vec2 a_uv;
uniform float u_spin;
uniform vec2 u_fit;
out vec2 v_uv;
out vec3 v_n;

vec3 pose(vec3 p) {
  float c = cos(u_spin), s = sin(u_spin);
  float x1 = p.x * c + p.z * s;
  float z1 = -p.x * s + p.z * c;
  float cl = cos(${f(LEAN)}), sl = sin(${f(LEAN)});
  return vec3(x1 * cl - p.y * sl, x1 * sl + p.y * cl, z1);
}

void main() {
  float u = a_uv.x * 6.2831853;
  float v = a_uv.y * 6.2831853;
  vec2 m = normalize(vec2(${f(R)} * cos(u), ${f(RX)} * sin(u)));
  vec3 n = vec3(cos(v) * m.x, cos(v) * m.y, sin(v));
  vec3 p = vec3(${f(RX)} * cos(u), ${f(R)} * sin(u), 0.0) + ${f(r)} * n;
  vec3 P = pose(p);
  v_n = pose(n);
  v_uv = a_uv;
  gl_Position = vec4(P.x * u_fit.x, -P.y * u_fit.y, -P.z / ${f(EXTENT + 0.5)}, 1.0);
}`

const fragmentShader = `#version 300 es
precision highp float;
in vec2 v_uv;
in vec3 v_n;
uniform sampler2D u_studio;
uniform float u_phase;
out vec4 outColor;

void main() {
  vec3 n = normalize(v_n);
  float d = n.z;
  vec3 rf = vec3(2.0 * d * n.x, 2.0 * d * n.y, 2.0 * d * d - 1.0);
  vec3 c = texture(u_studio, vec2(clamp((1.0 - rf.y) * 0.5, 0.0, 1.0), 0.5)).rgb;
  float box = max(0.0, 1.0 - abs(rf.x + 0.55) / 0.14) * max(0.0, 1.0 - abs(rf.y + 0.15) / 0.7);
  c = mix(c, vec3(1.0, 0.91, 0.965), box * 0.75);
  c = mix(c, rf.x > 0.0 ? vec3(0.486, 0.227, 0.929) : vec3(1.0, 0.31, 0.682), min(1.0, abs(rf.x)) * 0.25);
  c = mix(c, vec3(1.0, 0.373, 0.722), pow(1.0 - max(0.0, d), 4.0) * 0.5);
  float spec = pow(max(0.0, dot(rf, normalize(vec3(-0.5, -0.75, 0.55)))), 60.0);
  c = mix(c, vec3(1.0), spec);
  vec2 g = vec2(v_uv.x + u_phase, v_uv.y) * vec2(${f(GRID_U)}, ${f(GRID_V)});
  vec2 dist = abs(fract(g - 0.5) - 0.5) / (fwidth(g) * 1.4);
  float line = 1.0 - min(min(dist.x, dist.y), 1.0);
  c = mix(c, vec3(0.125, 0.016, 0.22), line * 0.55);
  outColor = vec4(c, 1.0);
}`

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader')
  return s
}

function setup(gl: WebGL2RenderingContext) {
  const program = gl.createProgram()!
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertexShader))
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragmentShader))
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'link')
  gl.useProgram(program)

  const uv = new Float32Array((U + 1) * (V + 1) * 2)
  for (let i = 0; i <= U; i++)
    for (let j = 0; j <= V; j++) uv.set([i / U, j / V], (i * (V + 1) + j) * 2)
  const index = new Uint16Array(U * V * 6)
  let k = 0
  for (let i = 0; i < U; i++)
    for (let j = 0; j < V; j++) {
      const a = i * (V + 1) + j
      const b = (i + 1) * (V + 1) + j
      index.set([a, b, a + 1, b, b + 1, a + 1], k)
      k += 6
    }

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(program, 'a_uv')
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW)

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, studioPixels())
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)

  gl.enable(gl.DEPTH_TEST)
  gl.clearColor(0, 0, 0, 0)

  return {
    spin: gl.getUniformLocation(program, 'u_spin'),
    fit: gl.getUniformLocation(program, 'u_fit'),
    phase: gl.getUniformLocation(program, 'u_phase'),
    count: index.length,
  }
}

export function Donut({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const gl = canvas?.getContext('webgl2', { antialias: true, premultipliedAlpha: true })
    if (!canvas || !gl) return
    let scene: ReturnType<typeof setup>
    try {
      scene = setup(gl)
    } catch {
      return
    }

    let phase = 0
    const render = () => {
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.uniform1f(scene.spin, TILT)
      gl.uniform1f(scene.phase, phase)
      gl.drawElements(gl.TRIANGLES, scene.count, gl.UNSIGNED_SHORT, 0)
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (!w || !h) return
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      gl.viewport(0, 0, canvas.width, canvas.height)
      const s = 1 / EXTENT
      gl.uniform2f(scene.fit, (s * Math.min(w, h)) / w, (s * Math.min(w, h)) / h)
      render()
    }

    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let onScreen = true
    let frame = 0
    let last = 0
    const tick = (now: number) => {
      if (last) phase = (phase + (now - last) / TURN_MS) % 1
      last = now
      render()
      frame = requestAnimationFrame(tick)
    }
    const sync = () => {
      const run = onScreen && !document.hidden && !still.matches
      if (run && !frame) {
        last = 0
        frame = requestAnimationFrame(tick)
      } else if (!run && frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting
      sync()
    })
    io.observe(canvas)
    document.addEventListener('visibilitychange', sync)
    still.addEventListener('change', sync)
    resize()
    sync()

    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
      still.removeEventListener('change', sync)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className={className} style={{ aspectRatio: '1' }} />
}
