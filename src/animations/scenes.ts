import { createGradient, drawGlassPane } from './glassPane'

type CanvasContext = CanvasRenderingContext2D
const { sin, cos, PI, pow, min, max } = Math
const tau = PI * 2
const ease = (p: number) => 1 - pow(1 - min(1, max(0, p)), 4)
function sphere(ctx: CanvasContext, x: number, y: number, r: number, transparent: boolean) {
  ctx.save()
  ctx.translate(x, y)
  const g = ctx.createRadialGradient(-r * 0.4, -r * 0.6, r * 0.04, 0, 0, r)
  const colors = transparent
    ? ['#fff', '#fcfffed9', '#c2efd484', '#aae0d570', '#499f8b88', '#fff']
    : ['#fff', '#bcffe5', '#36dba2', '#008862', '#004233', '#149e74']
  colors.forEach((color, i) => g.addColorStop(i / 5, color))
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(0, 0, r, 0, tau)
  ctx.fill()
  ctx.clip()
  ctx.rotate(-0.6)
  ctx.fillStyle = createGradient(ctx, 0, r * 0.1, 0, r, ['#fff0', '#d6fff333', '#dbfff7', '#fff0'])
  ctx.beginPath()
  ctx.ellipse(0, r * 0.92, r * 0.9, r * 0.48, 0, 0, tau)
  ctx.fill()
  ctx.fillStyle = '#ffffffe0'
  ctx.beginPath()
  ctx.ellipse(0, -r * 0.8, r * 0.3, r * 0.07, 0, 0, tau)
  ctx.fill()
  ctx.restore()
}

export function drawGlass(
  ctx: CanvasContext,
  t: number,
  x: number,
  y: number,
  scroll: number,
  intro: number,
) {
  ctx.clearRect(0, 0, 720, 720)
  ctx.save()
  ctx.translate(360, 354)
  const a = ease(intro * 1.3)
  ctx.globalAlpha = a
  ctx.save()
  ctx.translate(0, 241)
  ctx.scale(1, 0.265)
  const shadow = ctx.createRadialGradient(0, 0, 0, 0, 0, 265)
  shadow.addColorStop(0, '#005f4266')
  shadow.addColorStop(0.55, '#19846630')
  shadow.addColorStop(1, '#38977600')
  ctx.fillStyle = shadow
  ctx.fillRect(-270, -270, 540, 540)
  ctx.restore()
  ctx.translate(x * 13, y * 12 + sin(t * 0.88) * 7)
  sphere(ctx, -250 - x * 20, -170 + sin(t) * 16, 24, true)
  sphere(ctx, 233 - x * 15, -211 - y * 10 + sin(t + 1) * 15, 11, false)
  for (let i = 0; i < 3; i++) {
    const k = i - 1
    const p = ease((intro - 0.115 * i) / 0.77)
    ctx.save()
    ctx.globalAlpha = p
    ctx.translate(
      (1 - p) * (i === 1 ? 290 : -240) + k * (19 * x + scroll * 178),
      -k * (104 + 6 * sin(t * 1.25) + scroll * 140 + 11 * y) - (1 - p) * (130 + i * 40),
    )
    ctx.rotate((1 - p) * (0.36 - i * 0.27) - 0.055 + scroll * k * 0.31)
    drawGlassPane(
      ctx,
      i,
      0.68 + x * 0.19 + sin(t * 0.45) * 0.085 + k * scroll * 0.4,
      0.535 + y * 0.09,
      x * 69 + 40 * sin(t + i * 0.33),
    )
    ctx.restore()
  }
  ctx.globalAlpha = a
  sphere(ctx, 225 + 30 * x + sin(t * 0.93) * 12, 128 + 18 * y + cos(t) * 18, 36, true)
  sphere(ctx, -227 + x * 39 + cos(t) * 13, 151 + y * 28 + sin(t * 0.9) * 19, 17, false)
  ctx.restore()
}

// Each filament follows a closed curve on a rotating, twisted ring.
// Two angular frequencies make the folds travel independently.
export function drawSilk(
  ctx: CanvasContext,
  t: number,
  x: number,
  y: number,
  scroll: number,
  intro: number,
) {
  ctx.clearRect(0, 0, 720, 720)
  const k = ease(intro),
    phase = t * 0.48 + x * 0.66 + scroll * 3
  ctx.save()
  ctx.translate(360 + x * 20, 354 + y * 18)
  ctx.rotate(-0.33 + t * 0.055 + x * 0.3 - (1 - k) * 1.1)
  ctx.scale(0.58 + k * 0.29, 0.58 + k * 0.29)
  const fill = createGradient(ctx, -205, -185, 170, 185, [
    '#0a635b',
    '#08b789',
    '#045c54',
    '#009758',
    '#99d948',
  ])
  const highlight = createGradient(ctx, -170, 210, 220, -160, [
    '#c8ff6f',
    '#aaffef',
    '#fbfff4',
    '#83ffd3',
    '#d5ff5c',
  ])
  const count = ctx.canvas.width < 760 ? 112 : 156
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
    ctx.beginPath()
    for (let j = 0; j <= turn; j++) {
      const [cx, sy, r, w, h, z] = basis[j]
      const radius = r + w * stretch + b * h
      const depth = z + h * stretch - b * w
      const dx = cx * radius,
        dy = sy * radius * 0.88 + depth * 0.54
      const length = Math.sqrt(dx * dx + dy * dy)
      // Soften the longest folds before they reach the edge of the canvas.
      const ratio = length > 324 ? (324 + 50 * Math.tanh((length - 324) / 50)) / length : 1
      ctx.lineTo(dx * ratio, dy * ratio)
    }
    ctx.closePath()
    const shine = i % 5 === 1
    ctx.strokeStyle = shine ? highlight : fill
    ctx.lineWidth = shine ? 1.3 : 1.7
    ctx.globalAlpha = min(1, f * (shine ? 0.76 : 0.44 + 0.2 * sin(u * 18 + phase)))
    ctx.stroke()
  }
  ctx.restore()
}
