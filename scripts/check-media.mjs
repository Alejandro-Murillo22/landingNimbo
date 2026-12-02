import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import './register-typescript.mjs'

const { tools } = await import('../src/components/ToolsExplorer/tools.config.ts')
const root = process.argv.includes('--production') ? 'dist' : 'public'
const { assets } = JSON.parse(fs.readFileSync(path.join(root, 'media/tools/manifest.json'), 'utf8'))
assert.equal(assets.length, 10)
assert.equal(new Set(assets.map((asset) => asset.sha256)).size, 10)
for (const asset of assets) {
  const bytes = fs.readFileSync(path.join(root, asset.url))
  assert.equal(bytes.length, asset.bytes)
  assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'), asset.sha256)
  assert.equal(asset.fps, 60)
  assert.equal(asset.width, 1920); assert.equal(asset.height, 1080)
  assert.equal(asset.codec, 'h264'); assert.equal(asset.audio, false)
  // Inspect the actual MP4 atom order rather than trusting the manifest flag.
  const atoms = []
  for (let offset = 0; offset + 8 <= bytes.length;) {
    let size = bytes.readUInt32BE(offset)
    const type = bytes.toString('ascii', offset + 4, offset + 8)
    if (size === 1) size = Number(bytes.readBigUInt64BE(offset + 8))
    if (size === 0) size = bytes.length - offset
    assert.ok(size >= 8 && offset + size <= bytes.length)
    atoms.push(type); offset += size
  }
  assert.ok(atoms.indexOf('moov') >= 0 && atoms.indexOf('moov') < atoms.indexOf('mdat'), 'Faststart preserved')
}

assert.deepEqual(tools.map(tool => tool.id), ['audit','net'])
assert.ok(tools.every(tool => tool.media === undefined), 'Full recordings remain unconfigured')
const captures=JSON.parse(fs.readFileSync(path.join(root,'media/screenshots/manifest.json'),'utf8'))
assert.equal(captures.length,14)
assert.ok(!captures.some(item => item.name === '09-menu-internet.png'))
for(const capture of captures){const bytes=fs.readFileSync(path.join(root,'media/screenshots',capture.name));assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),capture.sha256)}
console.log('Media: 10 original MP4s unchanged and inactive; 14 genuine PNGs intact; excluded screenshot absent; two full recordings pending.')
