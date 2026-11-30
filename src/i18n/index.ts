import { createInstance } from 'i18next'
import { initReactI18next } from 'react-i18next'
import { defaultLocale, getRegion, locales } from '../config/locales'
import { resources } from './messages'
import { getLocaleStorage, persistLocale, readStoredLocale } from './region'

// i18next is the only language state; themes and decorative identities derive from it.
export const i18n = createInstance()

function syncRegion(language: string) {
  const region = getRegion(language)
  persistLocale(getLocaleStorage(), region.code)
  document.documentElement.lang = region.code
  document.documentElement.dataset.region = region.code
  for (const [slot, color] of Object.entries(region.ambient)) {
    document.documentElement.style.setProperty(`--nimbo-ambient-${slot}`, color)
  }
  document.title = i18n.t('Nimbo — Linux para seguridad informática.')
  document.querySelector('meta[name="description"]')?.setAttribute('content',
    i18n.t('Nimbo, distribución Linux orientada a la seguridad informática, desarrollada por LockNet.'))
}

export async function initializeI18n() {
  i18n.on('languageChanged', syncRegion)
  await i18n.use(initReactI18next).init({
    resources,
    lng: readStoredLocale(getLocaleStorage()),
    fallbackLng: defaultLocale,
    supportedLngs: locales.map((locale) => locale.code),
    load: 'currentOnly',
    initAsync: false,
    keySeparator: false,
    nsSeparator: false,
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  })
}
