import type { DemoMedia } from './tools.types'

const mp4 = (folder: string): DemoMedia => ({
  mp4: `/media/tools/${folder}/demo.mp4`, aspectRatio: 16 / 9, showWindowFrame: false,
})
const segment = (media: DemoMedia, startFrame: number, endFrame: number): DemoMedia => ({
  ...media, segment: { startFrame, endFrame, fps: 60 },
})

const red = mp4('red/status')
const net = mp4('net/connection')
const integration = mp4('integration/integrity')
const apt = mp4('apt/repository')

// Boundaries verified against the final phase5 timelines/render plans and QC hashes.
// See public/media/tools/README.md and manifest.json for provenance and file identity.
export const demoMedia = {
  auditInit: mp4('audit/init'), auditCapture: mp4('audit/capture'), auditVerify: mp4('audit/verify'),
  redStatus: segment(red, 0, 218), redEnable: segment(red, 218, 738), redDisable: segment(red, 738, 1308),
  netConnection: segment(net, 0, 1752), netCommunication: segment(net, 1752, 2792), netDisconnect: mp4('net/disconnect'),
  integrationTransfer: mp4('integration/transfer'),
  integrationIntegrity: segment(integration, 0, 404), integrationModification: segment(integration, 404, 1626),
  aptPublicKey: segment(apt, 0, 672), aptRepository: segment(apt, 672, 2240), aptInstallation: mp4('apt/installation'),
} as const
