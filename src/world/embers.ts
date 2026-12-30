import * as THREE from 'three'
import { COMMON, material } from './glsl'
import { heightAt } from './land'

/** Embers that travel with us and settle on whatever we came to see. */
export const createEmbers = (count: number) => {
  const from = new Float32Array(count * 3)
  const to = new Float32Array(count * 3)
  const seed = new Float32Array(count * 4)
  for (let i = 0; i < seed.length; i++) seed[i] = Math.random()

  /** Loose in the air around the lantern */
  const field = () => {
    const out = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 1.6 + 13 * Math.pow(Math.random(), 1.5)
      const a = Math.random() * Math.PI * 2
      const x = Math.sin(a) * r, z = Math.cos(a) * r
      out.set([x, heightAt(x, z) + 0.05 + 5.5 * Math.pow(Math.random(), 2), z], i * 3)
    }
    return out
  }
  to.set(field())
  from.set(to)

  const geometry = new THREE.BufferGeometry()
  const aFrom = new THREE.BufferAttribute(from, 3)
  const aTo = new THREE.BufferAttribute(to, 3)
  geometry.setAttribute('position', aTo)
  geometry.setAttribute('aFrom', aFrom)
  geometry.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4))
  const uniforms = { uMix: { value: 1 }, uSize: { value: 1 }, uLoose: { value: 1 }, uAmount: { value: 1 } }
  const points = new THREE.Points(
    geometry,
    material({
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `${COMMON}
      attribute vec3 aFrom; attribute vec4 aSeed;
      uniform float uMix, uSize, uLoose, uAmount;
      varying float vGlow;
      void main() {
        float start = aSeed.x * 0.42;
        float t = smoothstep(start, start + 0.58, uMix);
        vec3 p = mix(aFrom, position, t);
        float fly = sin(t * 3.14159);
        float span = min(distance(aFrom, position) * 0.16, 5.0);
        p.y += fly * span * (0.5 + 0.9 * aSeed.y);
        p += fly * span * 0.5 * vec3(sin(aSeed.z * 40.0 + t * 6.0), sin(aSeed.y * 40.0 + t * 5.0) * 0.5, cos(aSeed.w * 40.0 + t * 6.0));
        float loose = mix(step(0.80, aSeed.w) * 1.6 + 0.06, 1.0, uLoose);
        float life = uTime * (0.10 + 0.16 * aSeed.z);
        p += loose * vec3(sin(life * 3.1 + aSeed.x * 60.0), sin(life * 2.3 + aSeed.y * 60.0) * 0.8, cos(life * 2.7 + aSeed.z * 60.0)) * (0.16 + 0.35 * aSeed.y);
        vec4 view = viewMatrix * vec4(p, 1.0);
        float near = -view.z;
        gl_Position = projectionMatrix * view;
        gl_PointSize = clamp(uSize * (0.010 + 0.026 * pow(aSeed.w, 7.0)) * (1.0 + 0.8 * fly) / near, 1.0, 40.0);
        float twinkle = 0.55 + 0.45 * sin(uTime * (0.6 + 1.6 * aSeed.y) + aSeed.x * 80.0);
        vGlow = uAmount * twinkle * (0.40 + 0.35 * uBreath + 1.1 * fly) * smoothstep(0.4, 1.6, near) * exp(-near * 0.022);
        vGlow *= mix(1.0, smoothstep(9.0, 1.0, distance(p, uFlame)) * uLit + 0.10, uLoose);
      }`,
      fragmentShader: `${COMMON}
      varying float vGlow;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float a = smoothstep(1.0, 0.0, d); a *= a;
        gl_FragColor = vec4(mix(vec3(1.0, 0.42, 0.12), vec3(1.0, 0.80, 0.50), a) * a * vGlow * 1.6, 1.0);
      }`,
    })
  )
  points.frustumCulled = false
  points.renderOrder = 6

  return {
    points,
    uniforms,
    field,
    send(next: Float32Array) {
      const mix = uniforms.uMix.value
      for (let i = 0; i < count; i++) {
        const start = seed[i * 4] * 0.42
        const x = Math.min(1, Math.max(0, (mix - start) / 0.58))
        const t = x * x * (3 - 2 * x)
        for (let k = i * 3; k < i * 3 + 3; k++) from[k] += (to[k] - from[k]) * t
      }
      to.set(next)
      aFrom.needsUpdate = true
      aTo.needsUpdate = true
      uniforms.uMix.value = 0
    },
  }
}
