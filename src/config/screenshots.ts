export interface ScreenshotAsset { src: string; width: number; height: number }

export const screenshots = {
  welcome: { src: '/media/screenshots/01-bienvenida.png', width: 1896, height: 1007 },
  desktop: { src: '/media/screenshots/02-escritorio.png', width: 1896, height: 1007 },
  evidence: { src: '/media/screenshots/03-evidencia-alterada-detectada.png', width: 1896, height: 1007 },
  ports: { src: '/media/screenshots/04-nmap-cero-puertos-abiertos.png', width: 1896, height: 1007 },
  files: { src: '/media/screenshots/11-gestor-archivos-caso.png', width: 1280, height: 720 },
  caseEvidence: { src: '/media/screenshots/12-gestor-archivos-evidencia.png', width: 1280, height: 720 },
  tor: { src: '/media/screenshots/05-tor-browser-conectado.png', width: 1896, height: 1007 },
  leak: { src: '/media/screenshots/06-fuga-bloqueada.png', width: 1896, height: 1007 },
  wireshark: { src: '/media/screenshots/07-wireshark-capturando.png', width: 1896, height: 1007 },
  storage: { src: '/media/screenshots/manual-01-disco-cifrado.png', width: 792, height: 642 },
  offline: { src: '/media/screenshots/manual-02-sin-conexion.png', width: 792, height: 642 },
  safeBrowsing: { src: '/media/screenshots/manual-03-navegar-seguro.png', width: 792, height: 642 },
  integrity: { src: '/media/screenshots/manual-04-pruebas-intocables.png', width: 792, height: 642 },
  privateNetwork: { src: '/media/screenshots/manual-05-red-privada.png', width: 792, height: 642 },
  offlineUpdates: { src: '/media/screenshots/manual-06-actualizar-sin-internet.png', width: 792, height: 642 },
  ready: { src: '/media/screenshots/manual-07-todo-listo.png', width: 792, height: 642 },
} satisfies Record<string, ScreenshotAsset>
