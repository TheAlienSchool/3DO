import * as THREE from 'three'
import { COMMON, facets, material } from './glsl'

const HEIGHT = 3
const TAB = 17 / 70 // the real pattern: four 70 mm sides and a 17 mm tab, 210 mm tall
const WIDTHS = [1, 0.78, 0.56]

/** Paper that glows from within, cut with one day's pattern. */
export const shadeMaterial = (day: number) =>
  material({
    side: THREE.DoubleSide,
    alphaToCoverage: true,
    uniforms: { uCut: { value: day }, uFade: { value: 0 }, uLamplit: { value: 0 }, uOwn: { value: new THREE.Vector3() } },
    vertexShader: `
    varying vec2 vUv; varying vec3 vWorld, vN;
    void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz;
      vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `${COMMON}
    uniform float uCut, uFade, uLamplit; uniform vec3 uOwn;
    varying vec2 vUv; varying vec3 vWorld, vN;
    void main() {
      float open = cutout(uCut, vec2(fract(vUv.x), vUv.y * 3.0), 0.007);
      float side = floor(vUv.x);
      if (side > 3.5) open = 0.0;
      float cover = 1.0 - open;
      // Letting go: the sheet thins into embers
      float grainy = fbm(vUv * vec2(5.0, 14.0) + uCut * 9.0);
      float burn = uFade * 1.25 - grainy;
      cover *= step(burn, 0.12);
      if (cover < 0.02) discard;

      vec3 from = mix(uFlame, uOwn, uLamplit);
      float power = mix(uLit * (0.88 + 0.24 * uBreath), max(uLampI, 2.6 - 2.6 * uHaze) * (0.85 + 0.3 * uBreath), uLamplit);
      vec3 to = from - vWorld;
      float d2 = dot(to, to);
      vec3 view = normalize(cameraPosition - vWorld);
      vec3 n = dot(vN, view) < 0.0 ? -vN : vN;
      float inside = step(0.0, dot(n, to));
      float square = abs(dot(normalize(to), vN));
      float glow = (0.35 + 0.65 * square) / (0.42 + 0.80 * d2);
      float weave = fibre(vUv * vec2(1.0, 3.0));
      float tab = side < 0.5 ? smoothstep(${TAB.toFixed(3)} + 0.006, ${TAB.toFixed(3)} - 0.006, vUv.x) : 0.0;
      float edge = min(fract(vUv.x), 1.0 - fract(vUv.x));
      float fold = smoothstep(0.022, 0.0, edge);
      float hem = smoothstep(0.03, 0.0, min(vUv.y, 1.0 - vUv.y) * 3.0);
      float rim = smoothstep(0.0, 1.0, open) ;
      float heat = glow * power * weave * (1.0 - 0.30 * tab) * (1.0 - 0.32 * fold) * (1.0 - 0.25 * hem);
      vec3 colour = mix(vec3(0.98, 0.33, 0.07), vec3(1.0, 0.60, 0.25), smoothstep(0.12, 1.1, heat)) * heat * mix(0.56, 1.9, inside);
      vec3 cool = vec3(0.045, 0.082, 0.092) * (0.35 + 1.1 * max(dot(n, normalize(MOON)), 0.0)) * weave;
      colour += cool * (1.0 - inside * 0.7) + uLamplit * GOLD * (1.0 - uHaze) * 0.42 * weave;
      colour += vec3(1.0, 0.35, 0.08) * smoothstep(-0.10, 0.12, burn) * 1.6 * step(0.001, uFade);
      gl_FragColor = vec4(atmosphere(colour, vWorld), cover);
    }`,
  })

/** One A4 sheet that folds into a shade, and opens again. */
const createShade = (index: number) => {
  const width = WIDTHS[index]
  const paper = shadeMaterial(index)
  const root = new THREE.Group()
  const turn = new THREE.Group()
  root.add(turn)
  const hinges: THREE.Group[] = []
  let parent = turn
  for (let side = 0; side < 5; side++) {
    const wide = side === 4 ? TAB : 1
    const panel = new THREE.PlaneGeometry(wide * width, HEIGHT - index * 0.06, 1, 1)
    panel.translate((wide * width) / 2, HEIGHT / 2, 0)
    const uv = panel.attributes.uv
    for (let i = 0; i < uv.count; i++) uv.setX(i, side + Math.min(uv.getX(i) * wide, 0.9999))
    const hinge = new THREE.Group()
    if (side) hinge.position.x = width
    hinge.add(new THREE.Mesh(panel, paper))
    parent.add(hinge)
    hinges.push(hinge)
    parent = hinge
  }
  return {
    root,
    /** 0 is a closed shade. 1 is a flat sheet, let go. */
    open(amount: number, time: number) {
      const fold = 1 - Math.min(1, amount * 1.35)
      const eased = fold * fold * (3 - 2 * fold)
      hinges.forEach((hinge, i) => (hinge.rotation.y = i ? (Math.PI / 2) * eased * (i === 4 ? 0.995 : 1) : 0))
      const away = Math.max(0, amount - 0.25) / 0.75
      turn.position.set(-width / 2 - width * 1.5 * (1 - eased), away * away * 2.6, (width / 2) * eased - (1 - eased) * 1.1)
      turn.rotation.z = away * 0.16 * Math.sin(time * 0.5 + index)
      turn.rotation.x = -away * 0.5
      paper.uniforms.uFade.value = Math.max(0, (amount - 0.42) / 0.58)
      root.visible = amount < 0.995
    },
  }
}

export const createLantern = () => {
  const group = new THREE.Group()
  const shades = WIDTHS.map((_, i) => createShade(i))
  shades.forEach((shade) => group.add(shade.root))

  const wax = new THREE.CylinderGeometry(0.105, 0.115, 0.82, 28, 6)
  wax.translate(0, 0.41, 0)
  const lip = wax.attributes.position
  for (let i = 0; i < lip.count; i++)
    if (lip.getY(i) > 0.8) lip.setY(i, 0.815 + 0.022 * Math.sin(Math.atan2(lip.getX(i), lip.getZ(i)) * 3 + 1))
  wax.computeVertexNormals()
  const candle = new THREE.Mesh(
    wax,
    material({
      vertexShader: `varying vec3 vWorld, vN; varying float vY; void main() { vY = position.y; vN = normal; vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `${COMMON}
      varying vec3 vWorld, vN; varying float vY;
      void main() {
        float melt = exp(-(0.83 - vY) * 5.2);
        vec3 colour = mix(vec3(0.55, 0.11, 0.02), vec3(1.0, 0.56, 0.22), melt) * (0.06 + 1.15 * melt) * uLit;
        colour += vec3(0.030, 0.042, 0.043) * (0.5 + 0.5 * dot(vN, normalize(MOON)));
        gl_FragColor = vec4(atmosphere(colour, vWorld), 1.0);
      }`,
    })
  )
  const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.009, 0.1, 6), new THREE.MeshBasicMaterial({ color: 0x120a06 }))
  wick.position.y = 0.86

  const flameQuad = new THREE.PlaneGeometry(0.5, 0.8)
  flameQuad.translate(0, 0.27, 0)
  const lean = { value: new THREE.Vector2() }
  const flame = new THREE.Mesh(
    flameQuad,
    material({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uLean: lean },
      vertexShader: `varying vec2 vUv; void main() { vUv = uv;
        vec4 at = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        vec3 up = mat3(viewMatrix) * vec3(0.0, 1.0, 0.0);
        at.xyz += vec3(1.0, 0.0, 0.0) * position.x + normalize(vec3(up.x, up.y, 0.0) + vec3(0.0, 0.0001, 0.0)) * position.y;
        gl_Position = projectionMatrix * at; }`,
      fragmentShader: `${COMMON}
      uniform vec2 uLean; varying vec2 vUv;
      void main() {
        float tall = mix(0.20, 0.74, uLit) * (0.93 + 0.10 * uBreath);
        float y = (vUv.y - 0.045) / tall;
        float x = (vUv.x - 0.5) * 0.5;
        float up = clamp(y, 0.0, 1.0);
        float sway = (noise(vec2(uTime * 1.3, y * 1.6 - uTime * 1.9)) - 0.5) * 0.075 + uLean.x * 0.16;
        x -= sway * up * up;
        float body = 0.074 * mix(0.45, 1.0, uLit) * pow(max(up, 0.0001), 0.42) * pow(max(1.0 - up, 0.0), 0.62) * 1.75;
        float d = abs(x) - body;
        float in_ = step(0.0, y) * step(y, 1.0);
        float shape = smoothstep(0.012, -0.022, d) * in_;
        float core = smoothstep(0.004, -0.050, d) * in_ * smoothstep(0.02, 0.35, up);
        vec3 colour = mix(vec3(1.0, 0.30, 0.04), vec3(1.0, 0.68, 0.30), core) * shape * 3.0;
        colour += vec3(1.0, 0.86, 0.60) * core * 3.8 * (1.0 - 0.45 * up);
        colour += vec3(0.05, 0.16, 0.62) * smoothstep(0.16, 0.0, up) * shape * 1.2;
        vec2 h = vec2((vUv.x - 0.5) * 1.6, (vUv.y - 0.30) * 1.5);
        float halo = max(exp(-dot(h, h) * 9.0) - 0.10, 0.0);
        colour += GOLD * halo * 0.42;
        gl_FragColor = vec4(colour * (0.18 + 0.82 * uLit), 1.0);
      }`,
    })
  )
  flame.position.y = 0.88
  flame.renderOrder = 5
  group.add(candle, wick, flame)

  // What we carry: paper stones, held in the air until we set them down
  const stones = new THREE.Group()
  const SPOTS = [[1.5, 1.15, 0.34], [1.25, -1.2, 0.3], [-1.2, 1.05, 0.3], [-0.9, -1.6, 0.34], [2.35, -0.2, 0.5], [-1.75, -1.75, 0.42]]
  const stonePaper = sculptureMaterial(0)
  SPOTS.forEach(([x, z, size], i) => {
    const mesh = new THREE.Mesh(stoneGeometry(i + 3), stonePaper)
    mesh.position.set(x, size * 0.45, z)
    mesh.scale.set(size, size * 0.72, size * 0.9)
    mesh.rotation.y = i * 1.7
    mesh.userData = { x, z, size, i }
    stones.add(mesh)
  })
  group.add(stones)

  return {
    group,
    lean: lean.value,
    pose(open: number[], hold: number, time: number) {
      shades.forEach((shade, i) => shade.open(open[i], time))
      stones.children.forEach((stone) => {
        const { size, i } = stone.userData
        const up = hold * (0.5 + 0.16 * i)
        stone.position.y = size * 0.42 + up + hold * 0.07 * Math.sin(time * 0.6 + i * 2)
        stone.rotation.x = hold * 0.4 * Math.sin(time * 0.2 + i)
      })
    },
    turn(angle: number) {
      shades.forEach((shade) => (shade.root.rotation.y = angle))
    },
  }
}

export const stoneGeometry = (seed: number) => {
  const ball = new THREE.IcosahedronGeometry(1, 1)
  const at = ball.attributes.position
  for (let i = 0; i < at.count; i++) {
    const x = at.getX(i), y = at.getY(i), z = at.getZ(i)
    const k = 1 + 0.17 * Math.sin(x * 3.1 + seed * 2.3) + 0.13 * Math.sin(z * 4.3 + y * 2.2 + seed)
    at.setXYZ(i, x * k, y * k, z * k)
  }
  return facets(ball)
}

/** Folded paper for the things that stand on the hills. through: how much light it lets pass. */
export const sculptureMaterial = (through: number) =>
  material({
    side: THREE.DoubleSide,
    uniforms: { uThrough: { value: through } },
    vertexShader: `
    attribute vec3 aEdge; attribute float aTone; attribute float aPart;
    varying vec3 vWorld, vEdge, vN; varying float vTone, vPart;
    void main() { vEdge = aEdge; vTone = aTone; vPart = aPart; vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz;
      vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `${COMMON}
    uniform float uThrough;
    varying vec3 vWorld, vEdge, vN; varying float vTone, vPart;
    void main() {
      vec3 view = normalize(cameraPosition - vWorld);
      vec3 n = dot(vN, view) < 0.0 ? -vN : vN;
      float weave = fibre(vWorld.xy * 0.8 + vWorld.zz * 0.5);
      vec3 paper = mix(vec3(0.34, 0.29, 0.22), vec3(0.52, 0.45, 0.35), vTone) * weave;
      float moon = max(dot(n, normalize(MOON)), 0.0);
      vec3 colour = paper * vec3(0.13, 0.24, 0.29) * (0.14 + 0.9 * moon);
      vec3 warm = candle(vWorld, n) * 1.1 + lamp(vWorld, n, uThrough) * 1.25;
      warm *= 1.0 + vPart * (0.4 + 0.8 * uBreath);
      colour += paper * warm;
      // From above, each one shows its own light
      colour += paper * GOLD * (1.0 - uHaze) * (1.6 + vTone + 0.8 * uBreath);
      vec3 e = smoothstep(vec3(0.0), fwidth(vEdge) * 1.4, vEdge);
      float crease = 1.0 - min(e.x, min(e.y, e.z));
      colour += crease * (0.004 + 0.16 * paper * warm);
      gl_FragColor = vec4(atmosphere(colour, vWorld), 1.0);
    }`,
  })
