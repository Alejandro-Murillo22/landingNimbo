import { garment, headwear, renderCulturalSkin, skinAnchors } from './skin.layers'
import type { CulturalSkin } from './skin.types'

export const colombiaSkin = {
  id: 'es-CO',
  palette: { o: '#191B1B', s: '#655F53', b: '#B7AC93', l: '#D1CFC0', a: '#77695A', t: '#373332' },
  // Oval woven brim, concentric black/cream bands and a raised braided crown.
  head: headwear('sombrero-vueltiao', [
    '.......ooooo.......',
    '.....oollblloo.....',
    '...ooltotltotloo...',
    '..oltlobbbbboltlo..',
    '.oltotoblblbototlo.',
    'oltlolobbbbbololtlo',
    '.oltotloooltototlo.',
    '..oltlttltlttltlo..',
    '....ooltltltloo....',
    '......ooooooo......',
  ], { x: 0, y: -3.5 }),
  body: garment('ruana-tejida', [
    '..o...o..', '.oab.bao.', '.bal.lab.',
    'obalalabo', 'obalalabo', '.batatab.', '.baalaab.', '..babab..', '..s.s.s..',
  ]),
  details: [], anchors: skinAnchors, render: renderCulturalSkin,
} satisfies CulturalSkin
