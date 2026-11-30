import type { SpiderRegion } from '../spider.types'
import { skinTransitionSeconds } from './skins.config'
import type { SkinTransition, SkinWeights } from './skin.types'

export function createSkinTransition(code: SpiderRegion['code']): SkinTransition {
  return { from: { [code]: 1 }, target: code, startedAt: 0, duration: 0 }
}

export function skinWeights(transition: SkinTransition, time: number): SkinWeights {
  const progress = transition.duration === 0 ? 1 : Math.max(0, Math.min(1, (time - transition.startedAt) / transition.duration))
  if (progress === 1) return { [transition.target]: 1 }
  const eased = progress * progress * (3 - 2 * progress)
  const weights: SkinWeights = {}
  for (const [code, weight] of Object.entries(transition.from)) weights[code as SpiderRegion['code']] = weight * (1 - eased)
  weights[transition.target] = (weights[transition.target] ?? 0) + eased
  return weights
}

export function changeSkin(transition: SkinTransition, code: SpiderRegion['code'], time: number, immediate: boolean) {
  if (transition.target === code && (!immediate || transition.duration === 0)) return
  transition.from = immediate ? { [code]: 1 } : skinWeights(transition, time)
  transition.target = code
  transition.startedAt = time
  transition.duration = immediate ? 0 : skinTransitionSeconds
}
