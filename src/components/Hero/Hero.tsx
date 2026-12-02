import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { heroMessages } from '../../config/hero'
import { sectionIds } from '../../config/navigation'
import { DownloadMenu } from '../DownloadMenu/DownloadMenu'
import './Hero.css'

interface HeroProps {
  /** Enable only when the tools section and its navigation are available. */
  onExplore?: () => void
}

export function Hero({ onExplore }: HeroProps) {
  const { t } = useTranslation()
  const titleId = useId()

  return (
    <section className="hero" id={sectionIds.home} tabIndex={-1} aria-labelledby={titleId}>
      <h1 className="hero__title" id={titleId}>{heroMessages.title}</h1>

      <div className="hero__actions">
        <DownloadMenu className="hero__action hero__action--primary" label={t(heroMessages.download)} align="center" />
        <button
          className="hero__action hero__action--secondary"
          type="button"
          disabled={!onExplore}
          onClick={onExplore}
        >
          {t(heroMessages.explore)}
        </button>
      </div>
    </section>
  )
}
