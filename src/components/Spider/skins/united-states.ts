import { garment, headwear, neckwear, renderCulturalSkin, skinAnchors } from './skin.layers'
import type { CulturalSkin } from './skin.types'

export const unitedStatesSkin = {
  id: 'en-US',
  palette: { o: '#232A2C', s: '#555D5C', b: '#978D77', l: '#C4BEAA', a: '#52666D', t: '#78725F' },
  head: headwear('explorer-hat', [
    '.....ooooo.....', '....obssblo....', '....olbbblo....', '...obbbbbbo....',
    '...oaaaaaao....', '..oossssssoo...', '.olbbbbbbbbslo.', 'olbbbbbbbbbbslo',
    '.oosssbbbssoo..', '...ooooooo.....',
  ], { x: 0, y: -3.5 }),
  body: garment('canvas-trim', ['..sss..', '..b.b..', '..b.b..', '..t.t..', '..s.s..'], 0.15),
  details: [neckwear('mineral-neckerchief', ['.aalaa.', '..aaa..', '...a...', '...aa..'])],
  anchors: skinAnchors, render: renderCulturalSkin,
} satisfies CulturalSkin
