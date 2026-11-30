import type { Point, SpiderModel, SpiderRegion } from '../spider.types'

export type SkinAnchor = 'head' | 'cephalothorax' | 'abdomen' | 'left' | 'right'
export type SkinPalette = Readonly<Record<'o' | 's' | 'b' | 'l' | 'a' | 't', string>>

export interface PixelAccessory {
  name: string
  anchor: SkinAnchor
  pixels: readonly string[]
  offset?: Point
  sway?: number
}

export interface SkinRenderContext {
  context: CanvasRenderingContext2D
  center: number
  model: SpiderModel
  opacity: number
}

export interface CulturalSkin {
  id: SpiderRegion['code']
  palette: SkinPalette
  head: PixelAccessory
  body: PixelAccessory
  details: readonly PixelAccessory[]
  anchors: Readonly<Record<SkinAnchor, Point>>
  render: (skin: CulturalSkin, frame: SkinRenderContext) => void
}

export type SkinWeights = Partial<Record<SpiderRegion['code'], number>>
export interface SkinTransition {
  from: SkinWeights
  target: SpiderRegion['code']
  startedAt: number
  duration: number
}
