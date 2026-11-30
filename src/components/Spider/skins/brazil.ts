import { garment, headwear, renderCulturalSkin, skinAnchors } from './skin.layers'
import type { CulturalSkin } from './skin.types'

export const brazilSkin = {
  id: 'pt-BR',
  palette: { o: '#292724', s: '#574B3E', b: '#8A7055', l: '#BAA88A', a: '#60674B', t: '#C1B89F' },
  head: headwear('sertao-leather-hat', [
    '.....ooooo.....', '...ooblblboo...', '..obblbtblbbo..', '.obltbbbbbtlbo.',
    'obbbbbatabbbbbo', 'osbtlbbbbbtlbso', 'ossbbbbbbbbbsso',
    '.osssbbbbbssso.', '..oolltltlloo..', '....ooooooo....',
  ], { x: 0, y: -3.5 }),
  body: garment('olive-woven-trim', ['..aaa..', '.atata.', '.as.sa.', '.at.ta.', '..a.a..', '..s.s..']),
  details: [], anchors: skinAnchors, render: renderCulturalSkin,
} satisfies CulturalSkin
