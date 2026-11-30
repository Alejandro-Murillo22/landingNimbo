import { garment, headwear, renderCulturalSkin, skinAnchors } from './skin.layers'
import type { CulturalSkin } from './skin.types'

export const japanSkin = {
  id: 'ja-JP',
  palette: { o: '#262B2C', s: '#3F494B', b: '#626E70', l: '#CDC9B7', a: '#8A5D59', t: '#9FA7A0' },
  head: headwear('hachimaki', [
    '.ollllllllo.', 'ollllaallllo', '.ollllllllo.', '.........ol.', '..........l.',
  ], { x: 0, y: -0.5 }),
  body: garment('haori', [
    '.ob...bo.', 'oblt.tlbo', 'obll.llbo', 'obtb.btbo', 'obsb.bsbo', 'obtb.btbo', '.obb.bbo.', '.oss.sso.',
  ], 0.18),
  details: [], anchors: skinAnchors, render: renderCulturalSkin,
} satisfies CulturalSkin
