import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { securityMessages, type SecurityImage } from './security.config'

export function ScreenshotStack({ images, title }: { images: readonly SecurityImage[]; title: string }) {
  const { t } = useTranslation()
  const [front, setFront] = useState(1)
  const [phase, setPhase] = useState<'idle' | 'separating' | 'settling'>('idle')
  const [target, setTarget] = useState<number | null>(null)
  const [zoom, setZoom] = useState<SecurityImage | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const clickTimer = useRef<number | null>(null)
  const swapTimers = useRef<number[]>([])
  const phaseRef = useRef(false)
  const pair = images.length === 2
  const cancelClick = () => { if (clickTimer.current !== null) window.clearTimeout(clickTimer.current) }
  useEffect(() => () => { cancelClick(); swapTimers.current.forEach(window.clearTimeout) }, [])
  function selectImage(index: number) {
    if (!pair || index === front || phaseRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setFront(index); return }
    phaseRef.current = true
    setTarget(index)
    setPhase('separating')
    // Move the images apart before changing their occlusion order, then bring
    // both to their final diagonal positions. Sources and dimensions stay fixed.
    swapTimers.current = [
      window.setTimeout(() => { setFront(index); setPhase('settling') }, 280),
      window.setTimeout(() => { setPhase('idle'); setTarget(null); phaseRef.current = false; swapTimers.current = [] }, 620),
    ]
  }
  useEffect(() => {
    if (!zoom || !dialog.current) return
    const element = dialog.current
    element.showModal()
    return () => { if (element.open) element.close() }
  }, [zoom])
  function enlarge(image: SecurityImage, element: HTMLButtonElement) { cancelClick(); trigger.current = element; setZoom(image) }
  function closed() { setZoom(null); trigger.current?.focus({ preventScroll: true }) }
  return <>
    <div className="screenshot-stack" data-pair={pair} data-phase={phase} role="group" aria-label={t(title)}>
      {images.map((image, index) => <button key={image.src} type="button" className="screenshot-stack__image" data-front={index === front}
        data-swap-role={target === null ? undefined : target === index ? 'incoming' : 'outgoing'}
        aria-label={t(securityMessages.view, { title: t(image.alt) })} title={t(securityMessages.instructions)}
        onClick={() => { if (pair) { cancelClick(); clickTimer.current = window.setTimeout(() => selectImage(index), 180) } }}
        onDoubleClick={(event) => enlarge(image, event.currentTarget)}
        onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); enlarge(image, event.currentTarget) } }}>
        <img src={image.src} alt={t(image.alt)} width={image.width} height={image.height} loading="lazy" decoding="async" draggable={false} />
      </button>)}
    </div>
    <dialog className="screenshot-lightbox" ref={dialog} aria-label={zoom ? t(zoom.alt) : t(title)} onClose={closed}
      onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      <button className="screenshot-lightbox__close" type="button" aria-label={t(securityMessages.close)} onClick={() => dialog.current?.close()}>×</button>
      {zoom && <img src={zoom.src} alt={t(zoom.alt)} width={zoom.width} height={zoom.height} />}
    </dialog>
  </>
}
