import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { toolsMessages } from './tools.config'
import type { DemoMedia } from './tools.types'
import { createDemoPlayback, type DemoPlayback } from './demo.playback'

interface DemoPlayerProps {
  title: string
  media?: DemoMedia
  active: boolean
}

export function DemoPlayer({ title, media, active }: DemoPlayerProps) {
  if (!media?.mp4 && !media?.webm) return <PendingDemo title={title} />
  return <MediaPlayer key={`${media.mp4 ?? ''}|${media.webm ?? ''}|${media.segment?.startFrame ?? 0}|${media.segment?.endFrame ?? ''}`} title={title} media={media} active={active} />
}

function MediaPlayer({ title, media, active }: DemoPlayerProps & { media: DemoMedia }) {
  const { t } = useTranslation()
  const root = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const playback = useRef<DemoPlayback | null>(null)
  const activeRef = useRef(active)
  const failedSources = useRef(new Set<string>())
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    activeRef.current = active
    playback.current?.setActive(active)
  }, [active])

  useEffect(() => {
    const element = video.current
    if (!element || failed) return
    const session = createDemoPlayback(element, media, () => setReady(true), () => setFailed(true))
    playback.current = session
    session.setActive(activeRef.current)
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.15) element.pause()
    }, { threshold: [0, 0.15] })
    if (root.current) observer.observe(root.current)
    function pauseWhenHidden() {
      if (document.hidden) element?.pause()
    }
    document.addEventListener('visibilitychange', pauseWhenHidden)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', pauseWhenHidden)
      session.destroy()
      playback.current = null
    }
  }, [failed, media])

  function restart() {
    playback.current?.restart()
  }

  function sourceFailed(source: string) {
    failedSources.current.add(source)
    const sourceCount = new Set([media.webm, media.mp4].filter(Boolean)).size
    if (failedSources.current.size >= sourceCount) {
      video.current?.pause()
      setFailed(true)
    }
  }

  async function togglePlayback() {
    const element = video.current
    if (!element || !active || !ready) return
    if (element.paused) {
      try { await element.play() } catch { /* Native media UI retains the actual paused/error state. */ }
    } else element.pause()
  }

  async function toggleFullscreen() {
    if (!root.current || !document.fullscreenEnabled) return
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await root.current.requestFullscreen()
    } catch { /* Fullscreen availability is controlled by the browser. */ }
  }

  function handleKeyboard(event: KeyboardEvent<HTMLVideoElement>) {
    const element = video.current
    if (!element || !ready || !active || event.altKey || event.ctrlKey || event.metaKey) return
    const origin = event.nativeEvent.composedPath()[0]
    // Preserve the browser's own keyboard behavior inside native media controls.
    if (origin instanceof HTMLElement && origin !== element) return
    const key = event.key.toLowerCase()
    if (key === ' ' || key === 'k') { event.preventDefault(); void togglePlayback() }
    else if (key === 'm') { event.preventDefault(); element.muted = !element.muted }
    else if (key === 'f') { event.preventDefault(); void toggleFullscreen() }
    else if (key === 'home') { event.preventDefault(); restart() }
    else if ((key === 'arrowleft' || key === 'arrowright') && Number.isFinite(element.duration)) {
      event.preventDefault()
      playback.current?.seekBy(key === 'arrowleft' ? -5 : 5)
    }
  }

  if (failed) return <PendingDemo title={title} />

  return (
    <div className="demo-player" ref={root} data-media-state={ready ? 'ready' : 'loading'}>
      <video
        ref={video}
        className="demo-player__video"
        aria-label={t(toolsMessages.playerLabel, { title: t(title) })}
        tabIndex={0}
        controls={ready && active}
        muted
        playsInline
        preload={active ? 'metadata' : 'none'}
        poster={media.poster}
        style={{ aspectRatio: media.aspectRatio ?? 16 / 9 }}
        onKeyDown={handleKeyboard}
        onPlay={(event) => { if (!active) event.currentTarget.pause() }}
        onError={(event) => { event.currentTarget.pause(); setFailed(true) }}
      >
        {media.webm && <source src={media.webm} type="video/webm" onError={() => { if (media.webm) sourceFailed(media.webm) }} />}
        {media.mp4 && <source src={media.mp4} type="video/mp4" onError={() => { if (media.mp4) sourceFailed(media.mp4) }} />}
      </video>
      {ready && active && <button className="demo-player__restart" type="button" onClick={restart}>{t(toolsMessages.restart)}</button>}
    </div>
  )
}

function PendingDemo({ title }: { title: string }) {
  const { t } = useTranslation()
  return (
    <div className="demo-pending" data-media-state="pending">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.3" />
        <path d="m10 9 5 3-5 3V9Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      </svg>
      <p className="demo-pending__name">{t(title)}</p>
      <p className="demo-pending__status">{t(toolsMessages.pending)}</p>
    </div>
  )
}
