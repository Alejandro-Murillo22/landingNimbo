import { garment, headwear, renderCulturalSkin, skinAnchors } from './skin.layers'
import type { CulturalSkin } from './skin.types'

export const koreaSkin = {
  id: 'ko-KR',
  palette: { o: '#1B2022', s: '#303A40', b: '#46545C', l: '#C6C5B5', a: '#707D80', t: '#9EA8A4' },
  head: headwear('gat', [
    '........ooooo........', '.......oblbbbo.......', '.......obabbbo.......', '.......obabbbo.......',
    '.......obsssbo.......', '.....oossssssoo......', '...oobbbbbbbbbboo....', '.oobabbbbbbbbbbaboo..',
    'obbbbbbbbbbbbbbbbbbo.', '.oossssssssssssssoo..', '....ooooooooooo......',
  ], { x: 0, y: -4 }),
  body: garment('traditional-textile', ['..l.l..', '.la.al.', '..lal..', '..a.a..', '..b.b..', '..s.s..'], 0.16),
  details: [{ name: 'ivory-ties', anchor: 'cephalothorax', pixels: ['l...l', '.l.l.', '..l..'], offset: { x: 0, y: 0.5 } }],
  anchors: skinAnchors, render: renderCulturalSkin,
} satisfies CulturalSkin
