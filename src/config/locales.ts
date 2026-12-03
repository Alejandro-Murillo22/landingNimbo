// Regional nuances stay within the neutral black and dark-reflection palette.
const warm = '#101010'
const mineral = '#202020'
const slate = '#101010'
const mix = (first: string, second: string) => `color-mix(in srgb, ${first} 70%, ${second})`

// Shared registry for language and ambient themes.
export const locales = [
  {
    code: 'es-CO', label: 'Español (Colombia)',
    ambient: { warm, mineral, slate },
  },
  {
    code: 'en-US', label: 'English',
    ambient: { warm: mix(mineral, warm), mineral, slate: mix(slate, mineral) },
  },
  {
    code: 'pt-BR', label: 'Português (Brasil)',
    ambient: { warm: mix(slate, warm), mineral: mix(mineral, slate), slate },
  },
  {
    code: 'fr-FR', label: 'Français',
    ambient: { warm, mineral: mix(mineral, warm), slate: mix(slate, mineral) },
  },
  {
    code: 'de-DE', label: 'Deutsch',
    ambient: { warm: mix(warm, mineral), mineral: mix(slate, mineral), slate: mix(mineral, slate) },
  },
  {
    code: 'it-IT', label: 'Italiano',
    ambient: { warm: mix(warm, slate), mineral: mix(mineral, warm), slate },
  },
  {
    code: 'ja-JP', label: '日本語',
    ambient: { warm: mix(mineral, warm), mineral: mix(mineral, slate), slate: mix(warm, slate) },
  },
  {
    code: 'ko-KR', label: '한국어',
    ambient: { warm: mix(slate, warm), mineral, slate: mix(slate, warm) },
  },
] as const

export type LocaleCode = (typeof locales)[number]['code']
export const defaultLocale: LocaleCode = 'es-CO'

export function getRegion(code: string | undefined) {
  return locales.find((locale) => locale.code === code) ?? locales[0]
}

export function isLocaleCode(code: unknown): code is LocaleCode {
  return typeof code === 'string' && locales.some((locale) => locale.code === code)
}
