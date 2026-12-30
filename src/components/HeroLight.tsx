import { useEffect, useRef } from 'react'

const VERTEX = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'

// Soft beams falling from the top left, plus a pool of light along the bottom edge.
const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float time;
uniform vec3 glow;

float hash(float n) { return fract(sin(n) * 43758.5453); }
float noise(float x) {
  float i = floor(x), f = fract(x);
  return mix(hash(i), hash(i + 1.), f * f * (3. - 2. * f));
}

void main() {
  vec2 uv = gl_FragCoord.xy / size;
  vec2 p = vec2(uv.x * max(size.x / size.y, .8), 1. - uv.y);

  vec2 ray = p - vec2(-.12, -.62);
  float angle = atan(ray.x, ray.y);
  float beams = noise(angle * 8. + time * .10 + 3.) * .65
              + noise(angle * 17. - time * .13 + 9.) * .35;
  beams = smoothstep(.22, .95, beams);
  float reach = exp(-max(length(ray) - .62, 0.) * 1.55);
  float side = 1. - smoothstep(.30, 1.02, angle);
  float light = (beams * 1.05 + .16) * reach * side;

  float x = (uv.x - .5) / .42;
  float height = .17 * (1. + .06 * sin(time * .35));
  float pool = exp(-pow(uv.y / height, 1.35)) * (1. - smoothstep(.45, 1.12, abs(x)));

  float v = clamp(light + pool * .82, 0., 1.);
  vec3 base = vec3(.030, .040, .046);
  vec3 color = base + glow * pow(v, 1.15) * .92 + vec3(.10, .12, .06) * pow(v, 3.);
  // A little grain hides colour banding in the dark areas.
  color += (hash(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) - .5) / 110.;
  gl_FragColor = vec4(color, 1.);
}`

// x %, y %, radius. Kept clear of the headline and text.
const STARS = [
  [31.5, 11, 1.2], [36.5, 9.5, 1.5], [40, 10, 1], [43.5, 13, 1.6], [46, 20.5, 1.6],
  [49.5, 17, 1.3], [53.5, 13.5, 1], [65, 10, 1.2], [66.5, 14.5, 1.7], [71.5, 12, 1.6],
  [72, 16, 1.6], [71, 18.5, 1.4], [68, 21, 1], [83, 22, 1.2], [88, 38, 1.1],
  [92, 15, 1.3], [81, 55, 1], [86, 48, 1.2], [90, 27, 1.4], [94, 44, 1],
  [85, 64, 1], [58, 8, 1], [78, 19, 1.1], [96, 31, 1.2],
]

function start(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false })
  if (!gl) return
  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)
    if (!shader) return
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  // Without WebGL the CSS gradient behind the canvas stays visible.
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const corner = gl.getAttribLocation(program, 'p')
  gl.enableVertexAttribArray(corner)
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0)
  gl.uniform3f(gl.getUniformLocation(program, 'glow'), 0.86, 0.23, 0.11)
  const size = gl.getUniformLocation(program, 'size')
  const time = gl.getUniformLocation(program, 'time')

  const still = matchMedia('(prefers-reduced-motion: reduce)')
  let frame = 0
  let last = 0
  let visible = true

  function draw(now: number) {
    gl!.uniform1f(time, now / 1000)
    gl!.drawArrays(gl!.TRIANGLES, 0, 3)
    canvas.dataset.ready = ''
  }
  // 30 frames a second is enough for light this slow, and kinder to phones.
  function loop(now: number) {
    if (now - last > 32) {
      last = now
      draw(now)
    }
    frame = requestAnimationFrame(loop)
  }
  function update() {
    cancelAnimationFrame(frame)
    if (still.matches) draw(0)
    else if (visible) frame = requestAnimationFrame(loop)
  }

  const resize = new ResizeObserver(() => {
    // The light is soft, so half resolution looks the same and costs far less.
    canvas.width = Math.max(1, Math.round(canvas.clientWidth / 2))
    canvas.height = Math.max(1, Math.round(canvas.clientHeight / 2))
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform2f(size, canvas.width, canvas.height)
    draw(still.matches ? 0 : performance.now())
  })
  const onScreen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    update()
  })
  const lost = () => {
    cancelAnimationFrame(frame)
    delete canvas.dataset.ready
  }
  resize.observe(canvas)
  onScreen.observe(canvas)
  still.addEventListener('change', update)
  canvas.addEventListener('webglcontextlost', lost)

  return () => {
    cancelAnimationFrame(frame)
    resize.disconnect()
    onScreen.disconnect()
    still.removeEventListener('change', update)
    canvas.removeEventListener('webglcontextlost', lost)
  }
}

export function HeroLight() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => (canvas.current ? start(canvas.current) : undefined), [])
  return (
    <div className="hero-light" aria-hidden="true">
      <canvas ref={canvas} />
      <svg>
        {STARS.map(([x, y, r], i) => (
          <circle key={i} cx={`${x}%`} cy={`${y}%`} r={r} style={{ animationDelay: `${-i * 0.7}s` }} />
        ))}
      </svg>
    </div>
  )
}
