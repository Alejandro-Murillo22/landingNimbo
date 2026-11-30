import { useTranslation } from 'react-i18next'
import { getRegion, type LocaleCode } from '../config/locales'

export function useRegion() {
  const { i18n } = useTranslation()
  return {
    region: getRegion(i18n.resolvedLanguage ?? i18n.language),
    selectRegion: (code: LocaleCode) => { void i18n.changeLanguage(code) },
  }
}
