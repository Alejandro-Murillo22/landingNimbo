import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { heroMessages } from '../../config/hero'
import { DownloadMenu } from '../DownloadMenu/DownloadMenu'
import { RegionalTitle } from './RegionalTitle'
import './Hero.css'

interface HeroProps {
  /** Enable only when the tools section and its navigation are available. */
  onExplore?: () => void
}

export function Hero({ onExplore }: HeroProps) {
  const { t } = useTranslation()
  const titleId = useId()

  return (
    <section className="hero" aria-labelledby={titleId}>
      <h1 className="hero__title" id={titleId}><RegionalTitle>{heroMessages.title}</RegionalTitle></h1>
      <p className="hero__description">{t(heroMessages.description)}</p>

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

      <p className="hero__technical">{t(heroMessages.technicalInformation)}</p>
    </section>
  )
}
