import { bodyPixels, spiderConfig } from './spider.config'
import { distance, localToWorld, sizeScale, solveLeg } from './spider.motion'
import type { Point, SpiderEnvironment, SpiderModel, SpiderRegion } from './spider.types'
import { culturalSkins } from './skins/skins.config'
import { skinWeights } from './skins/skin.transition'
import type { SkinTransition } from './skins/skin.types'

export interface SpiderAppearance {
  palette: typeof spiderConfig.palette
  region: SpiderRegion
  wardrobe: SkinTransition
}

function pixelLine(context: CanvasRenderingContext2D, start: Point, end: Point, color: string, width = 1) {
  let x = Math.round(start.x)
  let y = Math.round(start.y)
  const endX = Math.round(end.x)
  const endY = Math.round(end.y)
  const dx = Math.abs(endX - x)
  const dy = -Math.abs(endY - y)
  const sx = x < endX ? 1 : -1
  const sy = y < endY ? 1 : -1
  let error = dx + dy
  context.fillStyle = color
  for (;;) {
    context.fillRect(x, y, width, width)
    if (x === endX && y === endY) break
    const doubled = 2 * error
    if (doubled >= dy) { error += dy; x += sx }
    if (doubled <= dx) { error += dx; y += sy }
  }
}

export function renderSpider(context: CanvasRenderingContext2D, sprite: HTMLCanvasElement, model: SpiderModel, environment: SpiderEnvironment, appearance: SpiderAppearance, dpr: number) {
  const { viewport } = environment
  context.setTransform(dpr, 0, 0, dpr, 0, 0)
  context.clearRect(0, 0, viewport.width, viewport.height)
  const scale = sizeScale()
  const pixel = spiderConfig.pixelSize * scale
  const spriteContext = sprite.getContext('2d')
  if (!spriteContext) return
  const palette = appearance.palette
  const center = spiderConfig.spriteSize / 2
  const screenPosition = { x: model.position.x - viewport.x, y: model.position.y - viewport.y }
  if (screenPosition.x < -60 || screenPosition.y < -60 || screenPosition.x > viewport.width + 60 || screenPosition.y > viewport.height + 60) return
  spriteContext.clearRect(0, 0, sprite.width, sprite.height)
  const toSprite = (point: Point): Point => ({ x: center + (point.x - model.position.x) / pixel, y: center + (point.y - model.position.y) / pixel })

  for (const leg of model.legs) {
    const hip = localToWorld(leg.definition.hip, model.position, model.angle)
    const foot = { x: leg.foot.x, y: leg.foot.y - leg.lift }
    const knee = solveLeg(hip, foot, leg.definition.side * (leg.definition.row < 2 ? -1 : 1))
    const points = [toSprite(hip), toSprite(knee), toSprite(foot)]
    pixelLine(spriteContext, points[0], points[1], palette.outline, 2)
    pixelLine(spriteContext, points[1], points[2], palette.outline, 2)
    pixelLine(spriteContext, points[0], points[1], palette.shell)
    pixelLine(spriteContext, points[1], points[2], palette.mineral)
    spriteContext.fillStyle = palette.light
    spriteContext.globalAlpha = leg.lift > 0.3 ? 0.65 : 0.4
    spriteContext.fillRect(Math.round(points[1].x), Math.round(points[1].y), 1, 1)
    spriteContext.globalAlpha = 1
  }

  const inks: Record<string, string> = { o: palette.outline, s: palette.shell, m: palette.mineral, w: palette.warm, l: palette.light }
  // Inverse nearest-neighbor sampling keeps the rotated anatomy solid and pixel sharp.
  const cos = Math.cos(model.angle)
  const sin = Math.sin(model.angle)
  for (let y = -14; y <= 14; y++) {
    for (let x = -14; x <= 14; x++) {
      const column = Math.round(x * cos + y * sin + 6)
      const row = Math.round(-x * sin + y * cos + 8 + model.inspection * 0.7 / spiderConfig.pixelSize)
      const ink = inks[bodyPixels[row]?.[column]]
      if (!ink) continue
      spriteContext.fillStyle = ink
      spriteContext.fillRect(center + x, center + y, 1, 1)
    }
  }
  for (const [code, weight] of Object.entries(skinWeights(appearance.wardrobe, model.time))) {
    if (weight <= 0.0001) continue
    const skin = culturalSkins[code as SpiderRegion['code']]
    skin.render(skin, { context: spriteContext, center, model, opacity: weight })
  }
  context.imageSmoothingEnabled = false
  const drawingSize = spiderConfig.spriteSize * pixel
  context.drawImage(sprite, Math.round(screenPosition.x - drawingSize / 2), Math.round(screenPosition.y - drawingSize / 2), drawingSize, drawingSize)

  // Only the approached token is visible. These are fictional, decorative data markers.
  const interest = model.points.find((point) => point.id === model.interestId)
  if (interest && interest.availableAt <= model.time && distance(model.position, interest.position) < 95) {
    const collection = model.state === 'collecting' ? model.collection : 0
    const x = interest.position.x + (model.position.x - interest.position.x) * collection - viewport.x
    const y = interest.position.y + (model.position.y - interest.position.y) * collection - viewport.y
    context.save()
    context.globalAlpha = (1 - collection) * 0.48
    context.fillStyle = palette.light
    context.fillRect(Math.round(x - 2), Math.round(y - 2), 4, 4)
    context.clearRect(Math.round(x - 1), Math.round(y - 1), 2, 2)
    context.font = '9px "JetBrains Mono", monospace'
    context.textAlign = 'center'
    context.fillText(interest.label, Math.max(28, Math.min(viewport.width - 28, x)), y - 11)
    context.restore()
  }
}
