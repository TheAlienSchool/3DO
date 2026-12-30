import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { facets } from './glsl'
import { sculptureMaterial, shadeMaterial, stoneGeometry } from './lantern'
import { heightAt, placeAt } from './land'

type Put = { at?: [number, number, number]; turn?: [number, number, number]; size?: [number, number, number]; part?: number }

/** Folds a shape, sets it down, and marks how much it glows by itself. */
const put = (shape: THREE.BufferGeometry, { at = [0, 0, 0], turn = [0, 0, 0], size = [1, 1, 1], part = 0 }: Put = {}) => {
  shape.applyMatrix4(
    new THREE.Matrix4().compose(new THREE.Vector3(...at), new THREE.Quaternion().setFromEuler(new THREE.Euler(...turn)), new THREE.Vector3(...size))
  )
  const folded = facets(shape)
  folded.setAttribute('aPart', new THREE.BufferAttribute(new Float32Array(folded.attributes.position.count).fill(part), 1))
  folded.deleteAttribute('uv')
  return folded
}

/** A sheet folded back and forth along its length. */
const ribbon = (length: number, wide: number, folds: number, shape: (t: number) => [number, number, number]) => {
  const plane = new THREE.PlaneGeometry(1, 1, folds, 2)
  const at = plane.attributes.position
  for (let i = 0; i < at.count; i++) {
    const t = at.getX(i) + 0.5
    const across = at.getY(i)
    const fold = Math.round(t * folds) % 2 ? 0.09 : -0.09
    const [x, y, z] = shape(t)
    at.setXYZ(i, x * length, y + fold + (across === 0 ? 0.07 : 0), z + across * wide)
  }
  return plane
}

const stones = () =>
  [
    [0.02, 0.44, 0, 1.18, 0.5], [-0.09, 1.16, 0.04, 0.88, 0.39], [0.08, 1.74, -0.03, 0.64, 0.31],
    [-0.03, 2.2, 0.02, 0.44, 0.23], [0.04, 2.55, 0, 0.26, 0.17],
  ].map(([x, y, z, wide, tall], i) => put(stoneGeometry(i * 1.9 + 1), { at: [x, y, z], size: [wide, tall, wide * 0.86], turn: [0, i * 1.3, 0.05 * (i % 2 ? 1 : -1)] }))

const river = () =>
  [0, 1, 2, 3].map((i) =>
    put(
      ribbon(6.4, 0.62 - i * 0.06, 34, (t) => [
        t - 0.5,
        0.35 + i * 0.52 + 0.34 * Math.sin(t * 7.2 + i * 0.75) * (0.5 + 0.5 * Math.sin(t * Math.PI)),
        -0.9 + i * 0.5 + 0.55 * Math.sin(t * 5.1 + i * 0.5),
      ])
    )
  )

const door = () => {
  const outline = (w: number, h: number, path: THREE.Path) => {
    path.moveTo(-w, 0)
    path.lineTo(-w, h)
    for (let i = 1; i <= 8; i++) path.lineTo(-w * Math.cos((Math.PI * i) / 8), h + w * Math.sin((Math.PI * i) / 8))
    path.lineTo(w, 0)
    path.lineTo(-w, 0)
  }
  const frame = new THREE.Shape()
  outline(1.32, 1.9, frame)
  const hole = new THREE.Path()
  outline(0.94, 1.86, hole)
  frame.holes.push(hole)
  const leaf = new THREE.Shape()
  leaf.moveTo(0, 0)
  leaf.lineTo(0, 2.79)
  for (let i = 1; i <= 4; i++) leaf.lineTo(0.92 * Math.sin((Math.PI * i) / 8), 1.86 + 0.92 * Math.cos((Math.PI * i) / 8))
  leaf.lineTo(0.92, 0)
  const thin = { depth: 0.05, bevelEnabled: false }
  const left = new THREE.ExtrudeGeometry(leaf, thin)
  left.translate(-0.92, 0, 0)
  const right = new THREE.ExtrudeGeometry(leaf, thin)
  right.scale(-1, 1, 1)
  right.translate(0.92, 0, 0)
  const parts = [
    put(new THREE.ExtrudeGeometry(frame, { depth: 0.32, bevelEnabled: false }), { at: [0, 0.2, -0.16] }),
    put(right, { at: [-0.92, 0.2, 0.14], turn: [0, -1.12, 0], part: 0.4 }),
    put(left, { at: [0.92, 0.2, 0.14], turn: [0, 0.86, 0], part: 0.4 }),
  ]
  for (let i = 0; i < 3; i++) parts.push(put(new THREE.BoxGeometry(3 + i * 0.55, 0.14, 0.7), { at: [0, 0.13 - i * 0.14, 0.4 + i * 0.5] }))
  return parts
}

const ring = () => {
  const parts: THREE.BufferGeometry[] = []
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2
    const fold = new THREE.OctahedronGeometry(0.36, 0)
    parts.push(put(fold, { at: [Math.sin(a) * 1.42, 1.86 + Math.cos(a) * 1.42, 0], turn: [0, 0, -a], size: [0.92, 1.18, 0.5], part: i % 4 ? 0 : 0.8 }))
  }
  return parts
}

const book = () => {
  const parts: THREE.BufferGeometry[] = []
  for (let i = 0; i < 11; i++) {
    const lean = (i / 10) * 2 - 1
    const page = new THREE.PlaneGeometry(1.75, 2.3, 5, 1)
    page.translate(0.875, 1.15, 0)
    const at = page.attributes.position
    for (let k = 0; k < at.count; k++) at.setZ(k, 0.2 * Math.sin((at.getX(k) / 1.75) * Math.PI) * (lean < 0 ? 1 : -1) * (1 - Math.abs(lean) * 0.6))
    const cover = Math.abs(lean) === 1
    parts.push(put(page, { at: [0, 0.14, 0], turn: [0, -Math.PI / 2 + lean * 1.32, 0], size: cover ? [1.06, 1.04, 1] : [1, 1 - 0.02 * (i % 3), 1] }))
  }
  return parts
}

const moon = () => {
  const parts = [put(new THREE.IcosahedronGeometry(1.12, 2), { at: [0, 2.05, 0], part: 0.6 })]
  ;[[-1.5, 0.5, 0.85, 0.3], [1.35, 0.35, 1.05, -0.5], [0.1, 0.95, 0.75, 0.9], [-0.3, -0.75, 0.95, 0.1]].forEach(([x, z, size, spin]) =>
    parts.push(put(new THREE.ConeGeometry(size * 1.5, size, 5, 1), { at: [x, size * 0.42, z], turn: [0, spin, 0] }))
  )
  return parts
}

const star = () => {
  const parts: THREE.BufferGeometry[] = [put(new THREE.IcosahedronGeometry(0.4, 0), { at: [0, 1.75, 0], part: 1 })]
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < 26; i++) {
    const y = 1 - (i / 25) * 2
    const r = Math.sqrt(1 - y * y)
    const way = new THREE.Vector3(Math.cos(i * golden) * r, y, Math.sin(i * golden) * r)
    const long = 1.0 + 0.5 * (i % 3 === 0 ? 1 : 0.25)
    const spike = new THREE.ConeGeometry(0.21, long, 4, 1)
    spike.translate(0, long / 2 + 0.28, 0)
    spike.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), way))
    parts.push(put(spike, { at: [0, 1.75, 0] }))
  }
  return parts
}

const flame = () => {
  const parts: THREE.BufferGeometry[] = []
  const petal = (tall: number, wide: number, lean: number, turn: number, part: number) => {
    const sheet = new THREE.PlaneGeometry(1, 1, 4, 7)
    const at = sheet.attributes.position
    for (let i = 0; i < at.count; i++) {
      const t = at.getY(i) + 0.5
      const body = Math.pow(Math.max(t, 0.02), 0.5) * Math.pow(1 - t, 0.75) * 2.1
      const x = at.getX(i) * body * wide
      at.setXYZ(i, x + 0.16 * Math.sin(t * 4.2) * t, t * tall, lean * Math.sin(t * Math.PI * 0.85) + 0.5 * Math.abs(x) - 0.05)
    }
    parts.push(put(sheet, { at: [0, 0.12, 0], turn: [0, turn, 0], part }))
  }
  for (let i = 0; i < 6; i++) petal(2.5 + 0.4 * (i % 2), 1.35, 0.95, (i / 6) * Math.PI * 2, 0)
  for (let i = 0; i < 4; i++) petal(3.3, 0.85, 0.45, (i / 4) * Math.PI * 2 + 0.4, 0.7)
  return parts
}

/** Where the light sits inside each one. */
const HEARTS: Array<[number, number, number]> = [
  [0, 1.45, 0], [0, 1.1, 0.1], [0, 1.5, -0.75], [0, 1.86, 0], [0, 1.25, 0.55], [0, 2.05, 0], [0, 1.1, 0], [0, 1.75, 0], [0, 1.0, 0],
]

/** Points spread evenly over a shape, for embers to gather on. */
const scatter = (shape: THREE.BufferGeometry, count: number) => {
  const at = shape.attributes.position
  const faces = Math.floor((shape.index ? shape.index.count : at.count) / 3)
  const id = (n: number) => (shape.index ? shape.index.getX(n) : n)
  const areas = new Float32Array(faces)
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3()
  let total = 0
  for (let f = 0; f < faces; f++) {
    a.fromBufferAttribute(at, id(f * 3)); b.fromBufferAttribute(at, id(f * 3 + 1)); c.fromBufferAttribute(at, id(f * 3 + 2))
    total += b.sub(a).cross(c.sub(a)).length()
    areas[f] = total
  }
  const out = new Float32Array(count * 3)
  let f = 0
  for (let i = 0; i < count; i++) {
    const want = ((i + Math.random()) / count) * total
    while (f < faces - 1 && areas[f] < want) f++
    let u = Math.random(), v = Math.random()
    if (u + v > 1) { u = 1 - u; v = 1 - v }
    a.fromBufferAttribute(at, id(f * 3)); b.fromBufferAttribute(at, id(f * 3 + 1)); c.fromBufferAttribute(at, id(f * 3 + 2))
    out[i * 3] = a.x + (b.x - a.x) * u + (c.x - a.x) * v
    out[i * 3 + 1] = a.y + (b.y - a.y) * u + (c.y - a.y) * v
    out[i * 3 + 2] = a.z + (b.z - a.z) * u + (c.z - a.z) * v
  }
  return out
}

export const createSculptures = () => {
  const group = new THREE.Group()
  const paper = sculptureMaterial(0.85)
  const builders = [stones, river, door, ring, book, moon, null, star, flame]
  const skins: Array<[THREE.ShaderMaterial, THREE.Vector3]> = []
  const items = builders.map((build, i) => {
    const place = placeAt(i)
    const holder = new THREE.Group()
    let shape: THREE.BufferGeometry
    if (build) {
      const parts = build()
      shape = mergeGeometries(parts)
      parts.forEach((part) => part.dispose())
      holder.add(new THREE.Mesh(shape, paper))
    } else {
      // Three shades, one for each day
      const boxes: THREE.BufferGeometry[] = []
      ;[[-1.35, 0.86, 2.3], [0, 1, 2.9], [1.35, 0.8, 1.9]].forEach(([x, wide, tall], day) => {
        const sides = [0, 1, 2, 3].map((side) => {
          const sheet = new THREE.PlaneGeometry(wide, tall)
          const uv = sheet.attributes.uv
          for (let k = 0; k < uv.count; k++) uv.setX(k, Math.min(side + 1, 3) + Math.min(uv.getX(k), 0.9999))
          sheet.translate(0, tall / 2 + 0.03, wide / 2)
          sheet.rotateY((side * Math.PI) / 2 + 0.25 * (day - 1))
          sheet.translate(x, 0, day === 1 ? -0.25 : 0.25)
          return sheet
        })
        const box = mergeGeometries(sides)
        const skin = shadeMaterial(day)
        skin.uniforms.uLamplit.value = 1
        skins.push([skin, new THREE.Vector3(x, tall * 0.4, day === 1 ? -0.25 : 0.25)])
        holder.add(new THREE.Mesh(box, skin))
        boxes.push(box)
      })
      shape = mergeGeometries(boxes)
    }
    holder.position.set(place.x, heightAt(place.x, place.z), place.z)
    holder.rotation.y = place.angle
    holder.updateMatrixWorld()
    if (!build) skins.forEach(([skin, at]) => skin.uniforms.uOwn.value.copy(at.applyMatrix4(holder.matrixWorld)))
    group.add(holder)
    return { holder, shape, heart: new THREE.Vector3(...HEARTS[i]).applyMatrix4(holder.matrixWorld) }
  })
  return {
    group,
    items,
    points(index: number, count: number) {
      const out = scatter(items[index].shape, count)
      const at = new THREE.Vector3()
      for (let i = 0; i < count; i++) {
        at.fromArray(out, i * 3).applyMatrix4(items[index].holder.matrixWorld)
        at.toArray(out, i * 3)
      }
      return out
    },
  }
}
