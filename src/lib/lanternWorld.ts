// The lantern world: a night landscape where paper lanterns rest on the hills and
// breathe on the shared clock. The site is its paper shade. One small renderer draws
// everything: the light behind the page, and each window cut through it.
//
// Only what is on screen is drawn, and nothing is drawn while the tab is hidden.

import { breathLevel } from './breath'
import { getRoom } from './breathingRoom'

export type Scene =
  | 'hills' // lanterns across a landscape
  | 'lantern' // one lantern, close
  | 'room' // the live breathing room: each lantern is a person who is here
  | 'paper' // light behind the page

export interface WindowOptions {
  scene: Scene
  /** Where in the world this window looks. */
  place?: number
  /** Keeps the scene dark enough for cream text on top. */
  behindText?: boolean
}

interface View extends WindowOptions {
  canvas: HTMLCanvasElement
  ctx: CanvasRenderingContext2D
  visible: boolean
  drawnAt: number
}

interface Lamp {
  x: number
  y: number
  size: number
  level: number
  layer: number
}

const MAX_LAMPS = 12
const FRAME_MS = 1000 / 24
const PAPER_FRAME_MS = 1000 / 12
const STILL_FRAME_MS = 1000

const VERTEX = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }'

const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float unit;
uniform float paper;
uniform float cap;
uniform float capFrom;
uniform vec3 across;
uniform vec3 ground;
uniform vec4 lamps[${MAX_LAMPS}];
uniform float layers[${MAX_LAMPS}];

float grain(vec2 at) {
  return fract(52.9829189 * fract(dot(at, vec2(0.06711056, 0.00583715))));
}
float chance(vec2 at) {
  return fract(sin(dot(at, vec2(127.1, 311.7))) * 43758.5453);
}
float ridge(float x, float layer) {
  return 0.05 * sin(x * 1.7 + layer * 2.0) + 0.025 * sin(x * 4.1 + layer);
}
float box(vec2 at, vec2 half_, float round_) {
  vec2 d = abs(at) - half_ + round_;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - round_;
}
// Red comes first, then gold, then white: how a real ember warms
vec3 fire(float heat) {
  return pow(vec3(heat, 0.74 * pow(heat, 1.45), 0.34 * pow(heat, 2.1)), vec3(1.0 / 2.2));
}

void main() {
  vec2 at = (gl_FragCoord.xy - 0.5 * size) / unit;
  float px = 1.5 / unit;
  vec3 colour;

  if (paper > 0.5) {
    colour = vec3(0.961, 0.945, 0.910);
    for (int i = 0; i < ${MAX_LAMPS}; i++) {
      vec4 lamp = lamps[i];
      if (lamp.z > 0.0) {
        float far = box(at - lamp.xy, vec2(0.30, 0.5) * lamp.z, 0.06 * lamp.z);
        float glow = smoothstep(0.30 * lamp.z, -0.30 * lamp.z, far) * lamp.w;
        colour = mix(colour, vec3(1.0, 0.945, 0.73), glow);
      }
    }
  } else {
    colour = mix(vec3(0.125, 0.275, 0.305), vec3(0.040, 0.100, 0.125), smoothstep(-0.25, 0.7, at.y));
    vec2 sky = (at + vec2(across.x * 0.3, 0.0)) * 16.0;
    vec2 cell = floor(sky);
    float star = step(0.93, chance(cell));
    vec2 where_ = vec2(0.2) + 0.6 * vec2(chance(cell + 3.0), chance(cell + 7.0));
    colour += star * 0.35 * chance(cell + 11.0) * smoothstep(0.09, 0.0, length(fract(sky) - where_));

    for (int l = 0; l < 3; l++) {
      float layer = float(l);
      float side = l == 0 ? across.x : (l == 1 ? across.y : across.z);
      float base = l == 0 ? ground.x : (l == 1 ? ground.y : ground.z);
      float hill = base + ridge(at.x + side, layer);
      vec3 earth = mix(vec3(0.080, 0.180, 0.195), vec3(0.055, 0.075, 0.070), layer * 0.5);
      colour = mix(colour, earth, smoothstep(-px, px, hill - at.y));

      for (int i = 0; i < ${MAX_LAMPS}; i++) {
        vec4 lamp = lamps[i];
        if (lamp.z > 0.0 && abs(layers[i] - layer) < 0.5) {
          vec2 from = (at - lamp.xy) / lamp.z;
          float halo = exp(-dot(from, from) * 0.9);
          colour += vec3(1.0, 0.62, 0.24) * halo * lamp.w * 0.30;

          vec2 fold = vec2(from.x / (1.0 - 0.10 * from.y), from.y);
          float edge = box(fold, vec2(0.30, 0.46), 0.03);
          float inside = smoothstep(px / lamp.z, -px / lamp.z, edge);
          vec2 flame = (fold - vec2(0.0, -0.16)) / vec2(0.34, 0.52);
          float heat = min(1.0, lamp.w * (0.22 + 1.25 * exp(-dot(flame, flame))));
          float crease = 1.0 - 0.10 * smoothstep(0.012 + px / lamp.z, 0.0, abs(fold.x - 0.09));
          colour = mix(colour, fire(heat) * crease, inside);
        }
      }
    }
    if (cap > 0.0) {
      float bright = dot(pow(min(colour, 1.0), vec3(2.2)), vec3(0.2126, 0.7152, 0.0722));
      float dim = pow(min(1.0, cap / max(bright, 0.0001)), 1.0 / 2.2);
      colour *= mix(1.0, dim, smoothstep(capFrom * 0.8, capFrom + 1.0, gl_FragCoord.y));
    }
  }
  float noise = grain(gl_FragCoord.xy) + grain(gl_FragCoord.xy + 47.0) - 1.0;
  gl_FragColor = vec4(colour + noise / 255.0, 1.0);
}`

// The same hills as in the shader, so lanterns stand on them
const ridge = (x: number, layer: number) =>
  0.05 * Math.sin(x * 1.7 + layer * 2) + 0.025 * Math.sin(x * 4.1 + layer)

const chance = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453
  return s - Math.floor(s)
}
const hash = (text: string) => {
  let h = 7
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) % 100003
  return h
}

const createPainter = () => {
  const canvas = document.createElement('canvas')
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false })
  if (!gl) return null
  const program = gl.createProgram()
  if (!program) return null
  const parts: Array<[number, string]> = [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ]
  for (const [type, source] of parts) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, 'p')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
  const at = (name: string) => gl.getUniformLocation(program, name)
  const u = {
    size: at('size'), unit: at('unit'), paper: at('paper'), cap: at('cap'), capFrom: at('capFrom'),
    across: at('across'), ground: at('ground'), lamps: at('lamps'), layers: at('layers'),
  }
  const lampData = new Float32Array(MAX_LAMPS * 4)
  const layerData = new Float32Array(MAX_LAMPS)

  return {
    canvas,
    gl,
    paint(view: View, unit: number, capFrom: number, across: number[], ground: number[], lamps: Lamp[]) {
      const { width, height } = view.canvas
      // Grows to fit the largest window and stays, since resizing is slow
      if (canvas.width < width || canvas.height < height) {
        canvas.width = Math.max(canvas.width, width)
        canvas.height = Math.max(canvas.height, height)
      }
      lampData.fill(0)
      lamps.slice(0, MAX_LAMPS).forEach((lamp, i) => {
        lampData.set([lamp.x, lamp.y, lamp.size, lamp.level], i * 4)
        layerData[i] = lamp.layer
      })
      gl.viewport(0, 0, width, height)
      gl.uniform2f(u.size, width, height)
      gl.uniform1f(u.unit, unit)
      gl.uniform1f(u.paper, view.scene === 'paper' ? 1 : 0)
      gl.uniform1f(u.cap, view.behindText ? 0.09 : 0)
      gl.uniform1f(u.capFrom, capFrom)
      gl.uniform3fv(u.across, across)
      gl.uniform3fv(u.ground, ground)
      gl.uniform4fv(u.lamps, lampData)
      gl.uniform1fv(u.layers, layerData)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      view.ctx.drawImage(canvas, 0, canvas.height - height, width, height, 0, 0, width, height)
    },
  }
}

let painter: ReturnType<typeof createPainter> = null
let views: View[] = []
let watcher: IntersectionObserver | null = null
let frame = 0
let warmth = 0 // rises when a stranger is breathing in the live room
let last = 0
let reduced: MediaQueryList | null = null

const drawView = (view: View, now: number, still: boolean) => {
  const rect = view.canvas.getBoundingClientRect()
  if (!rect.width || !rect.height) return
  const ratio = view.scene === 'paper' ? 0.34 : Math.min(window.devicePixelRatio || 1, 1.75)
  const width = Math.max(1, Math.round(rect.width * ratio))
  const height = Math.max(1, Math.round(rect.height * ratio))
  if (view.canvas.width !== width || view.canvas.height !== height) {
    view.canvas.width = width
    view.canvas.height = height
  }

  const breath = still ? 0.6 : breathLevel(now)
  const drift = still ? 0 : (now % 3600000) / 1000
  const place = view.place || 0
  // Moving past a window shifts what is near more than what is far
  const lean = still
    ? 0
    : Math.max(-1, Math.min(1, (rect.top + rect.height / 2) / window.innerHeight - 0.5))
  const lamps: Lamp[] = []

  if (view.scene === 'paper') {
    const unit = Math.min(width, height)
    const half = { x: width / unit / 2, y: height / unit / 2 }
    const down = window.scrollY / window.innerHeight
    for (let i = 0; i < 5; i++) {
      const size = 0.5 + 0.4 * chance(i + 1)
      const span = 2 * half.y + 2 * size
      const start = chance(i + 20) * span + (still ? 0 : down * (0.1 + 0.12 * chance(i + 9)))
      lamps.push({
        x: (((i + 0.5) / 5) * 2 - 1) * half.x + 0.05 * Math.sin(drift / 23 + i),
        y: (start % span) - half.y - size,
        size,
        level: (0.24 + 0.34 * breath) * (0.75 + 0.25 * warmth),
        layer: 0,
      })
    }
    painter!.paint(view, unit, 0, [0, 0, 0], [0, 0, 0], lamps)
    return
  }

  if (view.scene === 'lantern') {
    const level = view.behindText ? 0.14 + 0.1 * breath : 0.4 + 0.45 * breath + 0.15 * warmth
    lamps.push({ x: 0, y: -0.02, size: 0.66, level, layer: 2 })
    painter!.paint(view, height, 0, [place, place, place], [-0.6, -0.5, -0.36], lamps)
    return
  }

  // Behind words, the lanterns stay in the empty strip below them (see .breathing-space)
  // and the sky above is kept dark enough to read against.
  const strip = window.innerWidth >= 1024 ? 128 : window.innerWidth >= 768 ? 96 : 64
  const unit = Math.min(height, (view.behindText ? strip * 1.85 : 420) * ratio)
  const half = width / unit / 2
  const floor = (-0.5 * height) / unit
  const across = [0, 1, 2].map((l) => place * 3.1 + l * 5 + (drift / 400) * (0.4 + 0.3 * l))
  const ground = [0.34, 0.22, 0.08].map((y, l) => floor + y + lean * 0.05 * (l + 1))
  const SIZES = [0.13, 0.21, 0.34]

  if (view.scene === 'room') {
    const people = getRoom().people.slice(-MAX_LAMPS)
    // Spread evenly, so lanterns do not land on each other
    const order = people.slice().sort((a, b) => a.x - b.x || (a.id < b.id ? -1 : 1))
    order.forEach((person, i) => {
      const crowd = order.length
      const layer = crowd === 1 ? 2 : hash(person.id) % 3
      const x = ((i + 0.5) / crowd - 0.5) * 2 * half * 0.86
      const size = SIZES[layer] * (crowd > 6 ? 0.8 : 1) * (crowd === 1 ? 1.35 : 1)
      lamps.push({
        x,
        y: ground[layer] + ridge(x + across[layer], layer) + size * 0.44,
        size,
        level: person.breathing ? 0.55 + 0.45 * breath : 0.42 + 0.2 * breath,
        layer,
      })
    })
  } else {
    // Lanterns belong to the hills, so they pass by as the land drifts
    const GAPS = [0.62, 0.95, 1.7]
    for (let layer = 0; layer < 3; layer++) {
      const gap = GAPS[layer]
      const first = Math.floor((across[layer] - half) / gap) - 1
      const end = Math.ceil((across[layer] + half) / gap) + 1
      for (let n = first; n <= end && lamps.length < MAX_LAMPS; n++) {
        const seed = n + layer * 1000
        if (chance(seed) < 0.22) continue
        const worldX = (n + 0.25 + 0.5 * chance(seed + 0.5)) * gap
        const x = worldX - across[layer]
        const size = SIZES[layer] * (0.85 + 0.3 * chance(seed + 0.7))
        if (Math.abs(x) > half + size) continue
        lamps.push({
          x,
          y: ground[layer] + ridge(worldX, layer) + size * 0.44,
          size,
          level: (0.4 + 0.35 * chance(seed + 0.3)) * (0.7 + 0.5 * breath) + 0.3 * warmth * breath,
          layer,
        })
      }
    }
  }
  painter!.paint(view, unit, strip * ratio, across, ground, lamps)
}

const loop = (time: number) => {
  frame = requestAnimationFrame(loop)
  const still = !!reduced && reduced.matches
  const now = Date.now()
  const someone = getRoom().people.some((person) => person.breathing && !person.isMe)
  warmth += ((someone ? 1 : 0) - warmth) * (1 - Math.exp(-(time - last) / 2000))
  last = time
  views.forEach((view) => {
    const every = still ? STILL_FRAME_MS : view.scene === 'paper' ? PAPER_FRAME_MS : FRAME_MS
    if (!view.visible || time - view.drawnAt < every - 4) return
    view.drawnAt = time
    drawView(view, now, still)
  })
}

const halt = () => {
  cancelAnimationFrame(frame)
  frame = 0
}

/** Opens a window onto the world. Returns null where it cannot be drawn, and the CSS night stays. */
export const openWindow = (canvas: HTMLCanvasElement, options: WindowOptions): (() => void) | null => {
  if (!painter) {
    painter = createPainter()
    if (!painter) return null
    painter.canvas.addEventListener('webglcontextlost', () => {
      // Let the CSS night show through instead of a frozen picture
      views.forEach((view) => (view.canvas.style.visibility = 'hidden'))
      views = []
      painter = null
      halt()
    })
  }
  const ctx = canvas.getContext('2d', { alpha: false })
  if (!ctx) return null
  reduced = reduced || window.matchMedia('(prefers-reduced-motion: reduce)')
  watcher =
    watcher ||
    new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) =>
          views.forEach((view) => {
            if (view.canvas === entry.target) view.visible = entry.isIntersecting
          })
        ),
      { rootMargin: '80px' }
    )
  const view: View = { ...options, canvas, ctx, visible: false, drawnAt: -Infinity }
  views.push(view)
  watcher.observe(canvas)
  if (!frame) frame = requestAnimationFrame(loop)
  return () => {
    watcher?.unobserve(canvas)
    views = views.filter((other) => other !== view)
    if (!views.length) halt()
  }
}
