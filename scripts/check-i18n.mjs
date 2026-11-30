// Technical checks only: no browser, images, screenshots or saved HTML previews.
import assert from 'node:assert/strict'
import './register-typescript.mjs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

const { locales, defaultLocale } = await import('../src/config/locales.ts')
const { translationRows, invariantMessages, resources } = await import('../src/i18n/messages.ts')
const { readStoredLocale, persistLocale, localeStorageKey } = await import('../src/i18n/region.ts')
const { headerMessages } = await import('../src/config/navigation.ts')
const { heroMessages } = await import('../src/config/hero.ts')
const { footerMessages, footerLinks } = await import('../src/components/Footer/footer.config.ts')
const { galleryMessages, galleryItems } = await import('../src/components/SystemGallery/gallery.config.ts')
const { downloadMessages, downloadPlatforms } = await import('../src/components/DownloadMenu/download.config.ts')
const { toolsMessages, tools } = await import('../src/components/ToolsExplorer/tools.config.ts')
const { spiderMessages } = await import('../src/components/Spider/spider.config.ts')

const requiredMessages = new Set([
  ...Object.values(headerMessages), ...Object.values(heroMessages), ...Object.values(footerMessages),
  ...footerLinks.map((link) => link.label), ...Object.values(galleryMessages),
  ...galleryItems.flatMap((item) => [item.title, item.alt]), ...Object.values(downloadMessages),
  ...downloadPlatforms.flatMap((platform) => [platform.name, platform.summary, platform.explanation]),
  ...Object.values(toolsMessages), ...Object.values(spiderMessages),
  ...tools.flatMap((tool) => [tool.label, tool.title, tool.description,
    ...tool.demos.flatMap((demo) => [demo.label, demo.title, demo.description])]),
])
const keys = [...translationRows.map((row) => row[0]), ...invariantMessages]
assert.equal(new Set(keys).size, keys.length, 'Translation keys must be unique')
assert.equal(locales.length, 8)
assert.equal(new Set(locales.map((locale) => locale.titlePattern)).size, 8)
const tokens = (text) => [...text.matchAll(/\{\{(\w+)\}\}/g)].map((match) => match[1]).sort()
for (const { code, titlePattern, ambient } of locales) {
  const dictionary = resources[code].translation
  assert.equal(Object.keys(dictionary).length, keys.length)
  for (const key of requiredMessages) assert.ok(Object.hasOwn(dictionary, key), `${code}: missing ${key}`)
  for (const [key, value] of Object.entries(dictionary)) {
    assert.ok(value.trim().length, `${code}: empty ${key}`)
    assert.deepEqual(tokens(value), tokens(key), `${code}: interpolation tokens in ${key}`)
  }
  assert.ok(titlePattern.startsWith('url("data:image/svg+xml,'))
  for (const color of Object.values(ambient)) {
    for (const hex of color.match(/#[\da-f]{6}/gi) ?? []) {
      assert.ok(['#403739', '#35454B', '#34423B'].includes(hex), `${code}: unapproved ambient ink`)
    }
  }
}

assert.equal(readStoredLocale(null), defaultLocale)
assert.equal(readStoredLocale({ getItem: () => 'invalid' }), defaultLocale)
assert.equal(readStoredLocale({ getItem() { throw new Error('blocked') } }), defaultLocale)
assert.doesNotThrow(() => persistLocale({ setItem() { throw new Error('blocked') } }, 'ja-JP'))
for (const { code } of locales) assert.equal(readStoredLocale({ getItem: () => code }), code)
console.log(`Catalog checks: ${locales.length} languages × ${keys.length} messages, complete configured UI coverage, interpolation and storage fallbacks OK.`)

// Minimal platform adapters test the actual bootstrap side effects, not a browser UI.
const storage = new Map([[localeStorageKey, 'pt-BR']])
const ambientProperties = new Map()
const meta = { content: '', setAttribute(name, value) { this[name] = value } }
globalThis.window = {
  localStorage: { getItem: (key) => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value) },
  matchMedia: () => ({ matches: true }),
}
globalThis.document = {
  documentElement: { lang: '', dataset: {}, style: { setProperty: (key, value) => ambientProperties.set(key, value) } },
  title: '', querySelector: () => meta,
}
const { i18n, initializeI18n } = await import('../src/i18n/index.ts')
await initializeI18n()
assert.equal(i18n.resolvedLanguage, 'pt-BR', 'Restore persisted preference before rendering')
const { default: App } = await import('../src/App.tsx')

for (const region of locales) {
  await i18n.changeLanguage(region.code)
  assert.equal(document.documentElement.lang, region.code)
  assert.equal(document.documentElement.dataset.region, region.code)
  assert.equal(storage.get(localeStorageKey), region.code)
  assert.equal(document.title, i18n.t('Nimbo — Linux para seguridad informática.'))
  assert.equal(meta.content, i18n.t('Nimbo, distribución Linux orientada a la seguridad informática, desarrollada por LockNet.'))
  for (const [slot, color] of Object.entries(region.ambient)) assert.equal(ambientProperties.get(`--nimbo-ambient-${slot}`), color)
  const markup = renderToStaticMarkup(createElement(App))
  assert.equal((markup.match(/<h1\b/g) ?? []).length, 1)
  assert.equal((markup.match(/class="regional-title__ink"/g) ?? []).length, 8)
  assert.equal((markup.match(/data-active="true"/g) ?? []).length, 1)
  assert.ok(markup.includes(`lang="${region.code}" data-current="true" aria-pressed="true"`))
  assert.ok(markup.includes(i18n.t(heroMessages.description)))
  assert.ok(markup.includes(i18n.t(tools[0].description)))
  assert.equal((markup.match(/<video\b/g) ?? []).length, 1)
  assert.equal((markup.match(/<source\b/g) ?? []).length, 1)
  assert.ok(markup.includes(tools[0].demos[0].media.mp4))
  for (const key of requiredMessages) assert.equal(typeof i18n.t(key), 'string')
  const label = i18n.t(galleryMessages.select, { title: i18n.t(galleryItems[0].title) })
  assert.ok(!label.includes('{{') && label.includes(i18n.t(galleryItems[0].title)))
}
console.log(`i18n: ${locales.length} languages, ${keys.length} messages each, complete UI coverage, interpolation, persistence, metadata, palettes and title/selector bindings OK (no browser).`)
