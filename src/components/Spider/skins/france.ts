import { garment, headwear, neckwear, renderCulturalSkin, skinAnchors } from './skin.layers'
import type { CulturalSkin } from './skin.types'

export const franceSkin = {
  id: 'fr-FR',
  palette: { o: '#25292D', s: '#3D474F', b: '#61737D', l: '#C6C2B2', a: '#735052', t: '#899391' },
  head: headwear('beret', [
    '.......oo......', '.....oobbooo...', '...oobllllbboo.', '..obbbbbbbbbbo.',
    '.obbbbbbbbbbsso', '.osbbbbbbbbssso', '..osssssssssso.', '....ooooooo....',
  ]),
  body: garment('jacket-stitch', ['..s.s..', '..t.t..', '..s.s..', '..s.s..'], 0.1),
  details: [neckwear('wine-scarf', ['.alla..', '..aaa..', '...a...', '...aa..', '....a..'])],
  anchors: skinAnchors, render: renderCulturalSkin,
} satisfies CulturalSkin
