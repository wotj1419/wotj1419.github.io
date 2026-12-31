type Ctx = CanvasRenderingContext2D
const { sin, cos, PI, pow, min, max } = Math
const tau = PI * 2
const ease = (p: number) => 1 - pow(1 - min(1, max(0, p)), 4)
function gradient(c: Ctx, x: number, y: number, u: number, v: number, stops: string[]) {
  const g = c.createLinearGradient(x, y, u, v)
  stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s))
  return g
}

function sphere(c: Ctx, x: number, y: number, r: number, transparent: boolean) {
  c.save()
  c.translate(x, y)
  const g = c.createRadialGradient(-r * 0.4, -r * 0.6, r * 0.04, 0, 0, r)
  const colors = transparent
    ? ['#fff', '#fcfffed9', '#c2efd484', '#aae0d570', '#499f8b88', '#fff']
    : ['#fff', '#bcffe5', '#36dba2', '#008862', '#004233', '#149e74']
  colors.forEach((color, i) => g.addColorStop(i / 5, color))
  c.fillStyle = g
  c.beginPath()
  c.arc(0, 0, r, 0, tau)
  c.fill()
  c.clip()
  c.rotate(-0.6)
  c.fillStyle = gradient(c, 0, r * 0.1, 0, r, ['#fff0', '#d6fff333', '#dbfff7', '#fff0'])
  c.beginPath()
  c.ellipse(0, r * 0.92, r * 0.9, r * 0.48, 0, 0, tau)
  c.fill()
  c.fillStyle = '#ffffffe0'
  c.beginPath()
  c.ellipse(0, -r * 0.8, r * 0.3, r * 0.07, 0, 0, tau)
  c.fill()
  c.restore()
}

// Parallel projection of three separate rounded panes. Draw the polished
// edges before the top surfaces so the panes beneath stay visible.
export function pane(
  c: Ctx,
  layer: number,
  angle: number,
  pitch: number,
  light: number,
  surface?: () => void,
) {
  const s = 179,
    thickness = 21
  const square = new Path2D()
  square.roundRect(-s, -s, s * 2, s * 2, 36)
  const path = (height: number) => {
    const p = new Path2D()
    p.addPath(
      square,
      new DOMMatrix([cos(angle), sin(angle) * pitch, -sin(angle), cos(angle) * pitch, 0, height]),
    )
    return p
  }
  const base = path(thickness),
    face = path(0)
  const shell = new Path2D()
  shell.addPath(base)
  shell.addPath(face)
  c.save()
  const outside = new Path2D()
  outside.rect(-310, -260, 620, 520)
  outside.addPath(face)
  c.clip(outside, 'evenodd')
  const edgeColors = [
    [
      '#025a49',
      '#00a783',
      '#35cdab',
      '#03715a',
      '#033b32',
      '#057858',
      '#15c499',
      '#06a17d',
      '#006046',
    ],
    [
      '#009176',
      '#74ffd2',
      '#58d8c0',
      '#cafff3',
      '#089a78',
      '#2fbc91',
      '#6fe6b8',
      '#4cdcab',
      '#007c5e',
    ],
    [
      '#6ea59f',
      '#f8fffe',
      '#b5dcd5',
      '#eafffd',
      '#96bdb6',
      '#c6eee4',
      '#fff',
      '#abdbce',
      '#6baca4',
    ],
  ]
  c.fillStyle = gradient(c, -244, 0, 244, 0, edgeColors[layer])
  c.fill(shell)
  c.strokeStyle = ['#00403088', '#04756866', '#448b7d66'][layer]
  c.lineWidth = 1.2
  c.stroke(base)
  c.save()
  c.clip(shell)
  const corner = (s - 36) * (cos(angle) - sin(angle))
  for (const u of [-233, corner, 232]) {
    c.fillStyle = gradient(c, u - 29, 0, u + 29, 0, [
      '#fff0',
      '#17483a30',
      '#eaffff99',
      '#fff0',
      '#fff0',
    ])
    c.fillRect(u - 29, -200, 58, 400)
  }
  c.strokeStyle = '#ffffffb5'
  c.lineWidth = 1.5
  c.stroke(path(thickness - 2))
  c.strokeStyle = '#1b745a40'
  c.stroke(path(thickness - 5))
  c.strokeStyle = '#ffffff88'
  c.stroke(path(4))
  c.restore()

  c.restore()
  const tint = [
    ['#0c7659', '#00b983', '#4de6ad', '#0da276', '#03664b'],
    ['#56dcb9b8', '#d2fff3eb', '#7ae6ccd4', '#31ca92c2', '#00a773be'],
    ['#f9ffffd4', '#f2fffee0', '#dcfff4a8', '#efffffd9', '#bbecdec2'],
  ]
  c.fillStyle = gradient(c, -105, -155, 98, 161, tint[layer])
  c.fill(face)
  c.save()
  c.clip(face)
  const gloss = c.createLinearGradient(-255 + light, -80, 245 + light, 120)
  for (const [v, color] of [
    [0, '#fff0'],
    [0.11, '#fff9'],
    [0.19, '#fff1'],
    [0.32, '#fff0'],
    [0.48, '#fffe'],
    [0.481, '#fff3'],
    [0.61, '#fff0'],
    [0.77, '#fff6'],
    [0.85, '#fff0'],
    [1, '#fffa'],
  ] as const)
    gloss.addColorStop(v, color)
  c.globalAlpha = layer === 2 ? 0.76 : 0.52
  c.fillStyle = gloss
  c.fill(face)
  c.globalAlpha = 1
  c.scale(1, pitch)
  c.rotate(angle)
  c.lineWidth = 2.2
  c.strokeStyle = '#ffffffab'
  c.beginPath()
  c.roundRect(-s + 8, -s + 8, 2 * s - 16, 2 * s - 16, 29)
  c.stroke()
  if (surface) {
    surface()
  } else if (layer === 2) {
    // The top pane carries a small inset code mark.
    c.rotate(-PI / 2)
    const mark = new Path2D('M -41 -40 L -83 0 L -41 40 M 41 -40 L 83 0 L 41 40 M 15 -59 L -15 59')
    c.lineWidth = 17
    c.lineJoin = c.lineCap = 'round'
    c.strokeStyle = '#fff'
    c.translate(2, 3)
    c.stroke(mark)
    c.translate(-2, -3)
    c.strokeStyle = gradient(c, -60, -60, 60, 55, ['#009777', '#005940', '#0ea77b'])
    c.stroke(mark)
  }
  c.restore()
  c.lineWidth = 2.6
  c.strokeStyle = '#fffffff5'
  c.stroke(face)
}

export function drawGlass(c: Ctx, t: number, x: number, y: number, scroll: number, intro: number) {
  c.clearRect(0, 0, 720, 720)
  c.save()
  c.translate(360, 354)
  const a = ease(intro * 1.3)
  c.globalAlpha = a
  c.save()
  c.translate(0, 241)
  c.scale(1, 0.265)
  const shadow = c.createRadialGradient(0, 0, 0, 0, 0, 265)
  shadow.addColorStop(0, '#005f4266')
  shadow.addColorStop(0.55, '#19846630')
  shadow.addColorStop(1, '#38977600')
  c.fillStyle = shadow
  c.fillRect(-270, -270, 540, 540)
  c.restore()
  c.translate(x * 13, y * 12 + sin(t * 0.88) * 7)
  sphere(c, -250 - x * 20, -170 + sin(t) * 16, 24, true)
  sphere(c, 233 - x * 15, -211 - y * 10 + sin(t + 1) * 15, 11, false)
  for (let i = 0; i < 3; i++) {
    const k = i - 1
    const p = ease((intro - 0.115 * i) / 0.77)
    c.save()
    c.globalAlpha = p
    c.translate(
      (1 - p) * (i === 1 ? 290 : -240) + k * (19 * x + scroll * 178),
      -k * (104 + 6 * sin(t * 1.25) + scroll * 140 + 11 * y) - (1 - p) * (130 + i * 40),
    )
    c.rotate((1 - p) * (0.36 - i * 0.27) - 0.055 + scroll * k * 0.31)
    pane(
      c,
      i,
      0.68 + x * 0.19 + sin(t * 0.45) * 0.085 + k * scroll * 0.4,
      0.535 + y * 0.09,
      x * 69 + 40 * sin(t + i * 0.33),
    )
    c.restore()
  }
  c.globalAlpha = a
  sphere(c, 225 + 30 * x + sin(t * 0.93) * 12, 128 + 18 * y + cos(t) * 18, 36, true)
  sphere(c, -227 + x * 39 + cos(t) * 13, 151 + y * 28 + sin(t * 0.9) * 19, 17, false)
  c.restore()
}

// Each filament follows a closed curve on a rotating, twisted ring.
// Two angular frequencies make the folds travel independently.
export function drawSilk(c: Ctx, t: number, x: number, y: number, scroll: number, intro: number) {
  c.clearRect(0, 0, 720, 720)
  const k = ease(intro),
    phase = t * 0.48 + x * 0.66 + scroll * 3
  c.save()
  c.translate(360 + x * 20, 354 + y * 18)
  c.rotate(-0.33 + t * 0.055 + x * 0.3 - (1 - k) * 1.1)
  c.scale(0.58 + k * 0.29, 0.58 + k * 0.29)
  const fill = gradient(c, -205, -185, 170, 185, [
    '#0a635b',
    '#08b789',
    '#045c54',
    '#009758',
    '#99d948',
  ])
  const highlight = gradient(c, -170, 210, 220, -160, [
    '#c8ff6f',
    '#aaffef',
    '#fbfff4',
    '#83ffd3',
    '#d5ff5c',
  ])
  const count = c.canvas.width < 760 ? 112 : 156
  const turn = 192
  const time = t * 0.31
  const basis = []
  for (let j = 0; j <= turn; j++) {
    const a = (j * tau) / turn
    const twist = 2 * a + phase + 0.65 * sin(3 * a + time)
    const r = 201 + 18 * sin(3 * a + time) + 14 * cos(2 * a - time) + 9 * x * cos(a)
    const h = 100 + 30 * sin(3 * a - time) + y * 12
    const depth = 33 * sin(2 * a + phase)
    basis.push([cos(a), sin(a), r, cos(twist) * h, sin(twist) * h, depth])
  }
  for (let i = 0; i < count; i++) {
    const u = i / (count - 1),
      v = 2 * u - 1
    const f = ease((intro - u * 0.26) / 0.74)
    if (f === 0) continue
    const stretch = v * (1 + scroll * 0.14)
    const b = 0.43 * sin(v * PI + time)
    c.beginPath()
    for (let j = 0; j <= turn; j++) {
      const [cx, sy, r, w, h, z] = basis[j]
      const radius = r + w * stretch + b * h
      const depth = z + h * stretch - b * w
      const dx = cx * radius,
        dy = sy * radius * 0.88 + depth * 0.54
      const length = Math.sqrt(dx * dx + dy * dy)
      // Soften the longest folds before they reach the edge of the canvas.
      const ratio = length > 324 ? (324 + 50 * Math.tanh((length - 324) / 50)) / length : 1
      c.lineTo(dx * ratio, dy * ratio)
    }
    c.closePath()
    const shine = i % 5 === 1
    c.strokeStyle = shine ? highlight : fill
    c.lineWidth = shine ? 1.3 : 1.7
    c.globalAlpha = min(1, f * (shine ? 0.76 : 0.44 + 0.2 * sin(u * 18 + phase)))
    c.stroke()
  }
  c.restore()
}
