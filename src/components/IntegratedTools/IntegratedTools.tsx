import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { integratedMessages, integratedTools } from './integrated.config'
import './IntegratedTools.css'

export function IntegratedTools() {
  const { t } = useTranslation()
  const titleId = useId()
  return <section className="integrated-tools" aria-labelledby={titleId}>
    <h2 id={titleId}>{t(integratedMessages.title)}</h2>
    <p>{t(integratedMessages.description)}</p>
    <ul className="integrated-tools__list">
      {integratedTools.map((tool) => <li key={tool.id}>
        <img src={tool.logo} alt="" width="144" height="144" loading="lazy" decoding="async"
          onLoad={(event) => { event.currentTarget.style.opacity = '1' }}
          onError={(event) => { event.currentTarget.style.opacity = '0' }} />
        <h3>{tool.name}</h3>
      </li>)}
    </ul>
  </section>
}
