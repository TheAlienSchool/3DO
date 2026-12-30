import * as THREE from 'three'
import { breathLevel } from '@/lib/breath'
import { U } from './glsl'
import { createLand, createLights, heightAt, placeAt, PLACES } from './land'
import { createLantern } from './lantern'
import { createSculptures } from './sculptures'
import { createEmbers } from './embers'
import { createLens } from './lens'
import { placeOf } from './places'
import { getComfort } from '@/lib/comfort'
import { getWorld } from './store'

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

type Pose = { eye: THREE.Vector3; look: THREE.Vector3; haze: number; shift: number }
const pose = (eye: number[], look: number[], haze = 1, shift = 1): Pose => ({
  eye: new THREE.Vector3(...eye), look: new THREE.Vector3(...look), haze, shift,
})

// Arrive, Pause, Breathe, Observe, Shine, Map, Keep
const JOURNEY = [
  pose([0.9, 1.55, 7.6], [0, 1.5, 0]),
  pose([5.2, 3.1, 5.6], [0, 0.85, 0]),
  pose([-1.5, 1.7, 6.0], [0, 1.35, 0]),
  pose([-4.6, 1.15, 1.9], [0, 1.5, 0]),
  pose([-2.0, 2.5, 8.6], [0, 1.45, 0]),
  pose([0, 82, 46], [0, 0, -1.4], 0.33, 0.42),
  pose([1.6, 1.7, 6.6], [0, 1.4, 0]),
]
const FROM_ABOVE = JOURNEY[5]

const blank = () => pose([0, 0, 0], [0, 0, 0])
const mixPose = (out: Pose, a: Pose, b: Pose, t: number) => {
  out.eye.lerpVectors(a.eye, b.eye, t)
  out.look.lerpVectors(a.look, b.look, t)
  out.haze = lerp(a.haze, b.haze, t)
  out.shift = lerp(a.shift, b.shift, t)
}

export interface World {
  go(path: string): void
  stop(): void
}

export const createWorld = (canvas: HTMLCanvasElement): World | null => {
  const small = Math.min(window.innerWidth, window.innerHeight) < 600
  let renderer: THREE.WebGLRenderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
  } catch {
    return null
  }
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace // the lens does its own grading
  renderer.setClearColor(0x03090b, 1)

  const asked = window.matchMedia('(prefers-reduced-motion: reduce)')
  const isStill = () => asked.matches || getComfort().movement === 'still'
  const scene = new THREE.Scene()
  scene.matrixWorldAutoUpdate = true
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 180)

  const land = createLand(small ? 120 : 176)
  // Three small lanterns keep each place company
  for (let i = 0; i < PLACES; i++) {
    const p = placeAt(i)
    for (let k = 0; k < 4; k++) {
      const a = p.angle + Math.PI + (k - 1.5) * 0.75
      const x = p.x + Math.sin(a) * (3 + (k % 2)), z = p.z + Math.cos(a) * (3 + (k % 2))
      land.spots.push(new THREE.Vector4(x, heightAt(x, z), z, 0.32 + 0.1 * (k % 3)))
    }
  }
  const hills = createLights(land.spots, false)
  // Everyone in the breathing room, gathered near the flame
  const seats: THREE.Vector4[] = []
  for (let i = 0; i < 12; i++) {
    const a = 2.2 + i * 2.39996
    const r = 3.3 + 0.26 * i
    seats.push(new THREE.Vector4(Math.sin(a) * r, heightAt(Math.sin(a) * r, Math.cos(a) * r), Math.cos(a) * r, 0.3))
  }
  const room = createLights(seats, true)
  const lantern = createLantern()
  const sculptures = createSculptures()
  const EMBERS = small ? 3600 : 8000
  const embers = createEmbers(EMBERS)
  scene.add(land.group, hills.group, room.group, lantern.group, sculptures.group, embers.points)
  const lens = createLens(renderer)

  // --- Where we are ---
  let path = window.location.pathname
  let place = placeOf(path)
  let homeward = path === '/'
  let chapter = 0
  let scrolled = 0
  let flight = 1
  let flightTime = 2.8
  let from = blank()
  let veil = 0
  const goal = blank()
  const now_ = blank()
  let above = 0
  let lit = homeward ? 0 : 1
  let wave = homeward ? 0 : 75
  let lampI = place < 0 ? 0 : 1
  let spin = 0.5
  let spinSpeed = 0
  const mouse = new THREE.Vector2()
  const eased = new THREE.Vector2()
  let gust = 0

  if (place >= 0) {
    embers.send(sculptures.points(place, EMBERS))
    embers.uniforms.uMix.value = 1
    embers.uniforms.uLoose.value = 0
    U.uLamp.value.copy(sculptures.items[place].heart)
  }

  const turnOf = (where: string) => {
    let n = 0
    for (let i = 0; i < where.length; i++) n = (n * 31 + where.charCodeAt(i)) % 997
    return (n / 997 - 0.5) * 1.1
  }

  const wanted = (out: Pose) => {
    if (homeward) {
      const i = clamp(Math.floor(chapter), 0, JOURNEY.length - 1)
      const next = Math.min(i + 1, JOURNEY.length - 1)
      const t = isStill() ? Math.round(chapter - i) : smooth(0, 1, chapter - i)
      mixPose(out, JOURNEY[i], JOURNEY[next], t)
      // Walk around the lantern, never through it
      if (i < 4) {
        const reach = lerp(Math.hypot(JOURNEY[i].eye.x, JOURNEY[i].eye.z), Math.hypot(JOURNEY[next].eye.x, JOURNEY[next].eye.z), t)
        const flat = Math.max(Math.hypot(out.eye.x, out.eye.z), 0.001)
        out.eye.x *= reach / flat
        out.eye.z *= reach / flat
      }
    } else if (place < 0) {
      // Quiet pages: the lantern, seen from a hillside
      const a = 2.5 + turnOf(path) + scrolled * 0.7
      out.eye.set(Math.sin(a) * 12, 3.4, Math.cos(a) * 12)
      out.look.set(0, 1.7, 0)
      out.haze = 1
      out.shift = 1
    } else {
      const p = placeAt(place)
      const a = p.angle + turnOf(path) * 0.8 + scrolled * 1.5
      const far = 8.2 - 1.6 * Math.sin(scrolled * Math.PI)
      const ground = sculptures.items[place].holder.position.y
      out.eye.set(p.x + Math.sin(a) * far, 0, p.z + Math.cos(a) * far)
      out.eye.y = Math.max(ground + 2.0 + scrolled * 1.6, heightAt(out.eye.x, out.eye.z) + 0.9)
      out.look.set(p.x, ground + 1.55, p.z)
      out.haze = 1
      out.shift = 1
    }
    if (above > 0.001) mixPose(out, out, FROM_ABOVE, smooth(0, 1, above))
  }
  wanted(now_)

  // --- Size and quality ---
  let ratio = Math.min(window.devicePixelRatio || 1, small ? 1.6 : 1.75)
  let width = 1, height = 1
  const resize = () => {
    width = canvas.clientWidth || 1
    height = canvas.clientHeight || 1
    renderer.setPixelRatio(ratio)
    renderer.setSize(width, height, false)
    lens.resize(Math.round(width * ratio), Math.round(height * ratio))
    embers.uniforms.uSize.value = height * ratio * 1.45
    camera.aspect = width / height
    awake()
  }

  // --- Listening ---
  let dirty = true
  let lastTouch = performance.now()
  const awake = () => {
    dirty = true
    lastTouch = performance.now()
  }
  const onPointer = (event: PointerEvent) => {
    const x = (event.clientX / window.innerWidth) * 2 - 1
    const y = (event.clientY / window.innerHeight) * 2 - 1
    gust = clamp(gust + (x - mouse.x) * 2.2, -1, 1)
    if (event.buttons || event.pointerType === 'touch') spinSpeed = clamp(spinSpeed + (x - mouse.x) * 3, -3, 3)
    mouse.set(x, y)
    awake()
  }
  const onScroll = () => {
    const room_ = document.documentElement.scrollHeight - window.innerHeight
    scrolled = room_ > 0 ? clamp(window.scrollY / room_) : 0
    awake()
  }
  window.addEventListener('pointermove', onPointer, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', resize)
  const lost = (event: Event) => event.preventDefault()
  canvas.addEventListener('webglcontextlost', lost)
  canvas.addEventListener('webglcontextrestored', awake)

  // --- Labels on the map follow the ground beneath them ---
  const spot = new THREE.Vector3()
  const pinLabels = () => {
    const labels = document.querySelectorAll<HTMLElement>('[data-place]')
    const seen = smooth(0.72, 0.42, now_.haze)
    for (let i = 0; i < labels.length; i++) {
      labels[i].style.opacity = String(seen)
      labels[i].style.visibility = seen > 0.02 ? 'visible' : 'hidden'
      if (seen <= 0.02) continue
      const index = Number(labels[i].dataset.place)
      const item = sculptures.items[index]
      if (index < 0) spot.set(0, 0, 0)
      else spot.copy(item.holder.position)
      spot.y += 0.4
      spot.project(camera)
      const box = (labels[i].offsetParent as HTMLElement | null)?.getBoundingClientRect()
      if (!box) continue
      labels[i].style.transform = `translate(${((spot.x + 1) / 2) * width - box.left}px, ${((1 - spot.y) / 2) * height - box.top}px)`
    }
  }

  // Draw only while some part of the page is open to the world
  let open = true
  let lastLook = 0
  const isOpen = () => {
    if (!canvas.clientHeight) return false
    const windows = document.querySelectorAll('[data-window]')
    for (let i = 0; i < windows.length; i++) {
      const box = windows[i].getBoundingClientRect()
      if (box.bottom > 0 && box.top < window.innerHeight && box.height > 0) return true
    }
    return false
  }

  let frame = 0
  let last = performance.now()
  let slow = 0, quick = 0
  let fade = 0
  let shownPeople = 0
  const start = performance.now()

  const tick = (time: number) => {
    frame = requestAnimationFrame(tick)
    if (time - lastLook > 200) {
      lastLook = time
      const was = open
      open = isOpen()
      if (open && !was) awake()
    }
    if (!open) {
      last = time
      return
    }
    const quiet = isStill()
    // Someone resting on the page gets a gentler pace, and a cooler phone
    const pace = quiet ? (dirty || flight < 1 ? 0 : 1000) : time - lastTouch > 15000 && flight >= 1 ? 32 : 0
    if (time - last < pace) return
    const gap = time - last
    const dt = Math.min(gap / 1000, 0.05)
    last = time
    dirty = false

    if (!quiet && gap < 400 && pace === 0 && time - start > 2500) {
      if (gap > 26) slow++
      else if (gap < 18) quick++
      if (slow + quick > 70) {
        const ceiling = Math.min(window.devicePixelRatio || 1, small ? 1.6 : 1.75)
        if (slow > 45 && ratio > 0.7) { ratio = Math.max(0.7, ratio * 0.82); resize() }
        else if (slow < 2 && ratio < ceiling * 0.8) { ratio = Math.min(ceiling, ratio * 1.1); resize() }
        slow = quick = 0
      }
    }

    const state = getWorld()
    const follow = (now: number, to: number, speed: number) => (quiet ? to : lerp(now, to, 1 - Math.exp(-speed * dt)))
    chapter = follow(chapter, homeward ? state.chapter ?? 0 : 0, 4.5)
    above = follow(above, state.above ? 1 : 0, 2.2)
    const burning = !homeward || state.lit || (state.chapter ?? 0) > 0.6
    lit = follow(lit, burning ? 1 : state.warmth, burning && lit > 0.9 ? 6 : 2.4)
    const waveTo = !homeward || above > 0.3 ? 75 : smooth(3.55, 4.75, chapter) * 75
    wave = follow(wave, waveTo, 2.5)
    lampI = follow(lampI, place < 0 ? 0 : 1, 1.6)

    U.uTime.value = quiet ? 12 : (time - start) / 1000
    const breath = quiet ? 0.6 : breathLevel(Date.now())
    U.uBreath.value = breath
    U.uLit.value = lit * (quiet ? 1 : 0.965 + 0.035 * Math.sin(time * 0.011) * Math.sin(time * 0.0047))
    U.uWave.value = wave
    U.uLampI.value = lampI
    U.uWarm.value = follow(U.uWarm.value, state.warm ? 1 : 0, 1.2)

    // --- The three shades ---
    const home = homeward ? 1 - smooth(5.15, 5.95, chapter) : 0
    const opens = [0, 1, 2].map((i) => smooth(1.3 + i, 1.96 + i, chapter) * home)
    lantern.pose(opens, homeward ? 1 - smooth(0.25, 0.95, chapter) : 0, U.uTime.value)
    const outer = opens[0] < 0.62 ? 0 : opens[1] < 0.62 ? 1 : opens[2] < 0.62 ? 2 : 3
    U.uDay.value = outer
    U.uFlood.value = outer === 3 ? 1 : Math.max(smooth(0.05, 0.55, opens[outer]), outer ? 1 - smooth(0.62, 0.98, opens[outer - 1]) : 0)
    spinSpeed *= Math.exp(-1.6 * dt)
    spin += (quiet ? 0 : 0.035 + spinSpeed) * dt
    lantern.turn(spin)
    U.uSpin.value = -spin
    gust *= Math.exp(-1.8 * dt)
    lantern.lean.set(gust, 0)

    // Seen from the sky, the places stand a little taller
    const tallness = 1 + 1.25 * smooth(0.9, 0.36, now_.haze)
    sculptures.items.forEach((item) => { if (item.holder.scale.x !== tallness) item.holder.scale.setScalar(tallness) })

    // --- The embers ---
    embers.uniforms.uMix.value = Math.min(1, embers.uniforms.uMix.value + (quiet ? 1 : dt / 3.4))
    embers.uniforms.uLoose.value = follow(embers.uniforms.uLoose.value, place < 0 ? 1 : 0, 1.5)

    // --- The room ---
    shownPeople = Math.min(state.people, seats.length)
    const levels: number[] = []
    const gathered = homeward ? smooth(3.2, 4, chapter) : 1
    for (let i = 0; i < seats.length; i++) levels.push(i < shownPeople ? 1.15 * gathered : 0)
    room.setLevels(levels, quiet ? 1 : 1 - Math.exp(-1.5 * dt))

    // --- The camera ---
    wanted(goal)
    if (flight < 1) {
      flight = Math.min(1, flight + (quiet ? 1 : dt / flightTime))
      const t = flight * flight * flight * (flight * (flight * 6 - 15) + 10)
      mixPose(now_, from, goal, t)
      const climb = Math.sin(Math.PI * t)
      const span = from.eye.distanceTo(goal.eye)
      now_.eye.y += climb * Math.min(8, span * 0.24)
      now_.eye.y = Math.max(now_.eye.y, heightAt(now_.eye.x, now_.eye.z) + 0.9)
      veil = Math.pow(climb, 1.6) * clamp(span / 14)
      if (flight >= 1) {
        now_.eye.copy(goal.eye)
        now_.look.copy(goal.look)
      }
    } else {
      veil = 0
      const k = quiet ? 1 : 1 - Math.exp(-5 * dt)
      mixPose(now_, now_, goal, k)
    }
    eased.lerp(mouse, quiet || getComfort().scene === 'soft' ? 0 : 1 - Math.exp(-2.2 * dt))
    camera.position.copy(now_.eye)
    camera.lookAt(now_.look)
    const sway = Math.min(now_.eye.distanceTo(now_.look) * 0.05, 0.5)
    camera.translateX(eased.x * sway)
    camera.translateY(-eased.y * sway * 0.6)
    camera.lookAt(now_.look)
    U.uHaze.value = now_.haze

    const tall = height > width
    camera.fov = tall ? lerp(56, 60, now_.shift) : 38
    // The words take one side, the light takes the other
    if (tall) camera.setViewOffset(width, height, 0, height * 0.235 * now_.shift, width, height)
    else camera.setViewOffset(width, height, -width * 0.2 * now_.shift, 0, width, height)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    if (above > 0.02 || chapter > 3.9) pinLabels()

    fade = quiet ? 1 : Math.min(1, fade + dt / 1.6)
    lens.uniforms.uFade.value = smooth(0, 1, fade)
    const soft = getComfort().scene === 'soft'
    embers.uniforms.uAmount.value = soft ? 0.15 : 1
    lens.uniforms.uSoft.value = soft ? 1 : 0
    lens.uniforms.uVeil.value = soft ? 0 : veil
    lens.uniforms.uTime.value = quiet ? 0 : (time % 100000) / 1000
    lens.render(scene, camera)
  }
  resize()
  onScroll()
  chapter = homeward ? getWorld().chapter ?? 0 : 0
  let stopped = false
  const begin = () => {
    if (!stopped) frame = requestAnimationFrame(tick)
  }
  lens.prepare(scene, camera).then(begin, begin)

  return {
    go(next) {
      if (next === path) return
      const span = placeOf(next) === place && place >= 0
      path = next
      homeward = next === '/'
      from = { eye: now_.eye.clone(), look: now_.look.clone(), haze: now_.haze, shift: now_.shift }
      flight = 0
      flightTime = span ? 1.8 : 3
      if (homeward) chapter = 0
      const target = placeOf(next)
      if (target !== place) {
        place = target
        embers.send(place < 0 ? embers.field() : sculptures.points(place, EMBERS))
        if (place >= 0) {
          lampI = 0
          U.uLamp.value.copy(sculptures.items[place].heart)
        }
      }
      scrolled = 0
      awake()
    },
    stop() {
      stopped = true
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('webglcontextlost', lost)
      canvas.removeEventListener('webglcontextrestored', awake)
      scene.traverse((thing) => {
        const mesh = thing as THREE.Mesh
        if (mesh.geometry) mesh.geometry.dispose()
        if (mesh.material) (mesh.material as THREE.Material).dispose()
      })
      lens.dispose()
      renderer.dispose()
    },
  }
}
