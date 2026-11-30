import { interestLabels, spiderConfig } from './spider.config'
import { angleDifference, clamp, createLegs, distance, sizeScale, updateLegs } from './spider.motion'
import type { Point, RandomSource, Rect, SpiderEnvironment, SpiderModel, SpiderState } from './spider.types'

export function isProtected(point: Point, areas: readonly Rect[], padding = 16) {
  return areas.some((area) => point.x >= area.x - padding && point.x <= area.x + area.width + padding && point.y >= area.y - padding && point.y <= area.y + area.height + padding)
}

export function constrain(point: Point, environment: SpiderEnvironment): Point {
  const margin = spiderConfig.size * 0.58
  return {
    x: clamp(point.x, Math.min(margin, environment.width / 2), Math.max(environment.width / 2, environment.width - margin)),
    y: clamp(point.y, Math.min(margin, environment.height / 2), Math.max(environment.height / 2, environment.height - margin)),
  }
}

function sampleDestination(environment: SpiderEnvironment, zone: Rect, random: RandomSource): Point {
  let candidate = constrain({ x: zone.x + zone.width / 2, y: zone.y + zone.height / 2 }, environment)
  for (let attempt = 0; attempt < 32; attempt++) {
    candidate = constrain({ x: zone.x + zone.width * (0.06 + random() * 0.88), y: zone.y + zone.height * (0.05 + random() * 0.9) }, environment)
    if (!isProtected(candidate, environment.protectedAreas, 24)) break
  }
  return candidate
}

export function createSpiderModel(environment: SpiderEnvironment, random: RandomSource = Math.random): SpiderModel {
  const viewport = environment.viewport
  const position = constrain({ x: viewport.x + viewport.width * 0.15, y: viewport.y + 40 }, environment)
  const points = interestLabels.map((label, index) => ({
    id: `data-${index}`, label,
    position: sampleDestination(environment, environment.zones[index % environment.zones.length] ?? viewport, random),
    availableAt: 0,
  }))
  return {
    position, angle: Math.PI / 2, speed: 0, cruiseSpeed: 60, state: 'idle', stateTime: 0,
    wait: 0.7, time: 0, target: null, interestId: null, points,
    legs: createLegs(position, Math.PI / 2), gaitDistance: 0, gaitGroup: 0, inspection: 0, collection: 0,
  }
}

function enterState(model: SpiderModel, state: SpiderState) {
  model.state = state
  model.stateTime = 0
}

function chooseTarget(model: SpiderModel, environment: SpiderEnvironment, random: RandomSource) {
  const available = model.points.filter((point) => point.availableAt <= model.time && distance(point.position, model.position) > 60 && !isProtected(point.position, environment.protectedAreas, 24))
  if (available.length > 0 && random() < 0.65) {
    const point = available[Math.floor(random() * available.length)]
    model.target = { ...point.position }
    model.interestId = point.id
  } else {
    // Local and document-wide destinations; no path is restricted to page margins.
    const zone = random() < 0.45 ? environment.viewport : environment.zones[Math.floor(random() * environment.zones.length)] ?? environment.viewport
    model.target = sampleDestination(environment, zone, random)
    model.interestId = null
  }
  model.cruiseSpeed = spiderConfig.speed.min + random() * (spiderConfig.speed.max - spiderConfig.speed.min)
  model.inspection = 0
  model.collection = 0
  enterState(model, 'turning')
}

export function resizeWorld(model: SpiderModel, environment: SpiderEnvironment, random: RandomSource = Math.random) {
  const position = constrain(model.position, environment)
  const dx = position.x - model.position.x
  const dy = position.y - model.position.y
  model.position = position
  // Translate planted feet only when a document shrink requires clamping the body.
  for (const leg of model.legs) for (const point of [leg.foot, leg.from, leg.to]) { point.x += dx; point.y += dy }
  for (const point of model.points) {
    const bounded = constrain(point.position, environment)
    if (distance(bounded, point.position) > 1 || isProtected(point.position, environment.protectedAreas, 24)) {
      point.position = sampleDestination(environment, environment.zones[Math.floor(random() * environment.zones.length)] ?? environment.viewport, random)
    }
  }
  if (model.target) {
    const interest = model.points.find((point) => point.id === model.interestId)
    model.target = interest ? { ...interest.position } : constrain(model.target, environment)
  }
}

export function updateSpider(model: SpiderModel, environment: SpiderEnvironment, deltaTime: number, random: RandomSource = Math.random) {
  const dt = clamp(deltaTime, 0, spiderConfig.maxDeltaTime)
  if (dt === 0) return
  const before = { ...model.position }
  const beforeAngle = model.angle
  model.time += dt
  model.stateTime += dt
  const protectedHere = isProtected(model.position, environment.protectedAreas)

  if (model.state === 'idle') {
    model.speed = 0
    if (model.stateTime >= model.wait || protectedHere) chooseTarget(model, environment, random)
  } else if (model.state === 'inspecting') {
    model.speed = 0
    model.inspection = Math.sin(Math.PI * Math.min(1, model.stateTime / spiderConfig.pause.inspection))
    if (protectedHere) chooseTarget(model, environment, random)
    else if (model.stateTime >= spiderConfig.pause.inspection) enterState(model, 'collecting')
  } else if (model.state === 'collecting') {
    model.speed = 0
    model.inspection = 0
    model.collection = Math.min(1, model.stateTime / spiderConfig.pause.collection)
    if (model.collection >= 1 || protectedHere) {
      const point = model.points.find((item) => item.id === model.interestId)
      if (point) point.availableAt = model.time + spiderConfig.pause.respawn
      chooseTarget(model, environment, random)
    }
  } else if (model.target) {
    const remaining = distance(model.target, model.position)
    const direction = Math.atan2(model.target.y - model.position.y, model.target.x - model.position.x) + Math.PI / 2
    const difference = angleDifference(direction, model.angle)
    const rotation = clamp(difference, -spiderConfig.speed.turnRate * dt, spiderConfig.speed.turnRate * dt)
    model.angle = angleDifference(model.angle + rotation, 0)
    if (model.state === 'turning' && Math.abs(difference) < 0.16) enterState(model, 'walking')

    const approach = clamp(remaining / spiderConfig.approachDistance, 0.2, 1)
    const desiredSpeed = model.state === 'turning' ? 0 : model.cruiseSpeed * approach * Math.max(0, Math.cos(difference))
    model.speed += clamp(desiredSpeed - model.speed, -spiderConfig.speed.acceleration * dt, spiderConfig.speed.acceleration * dt)
    const travel = Math.min(remaining, model.speed * dt)
    if (remaining > 0) {
      model.position = constrain({ x: model.position.x + Math.sin(model.angle) * travel, y: model.position.y - Math.cos(model.angle) * travel }, environment)
    }
    if (remaining <= spiderConfig.arrivalDistance * sizeScale()) {
      model.speed = 0
      if (protectedHere) chooseTarget(model, environment, random)
      else if (model.interestId) enterState(model, 'inspecting')
      else {
        model.wait = spiderConfig.pause.min + random() * (spiderConfig.pause.max - spiderConfig.pause.min)
        enterState(model, 'idle')
      }
    }
  }
  updateLegs(model, dt, distance(before, model.position), angleDifference(model.angle, beforeAngle))
}
