import { defaultLocale, isLocaleCode, type LocaleCode } from '../config/locales'

export const localeStorageKey = 'nimbo.locale.v1'

export function readStoredLocale(storage: Pick<Storage, 'getItem'> | null): LocaleCode {
  try {
    const stored = storage?.getItem(localeStorageKey)
    return isLocaleCode(stored) ? stored : defaultLocale
  } catch {
    return defaultLocale
  }
}

export function persistLocale(storage: Pick<Storage, 'setItem'> | null, code: LocaleCode) {
  try { storage?.setItem(localeStorageKey, code) } catch { /* Language remains usable without storage permission. */ }
}

export function getLocaleStorage(): Storage | null {
  try { return window.localStorage } catch { return null }
}
