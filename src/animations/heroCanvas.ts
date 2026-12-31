import { drawGlassPane } from './glassPane'

type CanvasContext = CanvasRenderingContext2D
const { sin, cos, PI } = Math
const ramp = (v: number) => Math.min(1, Math.max(0, v))
const smooth = (v: number) => (1 - cos(PI * ramp(v))) / 2

function line(ctx: CanvasContext, ...points: number[]) {
  ctx.beginPath()
  ctx.moveTo(points[0], points[1])
  for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1])
  ctx.stroke()
}

function frame(
  ctx: CanvasContext,
  x: number,
  y: number,
  w: number,
  h: number,
  color?: string,
  radius = 6,
) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, radius)
  if (color) {
    ctx.fillStyle = color
    ctx.fill()
  } else ctx.stroke()
}

// Wireframe and final screen share one coordinate system so the scan aligns
// with the contents, including while the camera responds to the pointer.
function browser(ctx: CanvasContext, filled: boolean, t: number) {
  ctx.strokeStyle = '#07665199'
  ctx.lineWidth = 1.7
  if (filled) frame(ctx, -158, -157, 316, 314, '#f7fffc', 23)
  line(ctx, -158, -110, 158, -110)
  for (let i = 0; i < 3; i++) frame(ctx, -138 + 16 * i, -137, 9, 9, '#008e67', 5)
  frame(ctx, -70, -142, 177, 18, filled ? '#cdeae0' : undefined, 9)
  if (filled) {
    const green = ctx.createLinearGradient(-140, -86, 135, 74)
    green.addColorStop(0, '#004438')
    green.addColorStop(0.57, '#008568')
    green.addColorStop(1, '#52ddb4')
    frame(ctx, -139, -86, 278, 150, '#016c53', 12)
    ctx.save()
    ctx.clip()
    ctx.fillStyle = green
    ctx.fillRect(-139, -86, 278, 150)
    ctx.lineWidth = 1.3
    ctx.strokeStyle = '#ddffdeac'
    for (let i = 0; i < 23; i++) {
      ctx.beginPath()
      ctx.moveTo(6 + 3.6 * i, 73)
      ctx.bezierCurveTo(
        108,
        -28 + i * 4,
        43 + i * 6,
        -74,
        151,
        -92 + i * 4 + sin(t + i * 0.14) * 15,
      )
      ctx.stroke()
    }
    ctx.restore()
    ctx.lineWidth = 10
    ctx.strokeStyle = 'white'
    ctx.lineJoin = ctx.lineCap = 'round'
    line(ctx, -88, -33, -113, -8, -88, 17)
    line(ctx, -35, -33, -10, -8, -35, 17)
    line(ctx, -51, -45, -70, 28)
  } else {
    frame(ctx, -139, -86, 278, 150)
    line(ctx, -136, -84, 136, 62)
    line(ctx, -136, 62, 136, -84)
  }
  for (let i = 0; i < 3; i++) {
    const left = i * 97 - 139
    frame(ctx, left, 83, 84, 57, filled ? '#c7eee1' : undefined)
    if (filled) {
      frame(ctx, left + 10, 94, 32, 8, '#178566', 4)
      frame(ctx, left + 10, 112, 62, 5, '#75c2a9', 2)
      frame(ctx, left + 10, 123, 45, 5, '#75c2a9', 2)
    }
  }
}

function surface(ctx: CanvasContext, layer: number, fill: number, t: number) {
  ctx.rotate(-PI / 2)
  if (layer === 0) {
    ctx.lineWidth = 1
    ctx.strokeStyle = '#c0ffdda8'
    for (let i = -144; i <= 144; i += 24) {
      line(ctx, i, -168, i, 168)
      line(ctx, -168, i, 168, i)
    }
    return
  }
  browser(ctx, false, t)
  if (layer !== 2 || fill <= 0) return
  ctx.save()
  ctx.beginPath()
  ctx.rect(-180, -180, fill * 360, 360)
  ctx.clip()
  browser(ctx, true, t)
  ctx.restore()
  if (fill < 1) {
    ctx.lineWidth = 4
    ctx.strokeStyle = '#04b980'
    line(ctx, fill * 360 - 180, -180, fill * 360 - 180, 180)
  }
}

export function drawHeroCanvas(
  ctx: CanvasContext,
  t: number,
  x: number,
  y: number,
  scroll: number,
  intro: number,
) {
  ctx.clearRect(0, 0, 720, 720)
  const a = PI / 4 + x * 0.135 + 0.045 * sin(t * 0.59)
  const pitch = 0.5 + y * 0.064
  const trace = smooth(intro / 0.36)
  const gap = 106 + 5 * sin(t * 1.1) + y * 10 + scroll * 82
  const slide = x * 15 + scroll * 62
  const fill = smooth((intro - 0.63) / 0.37) * (1 - smooth(scroll * 1.7))
  const width = 1.12
  const edge = width * 157 * (cos(a) + sin(a))
  ctx.save()
  ctx.translate(360, 363)
  ctx.save()
  ctx.globalAlpha = trace
  ctx.translate(0, 239)
  ctx.scale(1, 0.29)
  const shade = ctx.createRadialGradient(0, 0, 4, 0, 0, 255)
  shade.addColorStop(0, '#03614666')
  shade.addColorStop(1, '#00855d00')
  ctx.fillStyle = shade
  ctx.fillRect(-264, -264, 528, 528)
  ctx.restore()
  ctx.translate(x * 10, y * 8 + sin(t * 0.92) * 6)

  // Projection lines connect corresponding vertices on all three planes.
  ctx.save()
  ctx.globalAlpha = trace
  ctx.strokeStyle = '#036e5670'
  ctx.setLineDash([5, 6])
  for (const i of [-1, 1]) {
    const h = i * pitch * 157 * (sin(a) - cos(a))
    line(ctx, i * edge + slide, -gap - 59 + h, i * edge - slide, gap + 68 + h)
  }
  line(ctx, -300, 0, 300, 0)
  line(ctx, 0, -292, 0, 293)
  ctx.restore()

  for (let layer = 0; layer < 3; layer++) {
    const k = layer - 1
    const lock = smooth((intro - 0.14 - layer * 0.14) / 0.31)
    ctx.save()
    ctx.translate(k * slide, -k * gap)
    ctx.scale(width, 1)
    ctx.save()
    ctx.scale(1, pitch)
    ctx.rotate(a)
    ctx.lineWidth = 1.7
    ctx.strokeStyle = '#00816096'
    ctx.setLineDash([1440 * trace, 1441])
    frame(ctx, -179, -179, 358, 358, undefined, 28)
    ctx.setLineDash([])
    ctx.globalAlpha = trace * (1 - lock)
    surface(ctx, layer, 0, t)
    ctx.restore()
    if (lock > 0) {
      // The reveal follows the drawing, then the interface paints across it.
      ctx.save()
      ctx.beginPath()
      ctx.rect(-280, 191 - lock * 376, 560, lock * 376)
      ctx.clip()
      drawGlassPane(ctx, layer, a, pitch, 43 * sin(t * 0.86 + layer) + x * 52, () =>
        surface(ctx, layer, fill, t),
      )
      ctx.restore()
    }
    ctx.restore()
  }

  ctx.save()
  ctx.globalAlpha = trace * (1 - smooth(scroll * 2.4))
  ctx.lineWidth = 1.3
  ctx.strokeStyle = '#137d62a6'
  ctx.fillStyle = '#006348'
  ctx.font = '600 15px Pretendard, sans-serif'
  for (const [label, px, py, end, base] of [
    ['UI', -164 + slide, -gap - 42, -265, -216],
    ['LAYOUT', edge - 20, 9, 288, -100],
    ['GRID', 152 - slide, gap + 58, 248, 228],
  ] as const) {
    line(ctx, px, py, end, base, end + (end > 0 ? 40 : -40), base)
    ctx.fillStyle = '#006348'
    ctx.fillText(label, end > 0 ? end - 15 : end - 40, base - 10)
    frame(ctx, px - 4, py - 4, 8, 8, 'white', 0)
    ctx.stroke()
  }
  ctx.restore()

  ctx.save()
  ctx.translate(89 + slide + 29 * sin(t * 0.9), -gap + 25 + 11 * cos(t * 1.4))
  ctx.globalAlpha = fill
  ctx.rotate(-0.25)
  ctx.fillStyle = '#064537'
  ctx.strokeStyle = '#fff'
  ctx.lineWidth = 3
  ctx.lineJoin = 'round'
  const arrow = new Path2D('M0 0L4 49L15 35L24 53L33 48L24 30L42 29Z')
  ctx.fill(arrow)
  ctx.stroke(arrow)
  ctx.restore()
  ctx.restore()
}
