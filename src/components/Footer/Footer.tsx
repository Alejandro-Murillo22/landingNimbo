import { useTranslation } from 'react-i18next'
import { locales } from '../../config/locales'
import { useRegion } from '../../i18n/useRegion'
import { Spider } from '../Spider/Spider'
import { footerLinks, footerMessages } from './footer.config'
import './Footer.css'

export function Footer() {
  const { t } = useTranslation()
  const { region, selectRegion } = useRegion()
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <div>
          <p className="site-footer__brand">{t(footerMessages.brand)}</p>
          <p className="site-footer__credit">{t(footerMessages.credit)}</p>
        </div>
        <nav aria-label={t(footerMessages.navigation)}>
          <ul className="site-footer__links">
            {footerLinks.map((link) => <li key={link.id}><a href={link.href}>{t(link.label)}</a></li>)}
          </ul>
        </nav>
      </div>

      <div className="site-footer__languages" role="group" aria-label={t(footerMessages.languages)}>
        <ul>
          {locales.map((locale) => (
            <li key={locale.code}>
              <button type="button" className="site-footer__language" lang={locale.code}
                data-current={locale.code === region.code} aria-pressed={locale.code === region.code}
                onClick={() => selectRegion(locale.code)}>
                {locale.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="site-footer__bottom">
        <p>{t(footerMessages.copyright)}<Spider /></p>
        <p className="site-footer__system">{t(footerMessages.system)}</p>
      </div>
    </footer>
  )
}
