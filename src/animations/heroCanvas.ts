import { pane } from './scenes'

type Pen = CanvasRenderingContext2D
const { sin, cos, PI } = Math
const ramp = (v: number) => Math.min(1, Math.max(0, v))
const smooth = (v: number) => (1 - cos(PI * ramp(v))) / 2

function line(c: Pen, ...points: number[]) {
  c.beginPath()
  c.moveTo(points[0], points[1])
  for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1])
  c.stroke()
}

function frame(c: Pen, x: number, y: number, w: number, h: number, color?: string, radius = 6) {
  c.beginPath()
  c.roundRect(x, y, w, h, radius)
  if (color) {
    c.fillStyle = color
    c.fill()
  } else c.stroke()
}

// Wireframe and final screen share one coordinate system so the scan aligns
// with the contents, including while the camera responds to the pointer.
function browser(c: Pen, filled: boolean, t: number) {
  c.strokeStyle = '#07665199'
  c.lineWidth = 1.7
  if (filled) frame(c, -158, -157, 316, 314, '#f7fffc', 23)
  line(c, -158, -110, 158, -110)
  for (let i = 0; i < 3; i++) frame(c, -138 + 16 * i, -137, 9, 9, '#008e67', 5)
  frame(c, -70, -142, 177, 18, filled ? '#cdeae0' : undefined, 9)
  if (filled) {
    const green = c.createLinearGradient(-140, -86, 135, 74)
    green.addColorStop(0, '#004438')
    green.addColorStop(0.57, '#008568')
    green.addColorStop(1, '#52ddb4')
    frame(c, -139, -86, 278, 150, '#016c53', 12)
    c.save()
    c.clip()
    c.fillStyle = green
    c.fillRect(-139, -86, 278, 150)
    c.lineWidth = 1.3
    c.strokeStyle = '#ddffdeac'
    for (let i = 0; i < 23; i++) {
      c.beginPath()
      c.moveTo(6 + 3.6 * i, 73)
      c.bezierCurveTo(108, -28 + i * 4, 43 + i * 6, -74, 151, -92 + i * 4 + sin(t + i * 0.14) * 15)
      c.stroke()
    }
    c.restore()
    c.lineWidth = 10
    c.strokeStyle = 'white'
    c.lineJoin = c.lineCap = 'round'
    line(c, -88, -33, -113, -8, -88, 17)
    line(c, -35, -33, -10, -8, -35, 17)
    line(c, -51, -45, -70, 28)
  } else {
    frame(c, -139, -86, 278, 150)
    line(c, -136, -84, 136, 62)
    line(c, -136, 62, 136, -84)
  }
  for (let i = 0; i < 3; i++) {
    const left = i * 97 - 139
    frame(c, left, 83, 84, 57, filled ? '#c7eee1' : undefined)
    if (filled) {
      frame(c, left + 10, 94, 32, 8, '#178566', 4)
      frame(c, left + 10, 112, 62, 5, '#75c2a9', 2)
      frame(c, left + 10, 123, 45, 5, '#75c2a9', 2)
    }
  }
}

function surface(c: Pen, layer: number, fill: number, t: number) {
  c.rotate(-PI / 2)
  if (layer === 0) {
    c.lineWidth = 1
    c.strokeStyle = '#c0ffdda8'
    for (let i = -144; i <= 144; i += 24) {
      line(c, i, -168, i, 168)
      line(c, -168, i, 168, i)
    }
    return
  }
  browser(c, false, t)
  if (layer !== 2 || fill <= 0) return
  c.save()
  c.beginPath()
  c.rect(-180, -180, fill * 360, 360)
  c.clip()
  browser(c, true, t)
  c.restore()
  if (fill < 1) {
    c.lineWidth = 4
    c.strokeStyle = '#04b980'
    line(c, fill * 360 - 180, -180, fill * 360 - 180, 180)
  }
}

export function drawHybrid(c: Pen, t: number, x: number, y: number, scroll: number, intro: number) {
  c.clearRect(0, 0, 720, 720)
  const a = PI / 4 + x * 0.135 + 0.045 * sin(t * 0.59)
  const pitch = 0.5 + y * 0.064
  const trace = smooth(intro / 0.36)
  const gap = 106 + 5 * sin(t * 1.1) + y * 10 + scroll * 82
  const slide = x * 15 + scroll * 62
  const fill = smooth((intro - 0.63) / 0.37) * (1 - smooth(scroll * 1.7))
  const width = 1.12
  const edge = width * 157 * (cos(a) + sin(a))
  c.save()
  c.translate(360, 363)
  c.save()
  c.globalAlpha = trace
  c.translate(0, 239)
  c.scale(1, 0.29)
  const shade = c.createRadialGradient(0, 0, 4, 0, 0, 255)
  shade.addColorStop(0, '#03614666')
  shade.addColorStop(1, '#00855d00')
  c.fillStyle = shade
  c.fillRect(-264, -264, 528, 528)
  c.restore()
  c.translate(x * 10, y * 8 + sin(t * 0.92) * 6)

  // Projection lines connect corresponding vertices on all three planes.
  c.save()
  c.globalAlpha = trace
  c.strokeStyle = '#036e5670'
  c.setLineDash([5, 6])
  for (const i of [-1, 1]) {
    const h = i * pitch * 157 * (sin(a) - cos(a))
    line(c, i * edge + slide, -gap - 59 + h, i * edge - slide, gap + 68 + h)
  }
  line(c, -300, 0, 300, 0)
  line(c, 0, -292, 0, 293)
  c.restore()

  for (let layer = 0; layer < 3; layer++) {
    const k = layer - 1
    const lock = smooth((intro - 0.14 - layer * 0.14) / 0.31)
    c.save()
    c.translate(k * slide, -k * gap)
    c.scale(width, 1)
    c.save()
    c.scale(1, pitch)
    c.rotate(a)
    c.lineWidth = 1.7
    c.strokeStyle = '#00816096'
    c.setLineDash([1440 * trace, 1441])
    frame(c, -179, -179, 358, 358, undefined, 28)
    c.setLineDash([])
    c.globalAlpha = trace * (1 - lock)
    surface(c, layer, 0, t)
    c.restore()
    if (lock > 0) {
      // The reveal follows the drawing, then the interface paints across it.
      c.save()
      c.beginPath()
      c.rect(-280, 191 - lock * 376, 560, lock * 376)
      c.clip()
      pane(c, layer, a, pitch, 43 * sin(t * 0.86 + layer) + x * 52, () =>
        surface(c, layer, fill, t),
      )
      c.restore()
    }
    c.restore()
  }

  c.save()
  c.globalAlpha = trace * (1 - smooth(scroll * 2.4))
  c.lineWidth = 1.3
  c.strokeStyle = '#137d62a6'
  c.fillStyle = '#006348'
  c.font = '600 15px Pretendard, sans-serif'
  for (const [label, px, py, end, base] of [
    ['UI', -164 + slide, -gap - 42, -265, -216],
    ['LAYOUT', edge - 20, 9, 288, -100],
    ['GRID', 152 - slide, gap + 58, 248, 228],
  ] as const) {
    line(c, px, py, end, base, end + (end > 0 ? 40 : -40), base)
    c.fillStyle = '#006348'
    c.fillText(label, end > 0 ? end - 15 : end - 40, base - 10)
    frame(c, px - 4, py - 4, 8, 8, 'white', 0)
    c.stroke()
  }
  c.restore()

  c.save()
  c.translate(89 + slide + 29 * sin(t * 0.9), -gap + 25 + 11 * cos(t * 1.4))
  c.globalAlpha = fill
  c.rotate(-0.25)
  c.fillStyle = '#064537'
  c.strokeStyle = '#fff'
  c.lineWidth = 3
  c.lineJoin = 'round'
  const arrow = new Path2D('M0 0L4 49L15 35L24 53L33 48L24 30L42 29Z')
  c.fill(arrow)
  c.stroke(arrow)
  c.restore()
  c.restore()
}
