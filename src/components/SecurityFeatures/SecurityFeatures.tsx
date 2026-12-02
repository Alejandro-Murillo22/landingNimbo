import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { securityFeatures, securityMessages } from './security.config'
import { ScreenshotStack } from './ScreenshotStack'
import { sectionIds } from '../../config/navigation'
import './SecurityFeatures.css'

export function SecurityFeatures() {
  const { t } = useTranslation()
  const titleId = useId()
  return <section className="security-features" id={sectionIds.security} tabIndex={-1} aria-labelledby={titleId}>
    <h2 id={titleId}>{t(securityMessages.title)}</h2>
    <div className="security-features__list">
      {securityFeatures.map((feature, index) => <article key={feature.id} className="security-feature" data-reverse={index % 2 === 1}>
        <div className="security-feature__copy"><h3>{t(feature.title)}</h3><p>{t(feature.description)}</p></div>
        <ScreenshotStack images={feature.images} title={feature.title} />
      </article>)}
    </div>
  </section>
}
