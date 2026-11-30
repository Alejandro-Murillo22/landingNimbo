import { spiderConfig } from '../spider.config'
import type { CulturalSkin, PixelAccessory, SkinAnchor, SkinRenderContext } from './skin.types'
import type { Point } from '../spider.types'

// Coordinates share the body's existing sprite grid, with no changes to anatomy.
export const skinAnchors: Readonly<Record<SkinAnchor, Point>> = {
  head: { x: -0.5, y: -5.5 }, cephalothorax: { x: -0.5, y: -1.5 },
  abdomen: { x: 0, y: 5.5 }, left: { x: -4, y: 2 }, right: { x: 4, y: 2 },
}

export function headwear(name: string, pixels: readonly string[], offset: Point = { x: 0, y: -3 }): PixelAccessory {
  return { name, anchor: 'head', pixels, offset }
}

export function garment(name: string, pixels: readonly string[], sway = 0.25): PixelAccessory {
  return { name, anchor: 'abdomen', pixels, sway }
}

export function neckwear(name: string, pixels: readonly string[]): PixelAccessory {
  return { name, anchor: 'cephalothorax', pixels, offset: { x: 0, y: 1.5 }, sway: 0.3 }
}

function paintLayer(skin: CulturalSkin, accessory: PixelAccessory, frame: SkinRenderContext) {
  const { context, model, center } = frame
  const anchor = skin.anchors[accessory.anchor]
  const width = Math.max(...accessory.pixels.map((row) => row.length))
  const height = accessory.pixels.length
  // Freeze textile motion at rest. Its phase is derived from the same locomotion clock.
  const gaitPhase = model.gaitGroup * Math.PI + Math.min(1, model.gaitDistance / (spiderConfig.gait.stride / 2)) * Math.PI
  const sway = (accessory.sway ?? 0) * Math.min(1, model.speed / spiderConfig.speed.max) * Math.sin(gaitPhase)
  const offsetX = anchor.x + (accessory.offset?.x ?? 0) + sway
  const offsetY = anchor.y + (accessory.offset?.y ?? 0) - model.inspection * 0.7 / spiderConfig.pixelSize
  const cos = Math.cos(model.angle)
  const sin = Math.sin(model.angle)
  const radius = Math.ceil(Math.hypot(Math.abs(offsetX) + width / 2, Math.abs(offsetY) + height / 2)) + 1
  for (let y = -radius; y <= radius; y++) {
    for (let x = -radius; x <= radius; x++) {
      const column = Math.round(x * cos + y * sin - offsetX + (width - 1) / 2)
      const row = Math.round(-x * sin + y * cos - offsetY + (height - 1) / 2)
      const key = accessory.pixels[row]?.[column]
      if (!key || key === '.') continue
      context.fillStyle = skin.palette[key as keyof typeof skin.palette]
      context.fillRect(center + x, center + y, 1, 1)
    }
  }
}

// Every variant uses this renderer, the same anchors and the unchanged body rotation.
export function renderCulturalSkin(skin: CulturalSkin, frame: SkinRenderContext) {
  if (frame.opacity <= 0) return
  frame.context.save()
  frame.context.globalAlpha = frame.opacity
  paintLayer(skin, skin.body, frame)
  for (const detail of skin.details) paintLayer(skin, detail, frame)
  paintLayer(skin, skin.head, frame)
  frame.context.restore()
}
