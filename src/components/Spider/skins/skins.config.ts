import type { SpiderRegion } from '../spider.types'
import type { CulturalSkin } from './skin.types'
import { colombiaSkin } from './colombia'
import { unitedStatesSkin } from './united-states'
import { brazilSkin } from './brazil'
import { franceSkin } from './france'
import { germanySkin } from './germany'
import { italySkin } from './italy'
import { japanSkin } from './japan'
import { koreaSkin } from './korea'

// The existing BCP 47 type checks completeness; no independent locale registry/state.
export const culturalSkins = {
  [colombiaSkin.id]: colombiaSkin, [unitedStatesSkin.id]: unitedStatesSkin,
  [brazilSkin.id]: brazilSkin, [franceSkin.id]: franceSkin,
  [germanySkin.id]: germanySkin, [italySkin.id]: italySkin,
  [japanSkin.id]: japanSkin, [koreaSkin.id]: koreaSkin,
} satisfies Record<SpiderRegion['code'], CulturalSkin>

export const skinTransitionSeconds = 0.4
