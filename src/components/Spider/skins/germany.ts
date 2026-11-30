import { garment, headwear, renderCulturalSkin, skinAnchors } from './skin.layers'
import type { CulturalSkin } from './skin.types'

export const germanySkin = {
  id: 'de-DE',
  palette: { o: '#262B27', s: '#454C40', b: '#6B745A', l: '#B8B7A4', a: '#79644D', t: '#8E9991' },
  head: headwear('alpine-hat', [
    '......ooo......', '.....oblbo.....', '....obllbbo....', '....obbbbbo....',
    '....oaaaaao....', '..oosssssssoo..', '.olbbbbbbbbbso.', '..ossssssssso..',
    '....ooooooo....',
  ], { x: 0, y: -3.5 }),
  body: garment('wool-trim', ['..aaa..', '..b.b..', '..t.t..', '..s.s..']),
  details: [{ name: 'small-feather', anchor: 'head', offset: { x: 5, y: -6 }, pixels: ['..l', '.lt', '.lt', 'lt.', '.s.', '.s.'] }],
  anchors: skinAnchors, render: renderCulturalSkin,
} satisfies CulturalSkin
