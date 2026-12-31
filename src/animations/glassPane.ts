type CanvasContext = CanvasRenderingContext2D
const { sin, cos, PI } = Math

export function createGradient(
  ctx: CanvasContext,
  x: number,
  y: number,
  u: number,
  v: number,
  stops: string[],
) {
  const g = ctx.createLinearGradient(x, y, u, v)
  stops.forEach((color, i) => g.addColorStop(i / (stops.length - 1), color))
  return g
}

// Parallel projection of three separate rounded panes. Draw the polished
// edges before the top surfaces so the panes beneath stay visible.
export function drawGlassPane(
  ctx: CanvasContext,
  layer: number,
  angle: number,
  pitch: number,
  light: number,
  surface?: () => void,
) {
  const halfSize = 179,
    thickness = 21
  const square = new Path2D()
  square.roundRect(-halfSize, -halfSize, halfSize * 2, halfSize * 2, 36)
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
  ctx.save()
  const outside = new Path2D()
  outside.rect(-310, -260, 620, 520)
  outside.addPath(face)
  ctx.clip(outside, 'evenodd')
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
  ctx.fillStyle = createGradient(ctx, -244, 0, 244, 0, edgeColors[layer])
  ctx.fill(shell)
  ctx.strokeStyle = ['#00403088', '#04756866', '#448b7d66'][layer]
  ctx.lineWidth = 1.2
  ctx.stroke(base)
  ctx.save()
  ctx.clip(shell)
  const corner = (halfSize - 36) * (cos(angle) - sin(angle))
  for (const u of [-233, corner, 232]) {
    ctx.fillStyle = createGradient(ctx, u - 29, 0, u + 29, 0, [
      '#fff0',
      '#17483a30',
      '#eaffff99',
      '#fff0',
      '#fff0',
    ])
    ctx.fillRect(u - 29, -200, 58, 400)
  }
  ctx.strokeStyle = '#ffffffb5'
  ctx.lineWidth = 1.5
  ctx.stroke(path(thickness - 2))
  ctx.strokeStyle = '#1b745a40'
  ctx.stroke(path(thickness - 5))
  ctx.strokeStyle = '#ffffff88'
  ctx.stroke(path(4))
  ctx.restore()

  ctx.restore()
  const tint = [
    ['#0c7659', '#00b983', '#4de6ad', '#0da276', '#03664b'],
    ['#56dcb9b8', '#d2fff3eb', '#7ae6ccd4', '#31ca92c2', '#00a773be'],
    ['#f9ffffd4', '#f2fffee0', '#dcfff4a8', '#efffffd9', '#bbecdec2'],
  ]
  ctx.fillStyle = createGradient(ctx, -105, -155, 98, 161, tint[layer])
  ctx.fill(face)
  ctx.save()
  ctx.clip(face)
  const gloss = ctx.createLinearGradient(-255 + light, -80, 245 + light, 120)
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
  ctx.globalAlpha = layer === 2 ? 0.76 : 0.52
  ctx.fillStyle = gloss
  ctx.fill(face)
  ctx.globalAlpha = 1
  ctx.scale(1, pitch)
  ctx.rotate(angle)
  ctx.lineWidth = 2.2
  ctx.strokeStyle = '#ffffffab'
  ctx.beginPath()
  ctx.roundRect(-halfSize + 8, -halfSize + 8, 2 * halfSize - 16, 2 * halfSize - 16, 29)
  ctx.stroke()
  if (surface) {
    surface()
  } else if (layer === 2) {
    // The top pane carries a small inset code mark.
    ctx.rotate(-PI / 2)
    const mark = new Path2D('M -41 -40 L -83 0 L -41 40 M 41 -40 L 83 0 L 41 40 M 15 -59 L -15 59')
    ctx.lineWidth = 17
    ctx.lineJoin = ctx.lineCap = 'round'
    ctx.strokeStyle = '#fff'
    ctx.translate(2, 3)
    ctx.stroke(mark)
    ctx.translate(-2, -3)
    ctx.strokeStyle = createGradient(ctx, -60, -60, 60, 55, ['#009777', '#005940', '#0ea77b'])
    ctx.stroke(mark)
  }
  ctx.restore()
  ctx.lineWidth = 2.6
  ctx.strokeStyle = '#fffffff5'
  ctx.stroke(face)
}
