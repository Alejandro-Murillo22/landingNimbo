import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { galleryItems, galleryMessages, type GalleryItem } from './gallery.config'
import './SystemGallery.css'
import { LaptopFrame } from './LaptopFrame'
import { sectionIds } from '../../config/navigation'

const transitionMs = 650
const wrap = (index: number, count: number) => ((index % count) + count) % count

export function SystemGallery({ items = galleryItems }: { items?: readonly GalleryItem[] }) {
  const { t } = useTranslation()
  const titleId = useId()
  if (items.length === 0) return null

  return (
    <section className="system-gallery" id={sectionIds.gallery} tabIndex={-1} aria-labelledby={titleId} aria-roledescription={t(galleryMessages.carousel)}>
      {items.map((item) => item.src && <link key={item.id} rel="preload" as="image" href={item.src} />)}
      <h2 className="system-gallery__title" id={titleId}>{t(galleryMessages.title)}</h2>
      <GalleryCarousel key={items.map((item) => item.id).join('|')} items={items} />
    </section>
  )
}

interface DragState {
  pointerId: number
  startX: number
  startY: number
  startedAt: number
  dx: number
  axis: 'horizontal' | 'vertical' | null
}

function GalleryCarousel({ items }: { items: readonly GalleryItem[] }) {
  const { t } = useTranslation()
  const count = items.length
  const initialIndex = count > 1 ? count : 0
  const [index, setIndex] = useState(initialIndex)
  const [resetting, setResetting] = useState(false)
  const [moving, setMoving] = useState(false)
  const indexRef = useRef(initialIndex)
  const movingRef = useRef(false)
  const resettingRef = useRef(false)
  const timer = useRef<number | null>(null)
  const drag = useRef<DragState | null>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const selected = wrap(index, count)
  const viewportId = useId()
  const advance = useRef<() => void>(() => {})

  // Commit the latest callback without recreating the interval on selection,
  // locale changes, hover, focus, scrolling, or ordinary React renders.
  useLayoutEffect(() => { advance.current = () => moveBy(1) })

  useEffect(() => {
    if (count < 2) return
    const autoplay = window.setInterval(() => { if (!document.hidden) advance.current() }, 4500)
    return () => window.clearInterval(autoplay)
  }, [count])

  function finishNavigation() {
    if (timer.current !== null) window.clearTimeout(timer.current)
    timer.current = null
    const normalized = count > 1 ? count + wrap(indexRef.current, count) : 0
    if (normalized !== indexRef.current) {
      resettingRef.current = true
      setResetting(true)
      indexRef.current = normalized
      setIndex(normalized)
    }
    movingRef.current = false
    setMoving(false)
  }

  function moveBy(delta: number) {
    if (count < 2 || delta === 0 || movingRef.current || resettingRef.current) return
    const next = indexRef.current + delta
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      resettingRef.current = true
      setResetting(true)
      indexRef.current = count + wrap(next, count)
      setIndex(indexRef.current)
      return
    }
    movingRef.current = true
    setMoving(true)
    indexRef.current = next
    setIndex(next)
    // The timeout also releases the interaction if a transition is cancelled.
    timer.current = window.setTimeout(finishNavigation, transitionMs + 50)
  }

  function moveTo(target: number) {
    let delta = wrap(target - wrap(indexRef.current, count), count)
    if (delta > count / 2) delta -= count
    moveBy(delta)
  }

  useLayoutEffect(() => {
    if (!resetting) return
    // Rebase equivalent cloned slides offscreen without animating a wrap jump.
    void track.current?.offsetWidth
    const frame = requestAnimationFrame(() => {
      resettingRef.current = false
      setResetting(false)
    })
    return () => cancelAnimationFrame(frame)
  }, [resetting])

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current)
  }, [])

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (count < 2 || !event.isPrimary || event.button !== 0 || movingRef.current || resettingRef.current) return
    drag.current = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, startedAt: event.timeStamp, dx: 0, axis: null }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function updateDrag(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current
    if (!current || current.pointerId !== event.pointerId) return
    const dx = event.clientX - current.startX
    const dy = event.clientY - current.startY
    if (!current.axis && Math.max(Math.abs(dx), Math.abs(dy)) > 6) {
      current.axis = Math.abs(dx) > Math.abs(dy) ? 'horizontal' : 'vertical'
    }
    if (current.axis !== 'horizontal') return
    event.preventDefault()
    const limit = event.currentTarget.clientWidth * 0.8
    current.dx = Math.max(-limit, Math.min(dx, limit))
    event.currentTarget.dataset.dragging = 'true'
    event.currentTarget.style.setProperty('--gallery-drag-x', `${current.dx}px`)
  }

  function endDrag(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    const current = drag.current
    if (!current || current.pointerId !== event.pointerId) return
    drag.current = null
    delete event.currentTarget.dataset.dragging
    event.currentTarget.style.setProperty('--gallery-drag-x', '0px')
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
    if (cancelled || current.axis !== 'horizontal') return
    const duration = Math.max(1, event.timeStamp - current.startedAt)
    const threshold = Math.max(24, Math.min(80, event.currentTarget.clientWidth * 0.12))
    const flick = Math.abs(current.dx) > 16 && Math.abs(current.dx) / duration > 0.5
    if (Math.abs(current.dx) > threshold || flick) moveBy(current.dx < 0 ? 1 : -1)
  }

  const physicalSlides = count > 1 ? count * 3 : 1
  const settings = { '--gallery-index': index, '--gallery-duration': `${transitionMs}ms` } as CSSProperties

  return (
    <div className="system-gallery__carousel">
      <div
        className="system-gallery__viewport"
        id={viewportId}
        ref={viewport}
        role="group"
        tabIndex={0}
        aria-label={t(galleryMessages.viewport)}
        aria-busy={moving || undefined}
        data-resetting={resetting}
        style={settings}
        onPointerDown={startDrag}
        onPointerMove={updateDrag}
        onPointerUp={(event) => endDrag(event)}
        onPointerCancel={(event) => endDrag(event, true)}
        onLostPointerCapture={(event) => endDrag(event, true)}
        onKeyDown={(event) => {
          if (event.altKey || event.ctrlKey || event.metaKey || event.target !== event.currentTarget) return
          if (event.key === 'ArrowLeft') { event.preventDefault(); moveBy(-1) }
          if (event.key === 'ArrowRight') { event.preventDefault(); moveBy(1) }
          if (event.key === 'Home') { event.preventDefault(); moveTo(0) }
          if (event.key === 'End') { event.preventDefault(); moveTo(count - 1) }
        }}
      >
        <div
          className="system-gallery__track"
          ref={track}
          onTransitionEnd={(event) => {
            if (event.target === event.currentTarget && event.propertyName === 'transform' && movingRef.current) finishNavigation()
          }}
        >
          {Array.from({ length: physicalSlides }, (_, physicalIndex) => {
            const logicalIndex = physicalIndex % count
            const item = items[logicalIndex]
            return <GalleryFrame key={`${Math.floor(physicalIndex / count)}-${item.id}`} item={item} active={physicalIndex === index} position={logicalIndex + 1} total={count} />
          })}
        </div>
      </div>

      <div className="system-gallery__controls">
        <button type="button" className="system-gallery__arrow" aria-label={t(galleryMessages.previous)} aria-controls={viewportId} disabled={count < 2} onClick={() => moveBy(-1)}>
          <GalleryArrow previous />
        </button>
        <div className="system-gallery__indicators">
          {items.map((item, itemIndex) => (
            <button key={item.id} type="button" className="system-gallery__indicator" aria-label={t(galleryMessages.select, { title: t(item.title) })} aria-controls={viewportId} aria-current={itemIndex === selected ? 'true' : undefined} onClick={() => moveTo(itemIndex)} />
          ))}
        </div>
        <button type="button" className="system-gallery__arrow" aria-label={t(galleryMessages.next)} aria-controls={viewportId} disabled={count < 2} onClick={() => moveBy(1)}>
          <GalleryArrow />
        </button>
      </div>
      <p className="system-gallery__status" aria-live="off">
        {t(items[selected].title)}
      </p>
    </div>
  )
}

function GalleryFrame({ item, active, position, total }: { item: GalleryItem; active: boolean; position: number; total: number }) {
  const { t } = useTranslation()
  const [loaded, setLoaded] = useState<{ src: string; ratio: number } | null>(null)
  const [failedSource, setFailedSource] = useState<string | null>(null)
  const ready = !!item.src && loaded?.src === item.src
  const configuredRatio = item.width && item.height ? item.width / item.height : item.aspectRatio
  const aspectRatio = configuredRatio ?? loaded?.ratio ?? 16 / 9

  return (
    <figure className="system-gallery__slide" data-selected={active} aria-hidden={!active || undefined} inert={!active} role="group" aria-roledescription={t(galleryMessages.slide)} aria-label={t(galleryMessages.position, { title: t(item.title), position, total })}>
      <LaptopFrame><div className="system-gallery__frame" style={{ aspectRatio }}>
        {item.src && item.src !== failedSource && (
          <img src={item.src} alt={t(item.alt)} width={item.width} height={item.height} loading="eager" decoding="async" draggable={false} data-ready={ready} aria-hidden={!ready || undefined}
            onLoad={(event) => setLoaded({ src: item.src!, ratio: event.currentTarget.naturalWidth / event.currentTarget.naturalHeight })}
            onError={() => setFailedSource(item.src ?? null)} />
        )}
        {!ready && (!item.src || failedSource === item.src) && <div className="system-gallery__placeholder"><span>{t(item.title)}</span><span>{t(galleryMessages.pending)}</span></div>}
      </div></LaptopFrame>
    </figure>
  )
}

function GalleryArrow({ previous = false }: { previous?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false" style={{ transform: previous ? 'rotate(180deg)' : undefined }}>
      <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
