const releaseUrl = 'https://github.com/teamlocknet/nimbo/releases/tag/v1.1.0'

export const downloadRelease = {
  version: '1.1.0',
  architecture: 'AMD64',
  format: 'ISO',
  releaseUrl,
  // The release is confirmed; its attachment URLs could not be enumerated.
  downloadUrl: releaseUrl,
  verificationUrl: releaseUrl,
  directDownloadConfirmed: false,
  verificationFilesUrlConfirmed: false,
} as const

export const downloadMessages = {
  product: 'Nimbo',
  download: 'Descargar',
  downloadLabel: 'Descargar ISO AMD64 de Nimbo',
  verification: 'SHA-256 / OpenPGP',
  methodsNote: 'Una ISO AMD64; las plataformas indican métodos de instalación y ejecución.',
} as const

export const downloadPlatforms = [
  {
    id: 'windows',
    name: 'Windows',
    summary: 'VirtualBox / VMware',
    explanation: 'Utiliza la ISO AMD64 en una máquina virtual x86-64 compatible, como VirtualBox o VMware.',
  },
  {
    id: 'macos',
    name: 'macOS',
    summary: 'Intel / Apple Silicon',
    explanation: 'Intel: virtualización x86-64 compatible. Apple Silicon: emulación x86-64, por ejemplo mediante UTM.',
  },
  {
    id: 'linux',
    name: 'Linux',
    summary: 'KVM / QEMU / USB',
    explanation: 'Utiliza KVM/QEMU, una máquina virtual compatible o un USB de arranque con la ISO AMD64.',
  },
] as const

export type DownloadPlatformId = (typeof downloadPlatforms)[number]['id']
