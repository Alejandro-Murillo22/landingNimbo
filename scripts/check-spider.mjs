// Numeric and lifecycle checks only. No browser or image output is created.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import './register-typescript.mjs'

const { createSpiderModel, updateSpider, resizeWorld } = await import('../src/components/Spider/spider.behavior.ts')
const { distance, localToWorld, solveLeg } = await import('../src/components/Spider/spider.motion.ts')
const { legDefinitions, interestLabels, spiderConfig } = await import('../src/components/Spider/spider.config.ts')
const { mountSpider } = await import('../src/components/Spider/spider.runtime.ts')
const { readSpiderMotion } = await import('../src/components/Spider/Spider.tsx')
const { locales } = await import('../src/config/locales.ts')
const { culturalSkins, skinTransitionSeconds } = await import('../src/components/Spider/skins/skins.config.ts')
const { skinAnchors } = await import('../src/components/Spider/skins/skin.layers.ts')
const { changeSkin, createSkinTransition, skinWeights } = await import('../src/components/Spider/skins/skin.transition.ts')

assert.deepEqual(Object.keys(culturalSkins).sort(), locales.map((locale) => locale.code).sort())
assert.ok(skinTransitionSeconds >= 0.3 && skinTransitionSeconds <= 0.5)
const changing = createSkinTransition('es-CO')
changeSkin(changing, 'en-US', 10, false)
assert.equal(skinWeights(changing, 10)['es-CO'], 1)
assert.ok(Math.abs(skinWeights(changing, 10.2)['en-US'] - 0.5) < 1e-10)
for (let step = 0; step < 60; step++) {
  const time = 10.21 + step * 0.025
  const previousWeights = skinWeights(changing, time)
  changeSkin(changing, locales[step % locales.length].code, time, false)
  const weights = skinWeights(changing, time)
  for (const { code } of locales) assert.ok(Math.abs((weights[code] ?? 0) - (previousWeights[code] ?? 0)) < 1e-10, 'Interrupted crossfades remain continuous')
  assert.ok(Math.abs(Object.values(weights).reduce((sum, weight) => sum + weight, 0) - 1) < 1e-10)
}
assert.deepEqual(skinWeights(changing, 20), { [changing.target]: 1 })
changeSkin(changing, 'ja-JP', 20, true)
assert.deepEqual(skinWeights(changing, 20), { 'ja-JP': 1 })

let seed = 913
const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296 }
const environment = (width, height) => ({
  width, height, viewport: { x: 0, y: 0, width, height: 900 },
  zones: [
    { x: 0, y: 0, width, height: 74 }, { x: 0, y: 74, width, height: 600 },
    { x: 0, y: 674, width, height: 600 }, { x: 0, y: 1274, width, height: height - 1574 },
    { x: 0, y: height - 300, width, height: 300 },
  ],
  protectedAreas: [{ x: width * 0.3, y: 150, width: width * 0.4, height: 140 }],
})

assert.equal(legDefinitions.length, 8)
assert.equal(legDefinitions.filter((leg) => leg.side === -1).length, 4)
assert.equal(legDefinitions.filter((leg) => leg.side === 1).length, 4)
assert.equal(legDefinitions.filter((leg) => leg.group === 0).length, 4)
assert.equal(interestLabels.length, 9)
assert.equal(readSpiderMotion(null), true)
assert.equal(readSpiderMotion({ getItem: () => 'off' }), false)
assert.equal(readSpiderMotion({ getItem() { throw new Error('blocked') } }), true)

const visitedStates = new Set()
let plantedSamples = 0
let maxY = 0
for (const width of [1920, 1440, 1280, 768, 390]) {
  const world = environment(width, 3200)
  const model = createSpiderModel(world, random)
  for (let frame = 0; frame < 36000; frame++) {
    const old = { ...model.position }
    const planted = model.legs.map((leg) => ({ foot: { ...leg.foot }, progress: leg.progress }))
    updateSpider(model, world, 1 / 60, random)
    visitedStates.add(model.state)
    maxY = Math.max(maxY, model.position.y)
    assert.ok(Number.isFinite(model.position.x) && Number.isFinite(model.position.y))
    assert.ok(model.position.x >= 0 && model.position.x <= width && model.position.y >= 0 && model.position.y <= world.height)
    assert.ok(distance(old, model.position) <= spiderConfig.speed.max / 60 + 0.001, 'No teleports')
    for (const [index, leg] of model.legs.entries()) {
      if (planted[index].progress === 1 && leg.progress === 1) {
        assert.deepEqual(leg.foot, planted[index].foot, 'Grounded feet remain planted')
        plantedSamples++
      }
      const hip = localToWorld(leg.definition.hip, model.position, model.angle)
      const knee = solveLeg(hip, leg.foot, leg.definition.side * (leg.definition.row < 2 ? -1 : 1))
      assert.ok(Number.isFinite(knee.x) && Number.isFinite(knee.y))
      assert.ok(Math.abs(distance(hip, knee) - spiderConfig.gait.upperLength) < 0.02)
      assert.ok(Math.abs(distance(knee, leg.foot) - spiderConfig.gait.lowerLength) < 0.02, 'Articulated segment lengths stay constant')
      for (const point of [leg.foot, knee]) {
        const spriteMargin = spiderConfig.spriteSize * spiderConfig.pixelSize / 2 - 2
        assert.ok(Math.abs(point.x - model.position.x) < spriteMargin && Math.abs(point.y - model.position.y) < spriteMargin, 'Sprite must not clip limbs')
      }
    }
  }
  resizeWorld(model, environment(320, 1800), random)
  assert.ok(model.position.x <= 320 && model.position.y <= 1800)
}
assert.deepEqual([...visitedStates].sort(), ['collecting', 'idle', 'inspecting', 'turning', 'walking'])
assert.ok(maxY > 2800, 'Document-wide exploration reaches the footer region')
assert.ok(plantedSamples > 1000)

// Validate pixel geometry at 24 angles without creating or exporting a raster image.
const fittingModel = createSpiderModel(environment(1920, 3200), random)
fittingModel.points[0].availableAt = 100
fittingModel.speed = 60
for (const skin of Object.values(culturalSkins)) {
  assert.equal(skin.anchors, skinAnchors)
  assert.ok(skin.head.name && skin.body.name && typeof skin.render === 'function')
  for (const layer of [skin.head, skin.body, ...skin.details]) {
    assert.equal(new Set(layer.pixels.map((row) => row.length)).size, 1, 'Pixel rows have consistent width')
    for (const ink of layer.pixels.join('')) assert.ok(ink === '.' || Object.hasOwn(skin.palette, ink))
  }
  assert.ok(skin.body.pixels[0].length <= 13, 'Clothing stays within the abdomen width')
  for (let angle = 0; angle < 24; angle++) {
    fittingModel.angle = angle * Math.PI / 12
    fittingModel.time = angle / 60
    fittingModel.gaitGroup = angle % 2
    fittingModel.gaitDistance = angle % 7
    fittingModel.inspection = (angle % 3) / 2
    const beforeRendering = JSON.stringify(fittingModel)
    let cells = 0
    const context = {
      save() {}, restore() {},
      fillRect(x, y, width, height) {
        assert.ok(Number.isInteger(x) && Number.isInteger(y))
        assert.ok(x >= 0 && y >= 0 && x < spiderConfig.spriteSize && y < spiderConfig.spriteSize, 'Rotated accessories stay inside the sprite')
        assert.equal(width, 1); assert.equal(height, 1)
        assert.ok(Object.values(skin.palette).includes(this.fillStyle))
        cells++
      },
    }
    skin.render(skin, { context, model: fittingModel, center: spiderConfig.spriteSize / 2, opacity: 1 })
    assert.ok(cells > 30 && cells < 800, 'Lightweight nonempty accessory layers')
    assert.equal(JSON.stringify(fittingModel), beforeRendering, 'Skins cannot alter locomotion or collected data')
  }
}

// Fake platform adapters count drawing calls and resources; nothing is rasterized.
class Events {
  listeners = new Map()
  addEventListener(type, listener) { if (!this.listeners.has(type)) this.listeners.set(type, new Set()); this.listeners.get(type).add(listener) }
  removeEventListener(type, listener) { this.listeners.get(type)?.delete(listener) }
  emit(type) { for (const listener of this.listeners.get(type) ?? []) listener() }
  count() { return [...this.listeners.values()].reduce((sum, listeners) => sum + listeners.size, 0) }
}
let drawingCalls = 0
const makeContext = () => ({
  setTransform() {}, clearRect() {}, fillRect() { drawingCalls++ }, drawImage() { drawingCalls++ },
  save() {}, restore() {}, fillText() {},
})
const canvas = () => ({ width: 0, height: 0, dataset: {}, getContext: () => makeContext() })
let nextFrame = 0
const frames = new Map()
globalThis.requestAnimationFrame = (callback) => { const id = ++nextFrame; frames.set(id, callback); return id }
globalThis.cancelAnimationFrame = (id) => frames.delete(id)
const advance = (timestamp) => {
  const queued = [...frames.values()]; frames.clear()
  for (const callback of queued) callback(timestamp)
}
let observers = 0
class Observer {
  connected = true
  constructor() { observers++ }
  observe() {}
  disconnect() { if (this.connected) { observers--; this.connected = false } }
}
globalThis.ResizeObserver = Observer
globalThis.MutationObserver = Observer
globalThis.window = Object.assign(new Events(), { scrollX: 0, scrollY: 0, innerHeight: 900, devicePixelRatio: 2, visualViewport: new Events() })
globalThis.document = Object.assign(new Events(), {
  hidden: false, documentElement: { clientWidth: 1920, scrollWidth: 1920, scrollHeight: 3200 },
  body: { scrollHeight: 3200 }, fonts: new Events(), querySelectorAll: () => [], createElement: () => canvas(),
})
for (let mount = 0; mount < 3; mount++) {
  const element = canvas()
  const runtime = mountSpider(element, locales[0])
  assert.equal(frames.size, 0)
  runtime.setEnabled(true)
  for (let tick = 0; tick < 180; tick++) advance(tick * 1000 / 60)
  assert.equal(element.width, 3840)
  assert.equal(element.height, 1800, 'Canvas is viewport-sized, not document-sized')
  const before = runtime.snapshot()
  for (const region of locales) {
    runtime.setRegion(region)
    assert.deepEqual(runtime.snapshot().position, before.position)
    assert.equal(runtime.snapshot().time, before.time)
    assert.equal(runtime.snapshot().angle, before.angle)
    assert.equal(runtime.snapshot().speed, before.speed)
    assert.equal(runtime.snapshot().state, before.state)
    assert.deepEqual(runtime.snapshot().points, before.points)
    assert.equal(runtime.snapshot().skin.target, region.code)
    assert.equal(element.dataset.region, region.code)
    assert.equal(element.dataset.skin, region.code)
  }
  document.hidden = true; document.emit('visibilitychange')
  assert.equal(frames.size, 0)
  advance(100000)
  assert.deepEqual(runtime.snapshot().position, before.position)
  document.hidden = false; document.emit('visibilitychange')
  advance(100016)
  assert.deepEqual(runtime.snapshot().position, before.position, 'Resume without elapsed-time jump')
  window.scrollY = 600; window.emit('scroll')
  advance(100032)
  runtime.setEnabled(false)
  assert.equal(frames.size, 0)
  runtime.setRegion(locales[0])
  assert.deepEqual(runtime.snapshot().skin.weights, { 'es-CO': 1 }, 'Disabled motion changes clothing immediately')
  window.matchMedia = () => ({ matches: true })
  runtime.setRegion(locales[1])
  assert.deepEqual(runtime.snapshot().skin.weights, { 'en-US': 1 }, 'Reduced motion has no outfit animation')
  delete window.matchMedia
  const paused = runtime.snapshot()
  runtime.setEnabled(true)
  advance(200000)
  assert.deepEqual(runtime.snapshot().position, paused.position)
  runtime.destroy()
  assert.equal(frames.size, 0)
  assert.equal(observers, 0)
  assert.equal(window.count() + window.visualViewport.count() + document.count() + document.fonts.count(), 0)
  assert.equal(element.width, 0)
}
assert.ok(drawingCalls > 0)
const css = readFileSync(new URL('../src/components/Spider/Spider.css', import.meta.url), 'utf8')
assert.ok(css.includes('pointer-events: none') && css.includes('prefers-reduced-motion'))
console.log('Spider: 5 viewport widths, 180,000 simulation frames, 8 articulated legs, stable supports, all 5 states, collection, document bounds, DPR, regional continuity, pause/resume and 3 clean mount/unmount cycles OK. No browser or images used.')
console.log('Skins: 8 variants × 24 rotations, shared anchors, valid pixels/palettes, 400ms interruptible crossfades, reduced motion and unchanged movement/collected data OK.')
