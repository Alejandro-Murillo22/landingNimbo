import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { ChevronDown, DownloadIcon, PlatformIcon, ShieldIcon } from './DownloadIcons'
import { downloadMessages, downloadPlatforms, downloadRelease, type DownloadPlatformId } from './download.config'
import './DownloadMenu.css'

type Alignment = 'center' | 'end'
interface ActiveTrigger {
  id: string
  button: HTMLButtonElement
  align: Alignment
}

interface DownloadContextValue {
  activeId: string | null
  panelId: string
  toggle: (trigger: ActiveTrigger) => void
}

const DownloadContext = createContext<DownloadContextValue | null>(null)
const closeDuration = 150

export function DownloadMenuProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<ActiveTrigger | null>(null)
  const [closing, setClosing] = useState(false)
  const timer = useRef<number | null>(null)
  const panelId = useId()

  const close = useCallback((restoreFocus = true) => {
    if (!active) return
    setClosing(true)
    if (restoreFocus && active.button.isConnected) active.button.focus({ preventScroll: true })
    if (timer.current !== null) window.clearTimeout(timer.current)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    timer.current = window.setTimeout(() => {
      setActive(null)
      setClosing(false)
      timer.current = null
    }, reducedMotion ? 0 : closeDuration)
  }, [active])

  function toggle(trigger: ActiveTrigger) {
    if (active?.id === trigger.id && !closing) {
      close()
      return
    }
    if (timer.current !== null) window.clearTimeout(timer.current)
    timer.current = null
    setClosing(false)
    setActive(trigger)
  }

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current)
  }, [])

  return (
    <DownloadContext.Provider value={{ activeId: closing ? null : active?.id ?? null, panelId, toggle }}>
      {children}
      {active && createPortal(
        <DownloadPanel key={active.id} active={active} panelId={panelId} closing={closing} onClose={close} />,
        document.body,
      )}
    </DownloadContext.Provider>
  )
}

interface DownloadMenuProps {
  label: string
  className: string
  align?: Alignment
}

export function DownloadMenu({ label, className, align = 'end' }: DownloadMenuProps) {
  const context = useContext(DownloadContext)
  const id = useId()
  if (!context) throw new Error('DownloadMenu requires DownloadMenuProvider')
  const expanded = context.activeId === id

  return (
    <button
      type="button"
      className={`download-trigger ${className}`}
      data-download-trigger={id}
      aria-expanded={expanded}
      aria-controls={expanded ? context.panelId : undefined}
      onClick={(event) => context.toggle({ id, button: event.currentTarget, align })}
    >
      {label}
      <ChevronDown className="download-trigger__chevron" />
    </button>
  )
}

interface PanelPosition {
  left: number
  top: number
  width: number
  maxHeight: number
  side: 'below' | 'above'
}

function DownloadPanel({ active, panelId, closing, onClose }: {
  active: ActiveTrigger
  panelId: string
  closing: boolean
  onClose: (restoreFocus?: boolean) => void
}) {
  const { t } = useTranslation()
  const panel = useRef<HTMLDivElement>(null)
  const firstLink = useRef<HTMLAnchorElement>(null)
  const [position, setPosition] = useState<PanelPosition | null>(null)
  const [entered, setEntered] = useState(false)
  const [selectedPlatform, setSelectedPlatform] = useState<DownloadPlatformId | null>(null)
  const positioned = position !== null
  const titleId = `${panelId}-title`

  useLayoutEffect(() => {
    let frame = 0
    function update() {
      const element = panel.current
      if (!element) return
      const viewport = window.visualViewport
      const viewportLeft = viewport?.offsetLeft ?? 0
      const viewportTop = viewport?.offsetTop ?? 0
      const viewportWidth = viewport?.width ?? window.innerWidth
      const viewportHeight = viewport?.height ?? window.innerHeight
      const anchor = active.button.getBoundingClientRect()
      if (anchor.bottom < viewportTop || anchor.top > viewportTop + viewportHeight) {
        onClose(false)
        return
      }
      const margin = 12
      const gap = 8
      const width = Math.min(304, viewportWidth - margin * 2)
      const below = Math.max(0, viewportTop + viewportHeight - margin - anchor.bottom - gap)
      const above = Math.max(0, anchor.top - gap - viewportTop - margin)
      const desiredHeight = element.scrollHeight + 2
      const side = below >= Math.min(desiredHeight, 280) || below >= above ? 'below' : 'above'
      const maxHeight = Math.max(1, side === 'below' ? below : above)
      const height = Math.min(desiredHeight, maxHeight)
      const anchorLeft = active.align === 'end' ? anchor.right - width : anchor.left + (anchor.width - width) / 2
      const left = Math.max(viewportLeft + margin, Math.min(anchorLeft, viewportLeft + viewportWidth - margin - width))
      const top = side === 'below' ? anchor.bottom + gap : anchor.top - gap - height
      setPosition((previous) => {
        const next = { left, top, width, maxHeight, side } as const
        return previous && Object.keys(next).every((key) => previous[key as keyof PanelPosition] === next[key as keyof PanelPosition]) ? previous : next
      })
    }
    function scheduleUpdate() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    const observer = new ResizeObserver(scheduleUpdate)
    if (panel.current) observer.observe(panel.current)
    observer.observe(active.button)
    window.addEventListener('resize', scheduleUpdate)
    window.addEventListener('scroll', scheduleUpdate, true)
    window.visualViewport?.addEventListener('resize', scheduleUpdate)
    window.visualViewport?.addEventListener('scroll', scheduleUpdate)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('scroll', scheduleUpdate, true)
      window.visualViewport?.removeEventListener('resize', scheduleUpdate)
      window.visualViewport?.removeEventListener('scroll', scheduleUpdate)
    }
  }, [active, onClose, selectedPlatform])

  useLayoutEffect(() => {
    if (!positioned || closing) return
    firstLink.current?.focus({ preventScroll: true })
    const frame = requestAnimationFrame(() => setEntered(true))
    return () => cancelAnimationFrame(frame)
  }, [closing, positioned])

  useEffect(() => {
    if (closing) return
    function onEscape(event: globalThis.KeyboardEvent) {
      if (event.key !== 'Escape') return
      event.preventDefault()
      onClose()
    }
    function onOutsidePress(event: PointerEvent) {
      if (!(event.target instanceof Element)) return
      if (panel.current?.contains(event.target) || event.target.closest('[data-download-trigger]')) return
      onClose(false)
      requestAnimationFrame(() => {
        if (document.activeElement === document.body && active.button.isConnected) active.button.focus({ preventScroll: true })
      })
    }
    function onFocusAway(event: FocusEvent) {
      if (!(event.target instanceof Element)) return
      if (!panel.current?.contains(event.target) && !event.target.closest('[data-download-trigger]')) onClose(false)
    }
    document.addEventListener('keydown', onEscape)
    document.addEventListener('pointerdown', onOutsidePress)
    document.addEventListener('focusin', onFocusAway)
    return () => {
      document.removeEventListener('keydown', onEscape)
      document.removeEventListener('pointerdown', onOutsidePress)
      document.removeEventListener('focusin', onFocusAway)
    }
  }, [active, closing, onClose])

  function onTabBoundary(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'Tab' || !panel.current) return
    const links = Array.from(panel.current.querySelectorAll<HTMLElement>('a[href], button:not(:disabled)'))
    const first = links[0]
    const last = links.at(-1)
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      onClose()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      const outside = Array.from(document.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), [tabindex="0"]'))
        .filter((element) => !panel.current?.contains(element) && element.getClientRects().length > 0)
      const next = outside[outside.indexOf(active.button) + 1] ?? active.button
      onClose(false)
      next.focus({ preventScroll: true })
    }
  }

  return (
    <div
      id={panelId}
      className="download-menu"
      ref={panel}
      role="region"
      aria-labelledby={titleId}
      aria-hidden={closing || undefined}
      inert={closing}
      data-open={entered && !closing}
      data-side={position?.side ?? 'below'}
      style={{ left: position?.left ?? 0, top: position?.top ?? 0, width: position?.width ?? 304, maxHeight: position?.maxHeight, visibility: positioned ? 'visible' : 'hidden' }}
      onKeyDown={onTabBoundary}
    >
      <div className="download-menu__release">
        <div>
          <p className="download-menu__title" id={titleId}>{t(downloadMessages.product)} v{downloadRelease.version}</p>
          <p className="download-menu__architecture">{downloadRelease.format} · {downloadRelease.architecture}</p>
        </div>
        <a className="download-menu__download" href={downloadRelease.downloadUrl} ref={firstLink} aria-label={t(downloadMessages.downloadLabel)}>
          <DownloadIcon />
          {t(downloadMessages.download)}
        </a>
      </div>

      <div className="download-menu__platforms">
        {downloadPlatforms.map((platform) => {
          const selected = selectedPlatform === platform.id
          const detailsId = `${panelId}-${platform.id}`
          return (
            <div key={platform.id}>
              <button
                type="button"
                className="download-menu__platform"
                aria-expanded={selected}
                aria-controls={selected ? detailsId : undefined}
                onClick={() => setSelectedPlatform(selected ? null : platform.id)}
              >
                <PlatformIcon platform={platform.id} />
                <span className="download-menu__platform-copy">
                  <span className="download-menu__platform-name">{t(platform.name)}</span>
                  <span className="download-menu__platform-summary">{t(platform.summary)}</span>
                </span>
                <ChevronDown className="download-menu__row-chevron" />
              </button>
              {selected && <p className="download-menu__explanation" id={detailsId}>{t(platform.explanation)}</p>}
            </div>
          )
        })}
      </div>

      <p className="download-menu__note">{t(downloadMessages.methodsNote)}</p>
      <div className="download-menu__verification">
        <a href={downloadRelease.verificationUrl}>
          <ShieldIcon />
          {t(downloadMessages.verification)}
        </a>
      </div>
    </div>
  )
}
