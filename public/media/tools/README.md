# Grabaciones finales

## Configuración vigente: una grabación completa por herramienta

Los diez MP4 descritos más abajo se conservan como recursos históricos, sin fuentes activas en la landing. Las grabaciones completas de Audit y Net siguen pendientes. No se usan los clips anteriores para simularlas.

Al recibir los archivos reales, copiar a `public/media/tools/audit/full.mp4` y `public/media/tools/net/full.mp4`. En cada entrada de `src/components/ToolsExplorer/tools.config.ts`, añadir `media: { mp4: '/media/tools/audit/full.mp4', aspectRatio: 16 / 9 }` o la ruta equivalente de Net. `poster` es opcional y debe apuntar solo a una imagen real disponible.

El reproductor mantiene una instancia por herramienta para conservar tiempos independientes. Cambiar herramienta pausa la anterior sin reiniciarla. No hay autoplay, etapas, segmentos, observadores de visibilidad ni pausa al desplazar la página. Los controles visibles son exclusivamente reproducción/pausa y una barra de progreso; el video también responde a clic, Espacio/K y flechas. Las fuentes usan preload metadata solo para la herramienta activa y none para la inactiva; no se descargan mediante fetch ni se convierten a blobs.

## Registro histórico de archivos y segmentos

Diez MP4 originales copiados sin recodificación. `manifest.json` registra nombre de origen, ruta local, tamaño, SHA-256 y metadatos contrastados con ffprobe y los informes QC finales de la producción audiovisual. Los originales de `videosFinal` permanecen intactos. Cada archivo compartido tiene una sola copia.

Los segmentos usan fotogramas del archivo final, a 60 FPS, con intervalos `[inicio, fin)`. Se obtuvieron de `analysis/phase5/<video>/render-plan.json` (`timeline.spans`), contrastados con `config/phase5/<video>.timeline.json` y las observaciones editoriales reales de `analysis/phase4/<video>/editorial.md` del proyecto audiovisual.

| Archivo original | Funcionalidades y fotogramas finales | Límites de la grabación original contrastados |
| --- | --- | --- |
| red.mp4 | Estado 0–218; activación 218–738; desactivación 738–1308 | 4.4 s: inicio de activación; 15 s: inicio de desactivación |
| net-connect.mp4 | Conexión 0–1752; comunicación 1752–2792 | 42 s: inicio de la secuencia de ping; handshake y estados anteriores quedan en conexión |
| integration-verify.mp4 | Integridad 0–404; alteración 404–1626 | 8 s: inicio de escritura de la modificación; el segmento final incluye su detección |
| apt-repository.mp4 | Clave pública 0–672; repositorio 672–2240 | 25 s: inicio de sources.list, después de la lectura de clave y fingerprint |

Audit (inicialización, captura, verificación), transferencia, desconexión e instalación utilizan sus archivos completos. Reportes conserva el espacio reservado. Las rutas de ejecución se centralizan en `media.config.ts`; no se crean archivos por segmento ni posters ficticios.

El reproductor conserva los controles nativos. Su barra y tiempos representan el archivo completo; las búsquedas, reinicio y reproducción quedan limitados al intervalo seleccionado. Al alcanzar su último fotograma se pausa, sin avanzar automáticamente. Solo se monta una fuente seleccionada y se libera al desmontar. No se garantiza una tasa efectiva de 60 FPS: depende del navegador y dispositivo. Las verificaciones de metadatos o eventos no sustituyen una revisión visual de reproducción continua.
