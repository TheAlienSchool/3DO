// Paints the Lantern's light: a soft glow that warms from ember to flame colour
// and spreads as it brightens. Fine noise is added before the colour is rounded to
// what the screen can show, so dim gradients stay smooth instead of forming rings.

const VERTEX = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }'

const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float level;

float noise(vec2 at) {
  return fract(52.9829189 * fract(dot(at, vec2(0.06711056, 0.00583715))));
}

void main() {
  vec2 from = (gl_FragCoord.xy / size - 0.5) * 2.0;
  float spread = mix(0.95, 1.9, level);
  float fall = exp(-dot(from, from) / (spread * spread));
  float heat = pow(level, 2.2) * mix(0.12, 1.0, fall);

  // Red comes first, then gold, then white: how a real ember warms
  vec3 light = vec3(heat, 0.88 * pow(heat, 1.3), 0.48 * pow(heat, 1.75));
  vec3 colour = mix(12.92 * light, 1.055 * pow(light, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, light));

  vec2 at = gl_FragCoord.xy;
  vec3 grain = vec3(
    noise(at) + noise(at + 47.0),
    noise(at + 113.0) + noise(at + 171.0),
    noise(at + 229.0) + noise(at + 283.0)
  ) - 1.0;
  gl_FragColor = vec4(colour + grain / 255.0, 1.0);
}`

/** Returns a function that draws a light level from 0 to 1, or null if this device cannot. */
export const createEmberLight = (canvas: HTMLCanvasElement): ((level: number) => void) | null => {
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

  // One triangle, large enough to cover the screen
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, 'p')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
  const size = gl.getUniformLocation(program, 'size')
  const brightness = gl.getUniformLocation(program, 'level')

  return (level) => {
    const ratio = window.devicePixelRatio || 1
    const width = Math.round(canvas.clientWidth * ratio)
    const height = Math.round(canvas.clientHeight * ratio)
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width
      canvas.height = height
      gl.viewport(0, 0, width, height)
    }
    gl.uniform2f(size, width, height)
    gl.uniform1f(brightness, level)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}
