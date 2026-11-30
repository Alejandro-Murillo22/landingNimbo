// Only these approved ambient inks are used in regional themes and title motifs.
const warm = '#403739'
const mineral = '#35454B'
const slate = '#34423B'
const mix = (first: string, second: string) => `color-mix(in srgb, ${first} 70%, ${second})`

function pattern(paths: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="64" viewBox="0 0 96 64"><g fill="none" stroke="${mineral}" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter">${paths}</g></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

// One registry for language, environment, title and future cultural accessories.
export const locales = [
  {
    code: 'es-CO', label: 'Español (Colombia)', culture: 'colombia',
    ambient: { warm, mineral, slate },
    titlePattern: pattern(`<path d="m-12 8 16 16L20 8l16 16L52 8l16 16L84 8l16 16M-12 40l16 16 16-16 16 16 16-16 16 16 16-16 16 16M4 8v8m16 12v8m16-28v8m16 12v8m16-28v8m16 12v8"/><path stroke="${warm}" stroke-width="4" d="M6 32h4m8 0h4m12 0h4m16 0h4m8 0h4m12 0h4"/>`),
  },
  {
    code: 'en-US', label: 'English', culture: 'united-states',
    ambient: { warm: mix(mineral, warm), mineral, slate: mix(slate, mineral) },
    titlePattern: pattern(`<path d="M0 16h22l10 10h24V4m40 44H74L64 38H40v26M4 44l6 5-6 5m12 0h10"/><g stroke="${slate}"><circle cx="56" cy="4" r="3"/><circle cx="22" cy="16" r="3"/><circle cx="40" cy="38" r="3"/><path d="M72 12h16m-8-8v16"/></g>`),
  },
  {
    code: 'pt-BR', label: 'Português (Brasil)', culture: 'brazil',
    ambient: { warm: mix(slate, warm), mineral: mix(mineral, slate), slate },
    titlePattern: pattern(`<path d="M-24 14Q0-8 24 14t48 0 48 0M-24 30Q0 8 24 30t48 0 48 0M-24 46Q0 24 24 46t48 0 48 0"/><g stroke="${slate}"><path d="m24 14 16 16 32-16M40 30l8 22"/><circle cx="24" cy="14" r="3"/><circle cx="72" cy="14" r="3"/><circle cx="48" cy="52" r="3"/></g>`),
  },
  {
    code: 'fr-FR', label: 'Français', culture: 'france',
    ambient: { warm, mineral: mix(mineral, warm), slate: mix(slate, mineral) },
    titlePattern: pattern(`<path d="M0 12h30m8 0h22m8 0h28M0 52h18m8 0h40m8 0h22M24 0v64m48-64v64M10 26h8m14 0h24m22 0h8M10 38h8m14 0h8m8 0h8m22 0h8"/><path stroke="${warm}" d="m36 32 8-8 8 8-8 8Z"/>`),
  },
  {
    code: 'de-DE', label: 'Deutsch', culture: 'germany',
    ambient: { warm: mix(warm, mineral), mineral: mix(slate, mineral), slate: mix(mineral, slate) },
    titlePattern: pattern(`<path d="M6 8h24v18H6ZM60 38h24v18H60ZM62 6h18v14H62ZM30 17h16v30h14m-14-30V13h16M18 26v22h16"/><path stroke="${warm}" d="M12 14h12m-12 6h8m58 24H66m0 6h8M34 42h8v12h-8Z"/>`),
  },
  {
    code: 'it-IT', label: 'Italiano', culture: 'italy',
    ambient: { warm: mix(warm, slate), mineral: mix(mineral, warm), slate },
    titlePattern: pattern(`<path d="m24 4 20 20-20 20L4 24Zm48 28 20 20-20 20-20-20ZM0 52h12m4 0h12m4 0h12M52 12h8m4 0h12m4 0h12"/><g stroke="${warm}"><path d="m24 16 8 8-8 8-8-8ZM58 40h8v8h-8Zm20 16h8v8h-8Z"/></g>`),
  },
  {
    code: 'ja-JP', label: '日本語', culture: 'japan',
    ambient: { warm: mix(mineral, warm), mineral: mix(mineral, slate), slate: mix(warm, slate) },
    titlePattern: pattern(`<path d="M-24 32a24 24 0 0 1 48 0 24 24 0 0 1 48 0 24 24 0 0 1 48 0M-16 32a16 16 0 0 1 32 0m16 0a16 16 0 0 1 32 0m16 0a16 16 0 0 1 32 0M0 64a24 24 0 0 1 48 0 24 24 0 0 1 48 0M8 64a16 16 0 0 1 32 0m16 0a16 16 0 0 1 32 0"/><path stroke="${slate}" d="M0 38h10v-5h6v5h16m20 0h10v-5h6v5h16"/>`),
  },
  {
    code: 'ko-KR', label: '한국어', culture: 'south-korea',
    ambient: { warm: mix(slate, warm), mineral, slate: mix(slate, warm) },
    titlePattern: pattern(`<path d="M8 10h20v16M44 6v24m-8-12h16M64 10h22v18H64ZM8 42v14h22M44 42h16m-8-8v28M76 42v16h16"/><g stroke="${warm}"><path d="M28 26h16m8-8h12M30 56h14m16-14h16"/><circle cx="44" cy="26" r="2.5"/><circle cx="76" cy="42" r="2.5"/></g>`),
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
