import * as THREE from 'three'

const VERTEX = `varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`

/** The last pass: glow, warmth, grain, and the paper veil that turns between places. */
export const createLens = (renderer: THREE.WebGLRenderer) => {
  const float = renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float')
  const type = float ? THREE.HalfFloatType : THREE.UnsignedByteType
  const plain = { type, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }
  const scene = new THREE.WebGLRenderTarget(1, 1, { type, samples: 4 })
  const glow = [0, 1, 2, 3].map(() => new THREE.WebGLRenderTarget(1, 1, plain))
  const camera = new THREE.Camera()
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2))
  quad.frustumCulled = false
  const stage = new THREE.Scene()
  stage.add(quad)

  const down = new THREE.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: { uMap: { value: null }, uTexel: { value: new THREE.Vector2() }, uFirst: { value: 0 } },
    vertexShader: VERTEX,
    fragmentShader: `
    uniform sampler2D uMap; uniform vec2 uTexel; uniform float uFirst; varying vec2 vUv;
    vec3 tap(vec2 o) { return min(texture2D(uMap, vUv + o * uTexel).rgb, vec3(12.0)); }
    void main() {
      vec3 c = tap(vec2(0.0)) * 4.0 + (tap(vec2(1.5)) + tap(vec2(-1.5)) + tap(vec2(1.5, -1.5)) + tap(vec2(-1.5, 1.5))) * 2.0
        + tap(vec2(3.0, 0.0)) + tap(vec2(-3.0, 0.0)) + tap(vec2(0.0, 3.0)) + tap(vec2(0.0, -3.0));
      c /= 16.0;
      if (uFirst > 0.5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(0.35, 1.3, l); }
      gl_FragColor = vec4(c, 1.0);
    }`,
  })
  const finish = new THREE.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: {
      uMap: { value: scene.texture }, uA: { value: glow[0].texture }, uB: { value: glow[1].texture },
      uC: { value: glow[2].texture }, uD: { value: glow[3].texture },
      uTime: { value: 0 }, uVeil: { value: 0 }, uAspect: { value: 1 }, uFade: { value: 0 }, uSoft: { value: 0 },
    },
    vertexShader: VERTEX,
    fragmentShader: `
    uniform sampler2D uMap, uA, uB, uC, uD; uniform float uTime, uVeil, uAspect, uFade, uSoft; varying vec2 vUv;
    float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
    float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
    void main() {
      vec2 at = vec2((vUv.x - 0.5) * uAspect, vUv.y - 0.5);
      // Paper fibres bend the light as the veil passes
      float fibre = noise(at * vec2(3.0, 11.0) + uTime * 0.15) + 0.5 * noise(at * vec2(16.0, 44.0));
      float edge = uVeil * smoothstep(0.05, 0.85, length(at) + 0.25 * fibre);
      vec2 bend = vec2(noise(at * 7.0 + 3.0) - 0.5, noise(at * 7.0 + 17.0) - 0.5) * 0.07 * edge;
      vec2 uv = vUv + bend;
      vec2 split = (vUv - 0.5) * (0.0009 + 0.010 * edge);
      vec3 c = vec3(texture2D(uMap, uv + split).r, texture2D(uMap, uv).g, texture2D(uMap, uv - split).b);
      vec3 soft = texture2D(uA, uv).rgb * 0.34 + texture2D(uB, uv).rgb * 0.30 + texture2D(uC, uv).rgb * 0.26 + texture2D(uD, uv).rgb * 0.24;
      soft *= 1.0 - 0.75 * uSoft;
      c = mix(c, texture2D(uB, uv).rgb * 0.7 + c * 0.5, edge * 0.6) + soft * 0.62;
      c += vec3(0.50, 0.25, 0.09) * edge * edge * (0.35 + 0.45 * fibre) * 0.55;
      c *= 1.0 - 0.42 * pow(length(at) / length(vec2(uAspect, 1.0) * 0.5), 2.4);
      // Softer: dimmer lights, quieter colour, smooth edges between them
      c = mix(c, mix(vec3(dot(c, vec3(0.3, 0.59, 0.11))), c, 0.62) * 0.5 / (1.0 + 0.45 * c), uSoft);
      c *= 1.18;
      c = clamp((c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14), 0.0, 1.0);
      c = pow(c, vec3(1.0 / 2.2));
      c += (hash(gl_FragCoord.xy + fract(uTime) * 91.0) - 0.5) * 0.022 * (1.0 - uSoft);
      gl_FragColor = vec4(c * uFade, 1.0);
    }`,
  })

  return {
    uniforms: finish.uniforms,
    resize(width: number, height: number) {
      scene.setSize(width, height)
      glow.forEach((target, i) => target.setSize(Math.max(2, width >> (i + 2)), Math.max(2, height >> (i + 2))))
      finish.uniforms.uAspect.value = width / height
    },
    /** Lets the graphics card prepare every material on its own time, so the page stays responsive. */
    prepare(world: THREE.Scene, eye: THREE.Camera) {
      renderer.setRenderTarget(scene)
      const parts = [renderer.compileAsync(world, eye)]
      quad.material = down
      renderer.setRenderTarget(glow[0])
      parts.push(renderer.compileAsync(stage, camera))
      quad.material = finish
      renderer.setRenderTarget(null)
      parts.push(renderer.compileAsync(stage, camera))
      return Promise.all(parts)
    },
    render(world: THREE.Scene, eye: THREE.Camera) {
      renderer.setRenderTarget(scene)
      renderer.render(world, eye)
      quad.material = down
      let source: THREE.WebGLRenderTarget = scene
      glow.forEach((target, i) => {
        down.uniforms.uMap.value = source.texture
        // Step on the small target's own grid, so nothing is skipped
        down.uniforms.uTexel.value.set(0.5 / target.width, 0.5 / target.height)
        down.uniforms.uFirst.value = i ? 0 : 1
        renderer.setRenderTarget(target)
        renderer.render(stage, camera)
        source = target
      })
      quad.material = finish
      renderer.setRenderTarget(null)
      renderer.render(stage, camera)
    },
    dispose() {
      scene.dispose()
      glow.forEach((target) => target.dispose())
    },
  }
}
