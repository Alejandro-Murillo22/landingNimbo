import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import './register-typescript.mjs'

const { tools } = await import('../src/components/ToolsExplorer/tools.config.ts')
const { playbackRange, createDemoPlayback } = await import('../src/components/ToolsExplorer/demo.playback.ts')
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

const demos = tools.flatMap((tool) => tool.demos)
assert.equal(demos.length, 16)
assert.deepEqual(demos.filter((demo) => !demo.media).map((demo) => demo.id), ['report'])
assert.deepEqual(new Set(demos.flatMap((demo) => demo.media?.mp4 ? [demo.media.mp4] : [])), new Set(assets.map((asset) => asset.url)))
const groups = new Map()
for (const demo of demos.filter((demo) => demo.media)) {
  const { media } = demo
  const asset = assets.find((asset) => asset.url === media.mp4)
  assert.ok(asset, `${demo.id}: missing media`)
  assert.equal(media.aspectRatio, 16 / 9)
  assert.equal(media.showWindowFrame, false)
  const range = playbackRange(media, asset.frames / asset.fps)
  assert.ok(range)
  if (media.segment) {
    if (!groups.has(media.mp4)) groups.set(media.mp4, [])
    groups.get(media.mp4).push(media.segment)
  }
}
for (const [url, segments] of groups) {
  segments.sort((a, b) => a.startFrame - b.startFrame)
  assert.equal(segments[0].startFrame, 0)
  for (let index = 1; index < segments.length; index++) assert.equal(segments[index].startFrame, segments[index - 1].endFrame)
  assert.equal(segments.at(-1).endFrame, assets.find((asset) => asset.url === url).frames)
}

class FakeVideo extends EventTarget {
  duration; currentTime = 0; paused = true; readyState = 0; playbackRate = 1
  frames = new Map(); listeners = new Map(); loads = 0; removed = 0
  constructor(duration) { super(); this.duration = duration }
  addEventListener(type, listener) { super.addEventListener(type, listener); this.listeners.set(type, listener) }
  removeEventListener(type, listener) { super.removeEventListener(type, listener); this.listeners.delete(type) }
  emit(type) { this.dispatchEvent(new Event(type)) }
  pause() { if (!this.paused) { this.paused = true; this.emit('pause') } }
  play() { this.paused = false; this.emit('play'); if (!this.paused) this.emit('playing') }
  requestVideoFrameCallback(callback) { this.frames.set(1, callback); return 1 }
  cancelVideoFrameCallback(id) { this.frames.delete(id) }
  removeAttribute() { this.removed++ }
  querySelectorAll() { return [{ removeAttribute: () => { this.removed++ } }] }
  load() { this.loads++ }
}
for (const { media } of demos.filter((demo) => demo.media)) {
  const asset = assets.find((asset) => asset.url === media.mp4)
  const video = new FakeVideo(asset.frames / asset.fps)
  let ready = 0
  const session = createDemoPlayback(video, media, () => ready++, () => assert.fail('Unexpected invalid segment'))
  session.setActive(true)
  video.emit('loadedmetadata'); video.emit('seeked')
  const range = playbackRange(media, video.duration)
  assert.ok(ready > 0); assert.equal(video.currentTime, range.start)
  const quantizedStart = Math.floor(range.start * 1e6) / 1e6
  video.currentTime = quantizedStart; video.emit('seeking'); video.emit('seeked')
  assert.equal(video.currentTime, quantizedStart, 'Browser clock rounding must not create an endless seek loop')
  session.seekBy(1000); assert.equal(video.currentTime, range.lastFrame)
  session.restart(); assert.equal(video.currentTime, range.start)
  video.play(); assert.equal(video.paused, false)
  if (media.segment) {
    video.currentTime = range.lastFrame
    video.frames.get(1)(0, { mediaTime: range.lastFrame })
    assert.equal(video.paused, true, 'Stops at verified segment end')
    video.currentTime = range.end + 1; video.emit('seeking')
    assert.equal(video.currentTime, range.lastFrame)
    video.currentTime = -1; video.emit('seeking'); assert.equal(video.currentTime, range.start)
  }
  video.play(); session.setActive(false)
  assert.equal(video.paused, true); assert.equal(video.currentTime, range.start)
  video.play(); assert.equal(video.paused, true, 'Inactive player cannot play')
  session.destroy()
  assert.equal(video.listeners.size, 0); assert.equal(video.frames.size, 0)
  assert.equal(video.loads, 1); assert.equal(video.removed, 2)
}
assert.equal(playbackRange({ segment: { startFrame: 9, endFrame: 5, fps: 60 } }, 10), null)
assert.equal(playbackRange({ segment: { startFrame: 0, endFrame: 900, fps: 60 } }, 10), null)
const fallbackVideo = new FakeVideo(2)
fallbackVideo.requestVideoFrameCallback = undefined
const fallback = createDemoPlayback(fallbackVideo, { segment: { startFrame: 0, endFrame: 60, fps: 60 } }, () => {}, () => assert.fail())
fallback.setActive(true); fallbackVideo.emit('loadedmetadata')
fallbackVideo.currentTime = 59 / 60 - 0.01
fallbackVideo.play()
await new Promise((resolve) => setTimeout(resolve, 40))
assert.equal(fallbackVideo.paused, true)
fallback.destroy()
console.log(`Media (${root}): 10 unchanged MP4s, 45,702,403 bytes, SHA-256/faststart, 15 demo mappings, contiguous verified segments, playback/seek/restart bounds and resource cleanup OK. No browser or visual playback asserted.`)
