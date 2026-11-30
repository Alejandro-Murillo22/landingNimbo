import { locales } from '../../config/locales'
import { useRegion } from '../../i18n/useRegion'
import './RegionalTitle.css'

export function RegionalTitle({ children }: { children: string }) {
  const { region } = useRegion()
  return (
    <span className="regional-title">
      <span>{children}</span>
      {locales.map((locale) => (
        <span key={locale.code} className="regional-title__ink" aria-hidden="true"
          data-active={region.code === locale.code} style={{ backgroundImage: locale.titlePattern }}>
          {children}
        </span>
      ))}
    </span>
  )
}
