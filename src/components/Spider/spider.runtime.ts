import { createSpiderModel, resizeWorld, updateSpider } from './spider.behavior'
import { spiderConfig } from './spider.config'
import { renderSpider, type SpiderAppearance } from './spider.renderer'
import type { Rect, SpiderEnvironment, SpiderRegion } from './spider.types'
import { changeSkin, createSkinTransition, skinWeights } from './skins/skin.transition'

const zoneSelector = '.site-header, .hero, .system-gallery, .tools-explorer, .ambient-frame, .site-footer'
const protectedSelector = '.hero__title, .hero__description, .hero__actions, .system-gallery__viewport, .demo-stage, .site-header__navigation, .site-footer__languages, .download-menu'

function getRects(selector: string): Rect[] {
  return Array.from(document.querySelectorAll(selector), (element) => {
    const rect = element.getBoundingClientRect()
    return { x: rect.left + window.scrollX, y: rect.top + window.scrollY, width: rect.width, height: rect.height }
  }).filter((rect) => rect.width > 0 && rect.height > 0)
}

function measureEnvironment(): SpiderEnvironment {
  const root = document.documentElement
  return {
    width: Math.max(root.clientWidth, root.scrollWidth),
    height: Math.max(window.innerHeight, root.scrollHeight, document.body.scrollHeight),
    viewport: { x: window.scrollX, y: window.scrollY, width: root.clientWidth, height: window.innerHeight },
    zones: getRects(zoneSelector), protectedAreas: getRects(protectedSelector),
  }
}

export function mountSpider(canvas: HTMLCanvasElement, region: SpiderRegion) {
  const context = canvas.getContext('2d')
  const sprite = document.createElement('canvas')
  sprite.width = spiderConfig.spriteSize
  sprite.height = spiderConfig.spriteSize
  let environment = measureEnvironment()
  const model = createSpiderModel(environment)
  const appearance: SpiderAppearance = { palette: spiderConfig.palette, region, wardrobe: createSkinTransition(region.code) }
  let enabled = false
  let destroyed = false
  let frame: number | null = null
  let previousTime: number | null = null
  let lastMeasure = 0
  let needsMeasure = true
  let dpr = 0

  function resizeCanvas() {
    const nextDpr = window.devicePixelRatio || 1
    const width = Math.max(1, Math.round(environment.viewport.width * nextDpr))
    const height = Math.max(1, Math.round(environment.viewport.height * nextDpr))
    if (canvas.width !== width || canvas.height !== height || dpr !== nextDpr) {
      canvas.width = width
      canvas.height = height
      dpr = nextDpr
      if (context) context.imageSmoothingEnabled = false
    }
  }

  function schedule() {
    if (!destroyed && enabled && context && !document.hidden && frame === null) frame = requestAnimationFrame(tick)
  }

  function tick(timestamp: number) {
    frame = null
    if (destroyed || !enabled || document.hidden || !context) return
    if (needsMeasure || timestamp - lastMeasure >= spiderConfig.geometryInterval) {
      environment = measureEnvironment()
      resizeWorld(model, environment)
      needsMeasure = false
      lastMeasure = timestamp
    }
    resizeCanvas()
    const dt = previousTime === null ? 0 : (timestamp - previousTime) / 1000
    previousTime = timestamp
    updateSpider(model, environment, dt)
    renderSpider(context, sprite, model, environment, appearance, dpr)
    schedule()
  }

  function invalidateGeometry() { needsMeasure = true; schedule() }
  function onScroll() {
    environment.viewport.x = window.scrollX
    environment.viewport.y = window.scrollY
    schedule()
  }
  function cancel() {
    if (frame !== null) cancelAnimationFrame(frame)
    frame = null
    previousTime = null
  }
  function onVisibility() {
    if (document.hidden) cancel()
    else { needsMeasure = true; schedule() }
  }

  const observer = new ResizeObserver(invalidateGeometry)
  observer.observe(document.documentElement)
  observer.observe(document.body)
  for (const element of document.querySelectorAll(zoneSelector)) observer.observe(element)
  // Observe only body-level portal additions, not text, inputs or visitor data.
  const portals = new MutationObserver(invalidateGeometry)
  portals.observe(document.body, { childList: true })
  window.addEventListener('resize', invalidateGeometry)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.visualViewport?.addEventListener('resize', invalidateGeometry)
  document.addEventListener('visibilitychange', onVisibility)
  document.fonts?.addEventListener('loadingdone', invalidateGeometry)

  return {
    setEnabled(value: boolean) {
      enabled = value
      if (value) { needsMeasure = true; schedule() }
      else {
        changeSkin(appearance.wardrobe, appearance.region.code, model.time, true)
        cancel()
        context?.setTransform(1, 0, 0, 1, 0, 0)
        context?.clearRect(0, 0, canvas.width, canvas.height)
      }
    },
    setRegion(value: SpiderRegion) {
      const immediate = !enabled || (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false)
      changeSkin(appearance.wardrobe, value.code, model.time, immediate)
      appearance.region = value
      canvas.dataset.region = value.code
      canvas.dataset.skin = value.code
      invalidateGeometry()
    },
    snapshot() {
      return {
        position: { ...model.position }, angle: model.angle, speed: model.speed,
        state: model.state, time: model.time, region: appearance.region.code, scheduled: frame !== null,
        points: model.points.map(({ id, availableAt }) => ({ id, availableAt })),
        skin: { target: appearance.wardrobe.target, weights: skinWeights(appearance.wardrobe, model.time) },
      }
    },
    destroy() {
      destroyed = true
      cancel()
      observer.disconnect()
      portals.disconnect()
      window.removeEventListener('resize', invalidateGeometry)
      window.removeEventListener('scroll', onScroll)
      window.visualViewport?.removeEventListener('resize', invalidateGeometry)
      document.removeEventListener('visibilitychange', onVisibility)
      document.fonts?.removeEventListener('loadingdone', invalidateGeometry)
      context?.setTransform(1, 0, 0, 1, 0, 0)
      context?.clearRect(0, 0, canvas.width, canvas.height)
      sprite.width = 0
      sprite.height = 0
      canvas.width = 0
      canvas.height = 0
    },
  }
}

export type SpiderController = ReturnType<typeof mountSpider>
