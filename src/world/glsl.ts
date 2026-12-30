import * as THREE from 'three'

// Shared by every material, so one flame lights the whole world.
export const U = {
  uTime: { value: 0 },
  uBreath: { value: 0 },
  uLit: { value: 0 }, // the candle: 0 is an ember, 1 is a full flame
  uFlame: { value: new THREE.Vector3(0, 1.12, 0) },
  uSpin: { value: 0 }, // turn of the shade that shapes the light on the ground
  uDay: { value: 0 }, // whose cut-outs are casting: 0, 1, 2, and 3 for the bare flame
  uFlood: { value: 0 }, // 1 while a shade is open and its light runs free
  uHaze: { value: 1 }, // the air clears when we look from above
  uWave: { value: 0 }, // how far the light has travelled over the hills
  uWarm: { value: 0 }, // someone, somewhere, is breathing with us
  uLamp: { value: new THREE.Vector3(0, -50, 0) }, // the light inside a page's sculpture
  uLampI: { value: 0 },
}

export const COMMON = /* glsl */ `
uniform float uTime, uBreath, uLit, uSpin, uDay, uWave, uWarm, uLampI, uFlood, uHaze;
uniform vec3 uFlame, uLamp;

const vec3 MOON = vec3(-0.5, 0.62, -0.6);
const vec3 GOLD = vec3(1.0, 0.50, 0.17);

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  return 0.5 * noise(p) + 0.3 * noise(p * 2.1 + 7.0) + 0.2 * noise(p * 4.3 + 19.0);
}

// Light hanging in the air between the eye and what it sees
float air(vec3 eye, vec3 dir, float far, vec3 lamp, float soft) {
  vec3 to = lamp - eye;
  float along = dot(to, dir);
  float off = sqrt(max(dot(to, to) - along * along, 0.0) + soft);
  return (atan((far - along) / off) + atan(along / off)) / off;
}

vec3 skyColour(vec3 dir) {
  float h = clamp(dir.y, 0.0, 1.0);
  vec3 low = vec3(0.0235, 0.0800, 0.0950);
  vec3 high = vec3(0.0022, 0.0078, 0.0110);
  vec3 colour = mix(low, high, 1.0 - exp(-h * 4.2));
  return colour + vec3(0.050, 0.026, 0.010) * exp(-h * 13.0) * (0.3 + 0.7 * uLit);
}

vec3 atmosphere(vec3 colour, vec3 world) {
  vec3 path = world - cameraPosition;
  float far = length(path);
  vec3 dir = path / far;
  float haze = 1.0 - exp(-pow(far * uHaze / 46.0, 1.6));
  colour = mix(colour, skyColour(vec3(dir.x, abs(dir.y) * 0.4, dir.z)), haze);
  colour += GOLD * air(cameraPosition, dir, far, uFlame, 0.5) * 0.019 * uLit * (0.85 + 0.3 * uBreath);
  colour += GOLD * air(cameraPosition, dir, far, uLamp, 0.35) * 0.021 * uLampI;
  return colour;
}

// The cut-outs. at.x runs 0 to 1 across one side, at.y runs 0 to 3 up it.
float cutout(float day, vec2 at, float soft) {
  float open = 0.0;
  if (day < 0.5) { // Pause: falling lines, slowing to stillness
    float n = 6.0;
    float col = floor(at.x * n);
    float x = (fract(at.x * n) - 0.5) / n;
    float top = 2.72 - 0.75 * hash(vec2(col, 3.0));
    float low = 0.34 + 1.1 * hash(vec2(col, 8.0));
    float gap = mix(low, top, 0.35 + 0.35 * hash(vec2(col, 5.0)));
    float y1 = max(low - at.y, at.y - (gap - 0.12));
    float y2 = max(gap + 0.06 - at.y, at.y - top);
    float d = max(abs(x) - 0.026, min(y1, y2));
    open = smoothstep(soft, 0.0, d);
  } else if (day < 1.5) { // Breathe: water, swelling at the middle
    float row = 0.215;
    float y = at.y + 0.05 * sin(at.x * 6.283);
    float k = floor(y / row);
    float swell = exp(-pow((k * row - 1.35) / 0.85, 2.0));
    float d = abs(fract(y / row) - 0.5) * row - 0.012 - 0.036 * swell;
    open = smoothstep(soft, 0.0, d);
  } else if (day < 2.5) { // Observe: a sky of small openings
    vec2 g = at * vec2(6.0, 6.0);
    vec2 cell = floor(g);
    vec2 jig = vec2(hash(cell), hash(cell + 9.0)) * 0.5 + 0.25;
    float big = pow(hash(cell + 21.0), 2.5);
    float ring = exp(-pow((distance(at, vec2(0.5, 1.45)) - 0.36) / 0.12, 2.0));
    float d = distance(fract(g), jig) / 6.0 - (0.008 + 0.042 * max(big, ring * 0.7));
    open = smoothstep(soft, 0.0, d);
  } else {
    return 1.0;
  }
  float frame = smoothstep(0.075 - soft, 0.075 + soft, at.x) * smoothstep(0.925 + soft, 0.925 - soft, at.x)
    * smoothstep(0.2 - soft, 0.2 + soft, at.y) * smoothstep(2.84 + soft, 2.84 - soft, at.y);
  return open * frame;
}

// The candle's light on a surface, shaped by the shade around it
vec3 candle(vec3 world, vec3 normal) {
  vec3 to = uFlame - world;
  float far = length(to);
  vec3 dir = -to / far;
  float c = cos(uSpin), s = sin(uSpin);
  vec2 flat_ = mat2(c, -s, s, c) * dir.xz;
  float half_ = uDay < 0.5 ? 0.5 : (uDay < 1.5 ? 0.39 : 0.28);
  float reach = half_ / max(max(abs(flat_.x), abs(flat_.y)), 0.001);
  float side = abs(flat_.x) > abs(flat_.y) ? flat_.y * reach * sign(flat_.x) : -flat_.x * reach * sign(flat_.y);
  float beam = cutout(uDay, vec2(side / (2.0 * half_) + 0.5, uFlame.y + dir.y * reach), 0.010 + 0.007 * far);
  float shade = uDay > 2.5 ? 1.0 : mix(0.20 + 1.5 * beam, 1.0, uFlood);
  float face = max(dot(normal, -dir), 0.0);
  float fall = 1.0 / (1.0 + 0.16 * far * far);
  return GOLD * shade * face * fall * uLit * (0.85 + 0.3 * uBreath) * 1.9;
}

vec3 lamp(vec3 world, vec3 normal, float through) {
  vec3 to = uLamp - world;
  float d2 = dot(to, to);
  float face = dot(normal, to / sqrt(d2));
  face = max(face, 0.0) + through * max(-face, 0.0);
  return GOLD * face / (0.18 + 0.55 * d2) * uLampI * 1.5;
}

float fibre(vec2 p) {
  return 0.86 + 0.20 * fbm(p * vec2(9.0, 31.0)) + 0.10 * (noise(p * 140.0) - 0.5);
}
`

export const material = (options: THREE.ShaderMaterialParameters) =>
  new THREE.ShaderMaterial({ ...options, uniforms: { ...U, ...(options.uniforms || {}) } })

/** Splits a shape into separate folded faces, each with its own tone and creased edges. */
export const facets = (source: THREE.BufferGeometry) => {
  const geometry = source.index ? source.toNonIndexed() : source
  geometry.computeVertexNormals()
  const count = geometry.attributes.position.count
  const edge = new Float32Array(count * 3)
  const tone = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    edge[i * 3 + (i % 3)] = 1
    tone[i] = Math.abs(Math.sin(Math.floor(i / 3) * 78.233) * 43758.5453) % 1
  }
  geometry.setAttribute('aEdge', new THREE.BufferAttribute(edge, 3))
  geometry.setAttribute('aTone', new THREE.BufferAttribute(tone, 1))
  return geometry
}
