import type { Tool } from './tools.types'
import { demoMedia } from './media.config'

export const TOOLS_SECTION_ID = 'herramientas'

// Editorial content supplied for the presentation. Verify against the actual
// tools before publication. Report recording and timed annotations remain pending.
export const tools: readonly [Tool, ...Tool[]] = [
  {
    id: 'audit', label: 'Audit', title: 'NIMBO-AUDIT',
    description: 'Captura, verifica y documenta evidencias digitales.',
    demos: [
      { id: 'init', label: 'Inicialización', title: 'Creación de un caso de auditoría.', description: 'Prepara un caso para organizar las evidencias.', media: demoMedia.auditInit },
      { id: 'capture', label: 'Captura', title: 'Registro de archivos y huellas SHA-256.', description: 'Registra archivos y sus huellas criptográficas.', media: demoMedia.auditCapture },
      { id: 'verify', label: 'Verificación', title: 'Integridad de evidencias.', description: 'Comprueba si los archivos conservan su huella criptográfica.', media: demoMedia.auditVerify },
      { id: 'report', label: 'Reportes', title: 'Generación de informes.', description: 'Documenta las evidencias y su verificación en un informe.' },
    ],
  },
  {
    id: 'red', label: 'Red', title: 'NIMBO-RED',
    description: 'Control de la conectividad de red del entorno Nimbo.',
    demos: [
      { id: 'status', label: 'Estado', title: 'Estado de conectividad.', description: 'Consulta el estado de la red del entorno Nimbo.', media: demoMedia.redStatus },
      { id: 'enable', label: 'Activación', title: 'Activación de la red.', description: 'Presenta la activación de la conectividad.', media: demoMedia.redEnable },
      { id: 'disable', label: 'Desactivación', title: 'Desactivación de la red.', description: 'Presenta la desactivación de la conectividad.', media: demoMedia.redDisable },
    ],
  },
  {
    id: 'net', label: 'Net', title: 'NIMBO-NET',
    description: 'Comunicación privada entre equipos mediante WireGuard.',
    demos: [
      { id: 'connection', label: 'Conexión', title: 'Conexión privada.', description: 'Establece una conexión entre equipos mediante WireGuard.', media: demoMedia.netConnection },
      { id: 'communication', label: 'Comunicación', title: 'Comunicación entre nodos.', description: 'Comprueba la comunicación a través de la conexión privada.', media: demoMedia.netCommunication },
      { id: 'disconnect', label: 'Desconexión', title: 'Cierre de la conexión.', description: 'Finaliza la conexión privada entre los equipos.', media: demoMedia.netDisconnect },
    ],
  },
  {
    id: 'integration', label: 'Integración', title: 'Audit + Net',
    description: 'Transferencia de evidencias y comprobación de su integridad entre equipos.',
    demos: [
      { id: 'transfer', label: 'Transferencia', title: 'Transferencia de evidencias.', description: 'Transfiere un caso de auditoría entre equipos.', media: demoMedia.integrationTransfer },
      { id: 'integrity', label: 'Integridad', title: 'Integridad del caso recibido.', description: 'Verifica las huellas de las evidencias recibidas.', media: demoMedia.integrationIntegrity },
      { id: 'modification', label: 'Alteración', title: 'Detección de modificaciones.', description: 'Comprueba si las evidencias recibidas han cambiado.', media: demoMedia.integrationModification },
    ],
  },
  {
    id: 'apt', label: 'APT', title: 'Repositorio APT',
    description: 'Distribución de paquetes mediante metadatos firmados criptográficamente.',
    demos: [
      { id: 'public-key', label: 'Clave pública', title: 'Clave pública del repositorio.', description: 'Presenta la clave pública y su huella criptográfica.', media: demoMedia.aptPublicKey },
      { id: 'repository', label: 'Repositorio', title: 'Cadena de confianza APT.', description: 'Valida InRelease y la cadena de hashes de Packages y .deb.', media: demoMedia.aptRepository },
      { id: 'installation', label: 'Instalación', title: 'Instalación desde el repositorio.', description: 'Instala las herramientas desde el repositorio oficial.', media: demoMedia.aptInstallation },
    ],
  },
]

export const toolsMessages = {
  title: 'Herramientas.',
  toolSelector: 'Herramienta',
  featureSelector: 'Funcionalidades',
  demoSelector: 'Demostraciones',
  pending: 'Grabación pendiente',
  restart: 'Reiniciar reproducción',
  selectDemo: 'Mostrar {{title}}',
  playerLabel: 'Reproductor: {{title}}',
} as const
