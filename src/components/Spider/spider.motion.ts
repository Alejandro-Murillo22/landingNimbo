import { legDefinitions, spiderConfig } from './spider.config'
import type { Point, SpiderLeg, SpiderModel } from './spider.types'

export const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y)
export const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max))
export const sizeScale = () => spiderConfig.size / 60
export const angleDifference = (target: number, current: number) => Math.atan2(Math.sin(target - current), Math.cos(target - current))

export function localToWorld(local: Point, position: Point, angle: number): Point {
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  const scale = sizeScale()
  return { x: position.x + (local.x * cos - local.y * sin) * scale, y: position.y + (local.x * sin + local.y * cos) * scale }
}

export function createLegs(position: Point, angle: number): SpiderLeg[] {
  return legDefinitions.map((definition) => {
    const foot = localToWorld(definition.rest, position, angle)
    return { definition, foot, from: { ...foot }, to: { ...foot }, progress: 1, duration: 0.2, lift: 0 }
  })
}

export function updateLegs(model: SpiderModel, dt: number, travelled: number, rotation: number) {
  model.gaitDistance += travelled + Math.abs(rotation) * spiderConfig.size * 0.16
  const moving = travelled > 0.001 || Math.abs(rotation) > 0.001
  const group = model.legs.filter((leg) => leg.definition.group === model.gaitGroup)
  const displaced = group.some((leg) => distance(leg.foot, localToWorld(leg.definition.rest, model.position, model.angle)) > 10 * sizeScale())
  if (moving && (model.gaitDistance >= spiderConfig.gait.stride / 2 || displaced) && group.every((leg) => leg.progress >= 1)) {
    const duration = clamp(spiderConfig.gait.stride / Math.max(model.speed, 38) * 0.6, 0.12, 0.22)
    for (const leg of group) {
      leg.from = { ...leg.foot }
      leg.to = localToWorld({ x: leg.definition.rest.x, y: leg.definition.rest.y - (model.speed > 1 ? 4 : 0) }, model.position, model.angle)
      leg.progress = -leg.definition.delay / duration
      leg.duration = duration
    }
    model.gaitGroup = 1 - model.gaitGroup
    model.gaitDistance = 0
  }
  for (const leg of model.legs) {
    if (leg.progress >= 1) continue
    leg.progress = Math.min(1, leg.progress + dt / leg.duration)
    const progress = Math.max(0, leg.progress)
    const eased = progress * progress * (3 - 2 * progress)
    leg.foot.x = leg.from.x + (leg.to.x - leg.from.x) * eased
    leg.foot.y = leg.from.y + (leg.to.y - leg.from.y) * eased
    leg.lift = Math.sin(progress * Math.PI) * spiderConfig.gait.lift * sizeScale()
    if (leg.progress === 1) leg.lift = 0
  }
}

// Two-bone inverse kinematics; the support foot remains fixed throughout stance.
export function solveLeg(hip: Point, foot: Point, bend: number): Point {
  const upper = spiderConfig.gait.upperLength * sizeScale()
  const lower = spiderConfig.gait.lowerLength * sizeScale()
  const dx = foot.x - hip.x
  const dy = foot.y - hip.y
  const actualDistance = Math.max(0.001, Math.hypot(dx, dy))
  const reach = clamp(actualDistance, Math.abs(upper - lower) + 0.01, upper + lower - 0.01)
  const along = (upper * upper - lower * lower + reach * reach) / (2 * reach)
  const perpendicular = Math.sqrt(Math.max(0, upper * upper - along * along)) * bend
  return { x: hip.x + dx / actualDistance * along - dy / actualDistance * perpendicular, y: hip.y + dy / actualDistance * along + dx / actualDistance * perpendicular }
}
