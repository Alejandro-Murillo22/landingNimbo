import { screenshots, type ScreenshotAsset } from '../../config/screenshots'

export interface SecurityImage extends ScreenshotAsset { alt: string }
export interface SecurityFeature { id: string; title: string; description: string; images: readonly SecurityImage[] }

export const securityFeatures: readonly SecurityFeature[] = [
  { id: 'welcome', title: 'Bienvenida y manual', description: 'Una bienvenida y un manual reúnen las indicaciones para empezar a utilizar Nimbo.', images: [{ ...screenshots.welcome, alt: 'Bienvenida de Nimbo' }, { ...screenshots.ready, alt: 'Manual: todo listo' }] },
  { id: 'storage', title: 'Protección del almacenamiento', description: 'El manual explica el cifrado del disco y el uso de la contraseña para acceder a los datos.', images: [{ ...screenshots.storage, alt: 'Manual: disco cifrado' }] },
  { id: 'connectivity', title: 'Control de conectividad', description: 'Las indicaciones del manual permiten consultar y controlar la conexión de red del entorno.', images: [{ ...screenshots.offline, alt: 'Manual: sin conexión' }] },
  { id: 'safe-browsing', title: 'Navegación segura', description: 'El manual orienta la navegación con Tor. La captura muestra un intento de conexión fuera de Tor que fue descartado.', images: [{ ...screenshots.safeBrowsing, alt: 'Manual: navegar seguro' }, { ...screenshots.leak, alt: 'Conexión fuera de Tor descartada' }] },
  { id: 'evidence', title: 'Integridad de evidencias', description: 'Las huellas criptográficas permiten comprobar cambios en los archivos registrados. La captura muestra la detección de una modificación.', images: [{ ...screenshots.integrity, alt: 'Manual: pruebas intocables' }, { ...screenshots.evidence, alt: 'Evidencia alterada detectada' }] },
  { id: 'private-network', title: 'Red privada', description: 'El manual presenta el uso de Nimbo Net para establecer comunicaciones privadas entre equipos.', images: [{ ...screenshots.privateNetwork, alt: 'Manual: red privada' }] },
  { id: 'offline-updates', title: 'Actualizaciones sin Internet', description: 'El manual describe el procedimiento de actualización sin una conexión a Internet.', images: [{ ...screenshots.offlineUpdates, alt: 'Manual: actualizar sin Internet' }] },
  { id: 'network-analysis', title: 'Análisis y comprobaciones de red', description: 'Wireshark muestra una captura de tráfico. Nmap muestra una comprobación concreta sin puertos TCP abiertos; ese resultado no demuestra invulnerabilidad.', images: [{ ...screenshots.wireshark, alt: 'Wireshark capturando tráfico' }, { ...screenshots.ports, alt: 'Nmap: comprobación sin puertos TCP abiertos' }] },
]

export const securityMessages = {
  title: 'Seguridad y funcionalidades.',
  view: 'Ver {{title}}',
  close: 'Cerrar captura',
  instructions: 'Pulsa para intercambiar las capturas. Haz doble clic o pulsa Enter para ampliarlas.',
} as const
