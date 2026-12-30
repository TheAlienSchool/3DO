import * as THREE from 'three'
import { COMMON, facets, material } from './glsl'

const fract = (n: number) => n - Math.floor(n)
export const rand = (n: number) => fract(Math.sin(n * 127.1 + 11.7) * 43758.5453)
const lattice = (x: number, z: number) => rand(x * 1.13 + z * 57.31)
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
const noise = (x: number, z: number) => {
  const i = Math.floor(x), k = Math.floor(z)
  const u = smooth(0, 1, x - i), v = smooth(0, 1, z - k)
  const a = lattice(i, k), b = lattice(i + 1, k), c = lattice(i, k + 1), d = lattice(i + 1, k + 1)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}

/** Each page stands somewhere around the same hills, within sight of the same light. */
export const PLACE_RADIUS = 24
export const PLACES = 9
export const placeAt = (index: number) => {
  const angle = (index / PLACES) * Math.PI * 2 + 0.35
  return { angle, x: Math.sin(angle) * PLACE_RADIUS, z: Math.cos(angle) * PLACE_RADIUS }
}

const raw = (x: number, z: number) => {
  const r = Math.hypot(x, z)
  const rise = smooth(5, 17, r)
  const ridge = 1 - Math.abs(noise(x * 0.085 + 40, z * 0.085 + 9) * 2 - 1)
  const roll = noise(x * 0.19 + 3, z * 0.19 + 71)
  const rim = smooth(26, 58, r)
  return rise * (ridge * 3.4 + roll * 1.5 - 2.5) + rim * (4 + 9 * noise(x * 0.06, z * 0.06 + 30)) + 0.16 * (noise(x * 0.9, z * 0.9) - 0.5)
}

export const heightAt = (x: number, z: number) => {
  let h = raw(x, z)
  for (let i = 0; i < PLACES; i++) {
    const p = placeAt(i)
    const near = 1 - smooth(3.2, 9.5, Math.hypot(x - p.x, z - p.z))
    if (near > 0) h += (0.1 * raw(p.x, p.z) + 0.5 - h) * near
  }
  return h
}

export const createLand = (detail: number) => {
  const group = new THREE.Group()
  const SPAN = 132

  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(118, 32, 20),
    material({
      side: THREE.BackSide,
      depthWrite: false,
      vertexShader: `varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `${COMMON}
      varying vec3 vDir;
      void main() {
        vec3 dir = normalize(vDir);
        vec3 colour = skyColour(dir);
        vec2 sphere = vec2(atan(dir.x, dir.z) * 26.0, asin(dir.y) * 26.0);
        float fade = smoothstep(0.03, 0.4, dir.y);
        for (int i = 0; i < 2; i++) {
          vec2 g = sphere * (i == 0 ? 1.0 : 2.3) + float(i) * 31.0;
          vec2 cell = floor(g);
          float pick = hash(cell);
          vec2 at = vec2(hash(cell + 4.0), hash(cell + 13.0)) * 0.7 + 0.15;
          float glint = smoothstep(0.075, 0.0, distance(fract(g), at)) * step(0.80, pick);
          colour += vec3(0.75, 0.88, 1.0) * glint * fade * (0.12 + 0.8 * pow(hash(cell + 7.0), 5.0)) * (0.8 + 0.2 * sin(uTime * 0.7 + pick * 90.0));
        }
        colour += vec3(0.012, 0.022, 0.027) * pow(fbm(dir.xz / (dir.y + 0.35) * 2.4 + 9.0), 3.0) * 3.0 * fade;
        colour += GOLD * air(cameraPosition, dir, 110.0, uFlame, 0.5) * 0.019 * uLit * (0.85 + 0.3 * uBreath);
        colour += GOLD * air(cameraPosition, dir, 110.0, uLamp, 0.35) * 0.021 * uLampI;
        gl_FragColor = vec4(colour, 1.0);
      }`,
    })
  )
  sky.frustumCulled = false
  sky.renderOrder = -10

  // Lanterns waiting on the hills
  const spots: THREE.Vector4[] = []
  for (let i = 0; spots.length < 150 && i < 4000; i++) {
    const r = 9 + 44 * Math.pow(rand(i + 0.3), 0.8)
    const a = rand(i + 0.6) * Math.PI * 2
    const x = Math.sin(a) * r, z = Math.cos(a) * r
    if (spots.some((s) => Math.hypot(s.x - x, s.z - z) < 1.7)) continue
    let clear = true
    for (let k = 0; k < PLACES; k++) {
      const p = placeAt(k)
      if (Math.hypot(p.x - x, p.z - z) < 4.2) clear = false
    }
    if (clear) spots.push(new THREE.Vector4(x, heightAt(x, z), z, 0.34 + 0.3 * rand(i + 0.9)))
  }

  const plane = new THREE.PlaneGeometry(SPAN, SPAN, detail, detail)
  plane.rotateX(-Math.PI / 2)
  const place = plane.attributes.position as THREE.BufferAttribute
  const step = SPAN / detail
  for (let i = 0; i < place.count; i++) {
    let x = place.getX(i), z = place.getZ(i)
    // Smaller folds near the middle, broad ones far away
    const pull = 0.35 + 0.65 * Math.min(1, Math.hypot(x, z) / 60)
    x = (x + (rand(i) - 0.5) * step * 0.85) * pull
    z = (z + (rand(i + 0.5) - 0.5) * step * 0.85) * pull
    place.setXYZ(i, x, heightAt(x, z), z)
  }
  const pos = place
  const glow = new Float32Array(pos.count)
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i)
    let sum = 0
    for (let k = 0; k < spots.length; k++) {
      const s = spots[k]
      const d = (s.x - x) * (s.x - x) + (s.y + 0.4 - y) * (s.y + 0.4 - y) + (s.z - z) * (s.z - z)
      if (d < 16) sum += (s.w * 0.55) / (0.35 + d)
    }
    glow[i] = Math.min(sum, 1.2)
  }
  plane.setAttribute('aGlow', new THREE.BufferAttribute(glow, 1))
  const folded = facets(plane)

  const land = new THREE.Mesh(
    folded,
    material({
      vertexShader: `
      attribute vec3 aEdge; attribute float aTone, aGlow;
      varying vec3 vWorld, vEdge, vNormal_; varying float vTone, vGlow;
      void main() { vWorld = position; vEdge = aEdge; vNormal_ = normal; vTone = aTone; vGlow = aGlow;
        gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `${COMMON}
      varying vec3 vWorld, vEdge, vNormal_; varying float vTone, vGlow;
      void main() {
        vec3 n = normalize(vNormal_);
        vec3 paper = mix(vec3(0.020, 0.066, 0.076), vec3(0.046, 0.122, 0.132), vTone * 0.8 + 0.2 * noise(vWorld.xz * 2.0));
        paper *= fibre(vWorld.xz * 0.35);
        float moon = max(dot(n, normalize(MOON)), 0.0);
        vec3 light = vec3(0.30, 0.52, 0.62) * (0.16 + 1.15 * moon * moon);
        float far = distance(vWorld, cameraPosition);
        float lit = smoothstep(0.0, 6.0, uWave - length(vWorld.xz));
        vec3 warm = candle(vWorld, n) * 5.2 + lamp(vWorld, n, 0.0) * 4.4 + GOLD * vGlow * lit * (0.9 + 0.7 * uBreath + 0.8 * uWarm) * 2.6;
        vec3 colour = paper * light + (paper * 0.55 + 0.020) * warm;
        vec3 w = fwidth(vEdge);
        vec3 e = smoothstep(vec3(0.0), w * 1.3, vEdge);
        float crease = 1.0 - min(e.x, min(e.y, e.z));
        colour += crease * exp(-far * 0.10) * (vec3(0.012, 0.026, 0.030) + warm * 0.035);
        // The light's own front, crossing the hills
        float front = exp(-pow((length(vWorld.xz) - uWave) * 0.55, 2.0)) * step(0.5, uWave) * smoothstep(60.0, 20.0, uWave);
        colour += GOLD * front * 0.10;
        gl_FragColor = vec4(atmosphere(colour, vWorld), 1.0);
      }`,
    })
  )
  land.frustumCulled = false
  group.add(sky, land)
  return { group, spots }
}

const LAMP_VERTEX = `
attribute vec4 aSpot; attribute vec3 aHow;
uniform float uPeople;
varying vec3 vAt, vWorld, vN; varying float vLevel;
void main() {
  vAt = position;
  float turn = aHow.x * 6.283;
  mat2 r = mat2(cos(turn), -sin(turn), sin(turn), cos(turn));
  vec3 p = position; p.xz *= 1.0 - 0.10 * p.y; p.xz = r * p.xz;
  vWorld = aSpot.xyz + p * aSpot.w;
  vN = normal; vN.xz = r * vN.xz;
  vLevel = uPeople > 0.5 ? aHow.z : smoothstep(0.0, 3.0, uWave - length(aSpot.xz)) * (0.45 + 0.5 * aHow.y);
  gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
}`

/** Small lanterns, drawn all at once. */
export const createLights = (spots: THREE.Vector4[], people: boolean) => {
  const box = new THREE.BoxGeometry(0.62, 1.5, 0.62)
  box.translate(0, 0.75, 0)
  const geometry = new THREE.InstancedBufferGeometry()
  geometry.index = box.index
  geometry.setAttribute('position', box.attributes.position)
  geometry.setAttribute('normal', box.attributes.normal)
  const spot = new Float32Array(spots.length * 4)
  const how = new Float32Array(spots.length * 3)
  spots.forEach((s, i) => {
    spot.set([s.x, s.y - 0.03, s.z, s.w], i * 4)
    how.set([rand(i + 0.1), rand(i + 0.2), 0], i * 3)
  })
  const aSpot = new THREE.InstancedBufferAttribute(spot, 4)
  const aHow = new THREE.InstancedBufferAttribute(how, 3)
  geometry.setAttribute('aSpot', aSpot)
  geometry.setAttribute('aHow', aHow)
  geometry.instanceCount = spots.length
  const uniforms = { uPeople: { value: people ? 1 : 0 } }
  const mesh = new THREE.Mesh(
    geometry,
    material({
      uniforms,
      vertexShader: `${COMMON}${LAMP_VERTEX}`,
      fragmentShader: `${COMMON}
      varying vec3 vAt, vWorld, vN; varying float vLevel;
      void main() {
        if (uPeopleHide(vLevel)) discard;
        float swell = 0.62 + 0.55 * uBreath + 0.5 * uWarm;
        float heart = exp(-dot(vec2(length(vAt.xz) * 0.9, vAt.y - 0.45), vec2(length(vAt.xz) * 0.9, vAt.y - 0.45)) * 2.1);
        float edge = smoothstep(0.31, 0.27, min(abs(vAt.x), abs(vAt.z)) + 0.0);
        vec3 colour = mix(vec3(0.95, 0.30, 0.07), vec3(1.0, 0.66, 0.30), heart) * heart * 2.1 * vLevel * swell * (0.7 + 0.3 * edge);
        colour += vec3(0.010, 0.026, 0.030) * (0.6 + max(dot(vN, normalize(MOON)), 0.0) * 2.0);
        gl_FragColor = vec4(atmosphere(colour, vWorld), 1.0);
      }`.replace('uPeopleHide(vLevel)', people ? 'vLevel < 0.01' : 'false'),
    })
  )
  mesh.frustumCulled = false

  const halo = new THREE.InstancedBufferGeometry()
  const quad = new THREE.PlaneGeometry(1, 1)
  halo.index = quad.index
  halo.setAttribute('position', quad.attributes.position)
  halo.setAttribute('aSpot', aSpot)
  halo.setAttribute('aHow', aHow)
  halo.instanceCount = spots.length
  const glow = new THREE.Mesh(
    halo,
    material({
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `${COMMON}
      attribute vec4 aSpot; attribute vec3 aHow; uniform float uPeople;
      varying vec2 vAt; varying float vLevel;
      void main() {
        vAt = position.xy * 2.0;
        vLevel = uPeople > 0.5 ? aHow.z : smoothstep(0.0, 3.0, uWave - length(aSpot.xz)) * (0.45 + 0.5 * aHow.y);
        vec4 view = viewMatrix * vec4(aSpot.xyz + vec3(0.0, aSpot.w * 0.6, 0.0), 1.0);
        vLevel *= exp(-pow(-view.z / 52.0, 2.0)) * smoothstep(1.0, 4.0, -view.z);
        view.xy += position.xy * aSpot.w * (6.0 + 1.6 * uBreath);
        view.z += aSpot.w * 0.6;
        gl_Position = projectionMatrix * view;
      }`,
      fragmentShader: `${COMMON}
      varying vec2 vAt; varying float vLevel;
      void main() {
        float d = dot(vAt, vAt);
        float a = max(exp(-d * 4.5) - 0.012, 0.0);
        gl_FragColor = vec4(GOLD * a * vLevel * (0.13 + 0.09 * uBreath + 0.12 * uWarm), 1.0);
      }`,
    })
  )
  glow.frustumCulled = false
  const group = new THREE.Group()
  group.add(mesh, glow)
  return {
    group,
    /** Sets how brightly each one burns. Zero removes it. */
    setLevels(levels: number[], ease: number) {
      let moved = false
      for (let i = 0; i < spots.length; i++) {
        const now = how[i * 3 + 2]
        const next = now + ((levels[i] || 0) - now) * ease
        if (Math.abs(next - now) > 0.0005) moved = true
        how[i * 3 + 2] = next < 0.004 && !levels[i] ? 0 : next
      }
      if (moved) aHow.needsUpdate = true
    },
  }
}
