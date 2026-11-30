import { garment, headwear, neckwear, renderCulturalSkin, skinAnchors } from './skin.layers'
import type { CulturalSkin } from './skin.types'

export const italySkin = {
  id: 'it-IT',
  palette: { o: '#30302B', s: '#686353', b: '#ABA48E', l: '#D0C9B5', a: '#966D5B', t: '#5C6C5C' },
  head: headwear('coppola', [
    '.....ooooo.....', '...ooblllboo...', '..obblblblbbo..', '.obblblblblbbo.',
    '.osbbblblbbbso.', '..ossssssssso..', '...oobbbbboo...', '.....ossssoo...',
  ]),
  body: garment('olive-seam', ['..t.t..', '..t.t..', '..s.s..', '..s.s..'], 0.12),
  details: [neckwear('terracotta-scarf', ['.alla..', '..aaa..', '...aa..', '....a..'])],
  anchors: skinAnchors, render: renderCulturalSkin,
} satisfies CulturalSkin
