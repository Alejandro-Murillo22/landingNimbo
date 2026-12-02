# Nimbo — Internacionalización e identidad regional

## Integración actual de capturas y demostraciones

Corrección vigente: el navbar enlaza las secciones reales sin recargar; GitHub utiliza el SVG local de Octicons con su licencia MIT. El carrusel no tiene controles de video: mantiene un intervalo único de 4500 ms, incluso con hover/foco o cambios de idioma, y transiciones de 650 ms. Las capturas se muestran en un portátil con base SVG, teclado y panel táctil. Seguridad usa una transición por fases de 620 ms para separar las imágenes antes de cambiar su profundidad; ambas conservan fuente, dimensiones y nodos. Las decisiones anteriores descritas a continuación se mantienen como historial.

El navbar fijo ocupa todo el ancho con una superficie opaca del tono exterior, para separar sus enlaces del contenido. El inicio conserva el logotipo blanco y los botones, sin subtítulo. La galería presenta tres capturas reales en un portátil CSS frontal, precargadas y con avance circular cada 4500 ms; se puede pausar y navegar manualmente. Se suspende el avance al interactuar, ocultar la pestaña o solicitar movimiento reducido.

Herramientas propias muestra Audit y Net, una breve introducción y un reproductor de ancho completo. Las grabaciones completas aún no están configuradas. Herramientas integradas y Seguridad y funcionalidades se añaden después, con ocho bloques editoriales, capturas alternadas y ampliación por doble clic o Enter. Las parejas intercambian posición con un clic (Espacio con teclado). Escape cierra la ampliación y devuelve el foco.

Recursos reales: public/media/screenshots/. Procedencias de marca: public/media/brands/SOURCES.md. Si faltan logotipos, ejecutar en PowerShell `powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\download-brand-assets.ps1`. No se solicitan fuentes, traducciones, imágenes ni logos externos al utilizar la página.

Para incorporar videos, consultar public/media/tools/README.md. Para agregar herramientas de terceros, ampliar integrated.config.ts. Los ocho idiomas se mantienen; landing.messages.ts contiene las nuevas traducciones. Las secciones inferiores de este documento conservan el historial de decisiones anteriores.

Fundación de la landing oficial de Nimbo, distribución Linux orientada a seguridad informática desarrollada por LockNet. Reutiliza React, TypeScript, Vite, Tailwind CSS y AmbientBackground del proyecto inicial.

La página conserva las cinco fases aprobadas e incorpora el explorador Herramientas. inmediatamente después de la pasarela. Explorar enlaza ahora funcionalmente con esa sección, sin cambiar su apariencia.

## Iniciar

Requiere Node.js 22.12 o posterior.

```sh
npm install
npm run dev
```

En PowerShell con ejecución de scripts deshabilitada, usar `npm.cmd`. Si las restricciones del sandbox impiden cargar la configuración de Vite con esbuild, Node.js con soporte nativo de TypeScript permite:

```powershell
npm.cmd run dev -- --configLoader native
```

Abrir la dirección local indicada por Vite.

## Header y navegación

`src/components/Header/Header.tsx` y su CSS implementan navegación fija, alineada con el marco existente y sin fondo, bordes, sombras ni blur. `useNavigationContrast` elige los tonos existentes según el contraste con las superficies inferiores; los controles mantienen foco visible y respetan movimiento reducido. La descarga sigue utilizando su panel independiente y el menú móvil conserva únicamente sus enlaces, sin tarjeta.

`src/config/navigation.ts` centraliza las direcciones y los textos con claves estables para su futura internacionalización:

- Documentación: provisionalmente `https://github.com/teamlocknet/nimbo`; no hay otra URL confirmada en el proyecto.
- GitHub: `https://github.com/teamlocknet/nimbo`.
- Descargar: `https://github.com/teamlocknet/nimbo/releases`.

Descargar conserva sus dimensiones de 38 px de alto y ahora activa DownloadMenu. Los enlaces de navegación se abren en la pestaña actual.

Por debajo de 640 px, Menú muestra los enlaces secundarios mientras la identidad y Descargar permanecen visibles. El control expone aria-expanded y aria-controls, permite navegación normal por Tab y cierra con Escape, al pulsar fuera, al salir el foco o al volver a escritorio. Escape devuelve el foco al control. Los estados focus-visible son explícitos y las transiciones de opacidad de 180 ms se desactivan con prefers-reduced-motion.

No se añadieron dependencias. Los componentes ambientales, el tema, los archivos de fuentes y la configuración de paquetes permanecen intactos.

## Hero principal

`src/components/Hero/Hero.tsx` y su CSS incorporan una sección semántica dentro del main ambiental, con un único h1. `src/config/hero.ts` centraliza las cadenas con claves estables y reutiliza el nombre de marca de la configuración existente.

El contenido visible es exactamente:

- `nimbo.`
- `Linux para seguridad informática.`
- `Descargar ISO`
- `Explorar`
- `Debian 12 · AMD64 · v1.0.0`

El título usa Bricolage Grotesque 600 y clamp, con máximo de 180 px. La descripción utiliza la misma fuente en peso 400 y la información técnica JetBrains Mono 400 de 12 px, con opacidad de 72 %. Los colores proceden del tema aprobado.

La sección tiene padding adaptable, sin fondo propio, marcos adicionales, altura fija ni unidades vh/dvh. El contenido posterior podrá seguir en el flujo natural. Los botones miden 160 × 44 px, comparten un espacio de 12 px y se apilan cuando no caben horizontalmente.

Descargar ISO conserva sus dimensiones y activa el mismo DownloadMenu del header. Explorar es el mismo botón nativo, ahora conectado mediante onExplore a la sección herramientas: enfoca su título y usa scroll suave, o inmediato con prefers-reduced-motion.

Los controles tienen foco visible y transiciones discretas de opacidad, desactivadas con prefers-reduced-motion. No hay animaciones de entrada ni efectos sobre el título.

## Centro de descargas

`src/components/DownloadMenu/DownloadMenu.tsx` exporta DownloadMenu y DownloadMenuProvider. Los activadores reutilizan exactamente las clases visuales del header y del hero. Un contexto coordina ambos y monta un solo panel mediante portal a document.body, sin duplicar contenido, estilos o lógica y sin desplazar la página ni depender del overflow del marco.

`download.config.ts` centraliza versión 1.0.0, arquitectura AMD64, formato ISO, release, destinos y textos con claves para futura internacionalización. El panel contiene:

- Nimbo v1.0.0 e ISO · AMD64, con enlace compacto de descarga.
- Windows — VirtualBox / VMware.
- macOS — Intel / Apple Silicon.
- Linux — KVM / QEMU / USB.
- Una explicación desplegable por plataforma y una nota que aclara que los tres métodos usan la misma ISO AMD64.
- SHA-256 / OpenPGP, con escudo decorativo.

Las explicaciones son orientativas; no afirman compatibilidad probada. macOS diferencia virtualización x86-64 en Intel de emulación x86-64 en Apple Silicon. No se anuncian ISO ARM64 ni instaladores nativos de Windows o macOS. La distinción de emulación está respaldada por la [información oficial de UTM](https://getutm.app/).

La superficie del panel es #1A1C1E, con ancho preferido de 304 px, borde blanco al 10 %, radio de 8 px, padding de 14 px y sombra discreta. Se reutilizan las fuentes y variables existentes. El ancho se reduce según el viewport visible cuando es necesario. ResizeObserver y eventos de scroll/resize recalculan el anclaje: normalmente debajo del botón, encima si falta espacio, con altura máxima y scroll interno en pantallas bajas. No hay bloqueo del scroll de la página.

Apertura con opacidad, desplazamiento de 6 px y escala 0.98 durante 200 ms; cierre de 150 ms y chevron giratorio. prefers-reduced-motion elimina las transiciones. Escape devuelve el foco al activador; la pulsación exterior cierra, preservando el foco de otros controles cuando corresponde. Tab y Shift-Tab continúan el orden lógico sin encerrar el foco. El panel usa una región etiquetada y enlaces/botones nativos, sin roles de menú ARIA. Durante el cierre queda inert y deja de recibir eventos.

`DownloadIcons.tsx` contiene SVG locales originales y monocromáticos, incluido un Tux reconocible. La licencia MIT de estas ilustraciones se incluye en icons.LICENSE; son representaciones locales, no recursos gráficos oficiales de los fabricantes. No se incorporaron paquetes de iconos ni dependencias adicionales.

### URLs consultadas y límites

Se consultó el [release oficial v1.0.0](https://github.com/teamlocknet/nimbo/releases/tag/v1.0.0), cuya página muestra instrucciones de verificación. El listado dinámico de adjuntos y la API del release no fueron accesibles desde la herramienta de consulta. No se pudo confirmar una URL directa de ISO ni una URL específica de los archivos de verificación.

Por ello, tanto downloadUrl como verificationUrl apuntan provisionalmente a esa página del release. No se dedujeron nombres de ISO, URLs de archivos, tamaños, firmas ni hashes. Los indicadores directDownloadConfirmed y verificationFilesUrlConfirmed permanecen en false.

## Pasarela del sistema operativo

`src/components/SystemGallery/SystemGallery.tsx` implementa SystemGallery dentro del marco ambiental continuo, con el título Conoce Nimbo. No hay fondo de sección independiente ni cuadrícula de tarjetas.

La captura central ocupa 76 % del ancho de la pasarela en escritorio. Las laterales se muestran parcialmente, con escala 0.91 y opacidad 0.78. En móvil la central ocupa 86 % y las laterales usan escala 0.94. Los marcos tienen fondo #141819, borde sutil y radio de 8 px, sin sombras ni degradados propios.

La navegación circular usa copias visuales y reposicionamiento sin transición al completar una vuelta. Solo la captura seleccionada se expone a lectores de pantalla; las otras quedan aria-hidden e inert. Las flechas y los indicadores están limitados a esta sección y el estado seleccionado se anuncia mediante aria-live.

Controles disponibles:

- Flechas anterior/siguiente e indicadores de selección directa.
- Arrastre horizontal mediante Pointer Events y gestos táctiles, con scroll vertical y pinch zoom permitidos.
- Flechas izquierda/derecha, Home y End cuando el visor tiene foco, además del teclado normal de los botones.
- Transiciones de 500 ms y ajuste progresivo de escala y opacidad; prefers-reduced-motion las desactiva. No hay autoplay ni avance por temporizador. El timeout interno solo finaliza una transición si su evento se cancela.

El componente acepta una lista opcional de elementos. Una lista vacía no renderiza la sección; con un solo elemento se deshabilitan los controles de avance. No se instalaron dependencias.

### Incorporar las capturas reales

`gallery.config.ts` centraliza id, title, src opcional, alt y width/height o aspectRatio. Los cuatro elementos iniciales son Escritorio, Terminal, Navegador y Gestor de archivos. Todos tienen src sin definir y muestran únicamente el nombre y Captura pendiente en un espacio 16:9.

El directorio está preparado con .gitkeep. Las rutas previstas son:

```text
public/media/iso/desktop.webp
public/media/iso/terminal.webp
public/media/iso/browser.webp
public/media/iso/file-manager.webp
```

No hay archivos de imagen ficticios en estas rutas. Al disponer de una captura real, añadir su archivo y establecer, por ejemplo, `src: '/media/iso/desktop.webp'` en su elemento. Revisar el alt y definir las dimensiones o relación reales. Las rutas públicas no incluyen el prefijo public.

El texto provisional desaparece al cargar la imagen. Si no hay ruta o la carga falla, permanece el espacio reservado. Se usa object-fit contain para conservar toda la información, sin distorsión, recortes ni barras de ventana artificiales. No se generan ni descargan imágenes sustitutas.

## Explorador interactivo de herramientas

`src/components/ToolsExplorer/` separa configuración, navegación, presentación, reproducción y transición:

- tools.types.ts: Tool, ToolDemo, DemoMedia, DemoAnnotation y ToolSelection.
- tools.config.ts: cinco herramientas, dieciséis funcionalidades, textos editoriales y mensajes accesibles. No hay rutas multimedia ni anotaciones configuradas.
- ToolsExplorer.tsx: única selección por toolId/demoId y un único panel compartido. Cambiar herramienta selecciona su primera funcionalidad; lista lateral e indicadores usan la misma selección.
- ToolSelector.tsx: tabs con activación por teclado, flechas, Home y End. No es un dock, fixed ni sticky.
- FeatureSelector.tsx y DemoIndicators.tsx: grupos de botones con aria-pressed y selección por identificadores. La lista admite también navegación por flechas.
- DemoStage.tsx y useDemoTransition.ts: ventana principal con dos capas decorativas, salida de 200 ms y entrada de 220 ms. Los timers y RAF obsoletos se cancelan. No se reemplazan la sección ni el panel al seleccionar otra demo.
- DemoPlayer.tsx: HTMLVideoElement para la única demostración activa. Sin fuente, muestra exclusivamente icono de video, nombre y Grabación pendiente.
- ToolsExplorer.css: presentación 30/70 en escritorio, una columna en tablet/móvil, espacios reservados para mantener altura estable, foco visible y movimiento reducido.
- selectorKeyboard.ts: navegación de selectores y generación de identificadores DOM.

La sección conserva el fondo continuo y las fuentes existentes. El selector usa #171A1C; el panel, el token #111516 al 52 %. La ventana principal usa #0D0E0E y las dos capas posteriores emplean los colores mineral y cálido aprobados. La barra opcional #292E30 solo se muestra si una fuente real está configurada y showWindowFrame es true; permanece desactivada por defecto para evitar duplicar la interfaz de una grabación.

Los textos son contenido editorial suministrado para la presentación. Deben contrastarse con las funcionalidades reales antes de publicar. No se presentan comandos, hashes, marcas temporales ni resultados de ejecución. La descripción de APT habla de InRelease y la cadena de hashes de Packages y .deb; no afirma firmas individuales de los paquetes.

### Las dieciséis demostraciones

Cada directorio está preparado únicamente con .gitkeep. Las rutas son relativas a public/media/tools/:

| Herramienta | Funcionalidad | Directorio |
| --- | --- | --- |
| Audit | Inicialización | audit/init/ |
| Audit | Captura | audit/capture/ |
| Audit | Verificación | audit/verify/ |
| Audit | Reportes | audit/report/ |
| Red | Estado | red/status/ |
| Red | Activación | red/enable/ |
| Red | Desactivación | red/disable/ |
| Net | Conexión | net/connection/ |
| Net | Comunicación | net/communication/ |
| Net | Desconexión | net/disconnect/ |
| Integración | Transferencia | integration/transfer/ |
| Integración | Integridad | integration/integrity/ |
| Integración | Alteración | integration/modification/ |
| APT | Clave pública | apt/public-key/ |
| APT | Repositorio | apt/repository/ |
| APT | Instalación | apt/installation/ |

### Incorporar un video real

1. Añadir los archivos reales disponibles dentro del directorio correspondiente: demo.mp4, demo.webm y, opcionalmente, poster.webp. No crear archivos vacíos ni registrar rutas de formatos que no existan.
2. Añadir media a la demo correspondiente de tools.config.ts. Las rutas públicas comienzan por /media/tools/ y no incluyen public. Por ejemplo, solo después de añadir el archivo real:

```ts
media: {
  mp4: '/media/tools/audit/init/demo.mp4',
  // Añadir webm y poster únicamente si esos archivos también existen.
  aspectRatio: 16 / 9,
  showWindowFrame: false,
}
```

3. Definir aspectRatio según el recurso. La ventana conserva su área visual 16:9; object-fit contain mantiene la proporción del video sin recortar información ni desplazar el panel. Si la grabación ya incluye su barra de ventana, mantener showWindowFrame en false.
4. Revisar la reproducción, la legibilidad de comandos y resultados, los controles y los textos editoriales con el video definitivo.

El reproductor delega reproducción, pausa, progreso, currentTime, duration, sonido y pantalla completa a los controles nativos y al estado real de HTMLVideoElement. Los controles se habilitan tras loadedmetadata; no se dibujan tiempos ficticios. Añade reinicio y atajos cuando el video tiene foco: Espacio/K reproducen o pausan, flechas buscan cinco segundos, Home reinicia, M cambia el sonido y F solicita pantalla completa cuando el navegador lo permite. Se preserva el teclado de los controles internos del navegador.

No hay autoplay, loop ni avance entre demos. La reproducción inicia silenciada. Cambiar de demo pausa la anterior y prepara el nuevo elemento desde cero. IntersectionObserver pausa al salir de pantalla y visibilitychange al ocultar el documento; los observadores, listeners y videos se limpian al retirar el reproductor. Solo existe un video activo, con preload metadata; no se cargan los dieciséis recursos de antemano. Si fallan todos los formatos configurados, se recupera el espacio reservado sin controles activos.

DemoAnnotation admite id, startTime, endTime, title, description y position opcional. No hay valores ni overlays sincronizados en esta fase. Los tiempos deberán proceder de las grabaciones definitivas.

### Agregar una herramienta o funcionalidad

Añadir un objeto Tool en tools.config.ts con id único, label, title, description y al menos una demo. Para ampliar una herramienta, añadir un ToolDemo con id estable dentro de demos. No se necesitan componentes adicionales. Selectores, indicadores, reproducción y espacio reservado de funcionalidades se derivan de la configuración. Mantener los textos breves y volver a revisar la estabilidad si cambia significativamente su longitud.

No se incorporaron dependencias nuevas: se utilizan React, TypeScript, CSS y las APIs nativas del navegador.

## Tema y composición

`src/theme.css` centraliza la paleta oficial, tipografías, intensidad del degradado, opacidad del grano y medidas del marco. Los temas regionales cambian únicamente los tres matices ambientales mediante mezclas de la paleta aprobada.

`--navigation-height` reserva espacio para el navbar y `--section-space` comparte la separación vertical. El inicio ocupa al menos el primer viewport visible menos la reserva superior; galería y herramientas tienen un mínimo de 100svh. Las secciones crecen con su contenido, sin scroll snapping ni nuevos separadores, y los destinos internos respetan la altura del navbar.

## Idiomas e identidad regional

El footer selecciona es-CO, en-US, pt-BR, fr-FR, de-DE, it-IT, ja-JP o ko-KR sin recarga. i18next es la única fuente de estado; `useRegion` deriva la región. La preferencia se guarda en `nimbo.locale.v1`; valores inválidos o almacenamiento bloqueado utilizan es-CO. También se actualizan el idioma del documento y sus metadatos.

`src/config/locales.ts` reúne nombres nativos y paletas ambientales. Los matices del fondo conservan su transición de 500 ms; el título nimbo. se muestra en blanco sólido, sin motivos ni capas gráficas, con sus proporciones originales. La línea técnica de versión del hero se ha retirado.

`src/i18n/messages.ts` registra traducciones locales completas en columnas (español, inglés, portugués, francés, alemán, italiano, japonés y coreano). Las cadenas españolas de las configuraciones existentes son claves estables; cada nueva cadena necesita sus siete traducciones. Marcas y datos técnicos invariantes se declaran por separado. No se solicitan traducciones ni fuentes a servicios externos. Los alfabetos no cubiertos por las fuentes configuradas utilizan las fuentes del sistema.

`npm run check:i18n` comprueba cobertura, interpolación, persistencia, metadatos y conexiones del selector/título sin abrir un navegador ni crear previsualizaciones (Node.js 22.15 o posterior). La revisión visual y lingüística final corresponde al propietario.

## Simplificación vigente

La araña, sus skins, animaciones, control y pruebas específicas se han eliminado. El explorador muestra exclusivamente Audit y Net con sus siete pasos, conservando selector, navegación, reproductor, grabaciones y segmentos verificados; Reportes continúa pendiente. Los diez MP4 originales permanecen intactos aunque cinco ya no tengan una herramienta visible asociada. Las descripciones históricas de las fases siguientes documentan el desarrollo anterior.

| Token | Valor |
| --- | --- |
| Exterior | `#101012` |
| Base ambiental | `#1C1E1F` |
| Gris cálido | `#403739` |
| Azul mineral | `#35454B` |
| Verde pizarra | `#34423B` |
| Panel futuro | `#111516` |
| Texto futuro | `#D1CFC0` |

El ancho de escritorio se amplió de 88.8 % a 95 %, con márgenes de 2.5 % por lado. --frame-width y --frame-gutter comparten la configuración horizontal del header y del marco. La variable de margen combina la proporción de escritorio con una base adaptable de 12–24 px para pantallas pequeñas. No hay max-width que limite el conjunto.

Se conservan el espacio superior de 74 px, el inferior de 24 px, el radio de 16 px, el borde blanco al 10 % y la altura mínima existente. El marco crece naturalmente con la nueva sección. En pantallas de hasta 360 px de alto sigue aplicándose la adaptación vertical aprobada. No se cambiaron los estilos del hero ni del header, sus alturas, tipografías, paddings o separaciones verticales.

`src/components/ambient.config.ts` conserva la generación de los degradados amplios y del SVG. Los colores se resuelven mediante variables CSS; la intensidad conjunta del degradado es 65 %. El grano usa fractalNoise, frecuencia 0.87, tres octavas, semilla fija, saturación 0, mosaico sin costuras, opacidad de 16 % y mezcla soft-light.

`AmbientBackground` es decorativo, está oculto a lectores de pantalla, no intercepta eventos y permanece detrás del futuro contenido. No hay animaciones, tampoco con prefers-reduced-motion. Los antiguos estudios cromáticos y sus atajos temporales fueron sustituidos por la paleta oficial de esta fase.

## Fuentes locales

- `@fontsource/bricolage-grotesque`: pesos 400 y 600, subconjunto latino.
- `@fontsource/jetbrains-mono`: peso 400, subconjunto latino.

`src/main.tsx` importa únicamente esos estilos. Vite empaqueta los archivos de fuente locales con font-display swap. El documento usa Bricolage Grotesque; code, pre, kbd y samp usan JetBrains Mono. No se agregan muestras visibles de tipografía ni solicitudes a servicios de fuentes externos.

## Verificación

```powershell
npm.cmd exec tsc -- -b
npm.cmd run build
```

Alternativa para el sandbox con restricciones de lectura de esbuild:

```powershell
npm.cmd run build -- --configLoader native
```

Comprobaciones registradas de la fase 1:

- TypeScript y compilación de producción con cargador nativo: correctos.
- Aplicación compilada revisada en Edge local: 1920 × 1080, 1366 × 768, 768 × 1024, 390 × 844, 320 × 640, 844 × 390 y 640 × 320, sin desbordamientos.
- A 1920 × 1080, marco de aproximadamente 1705 × 982 px situado a 74 px del borde superior.
- Inspección visual del fondo a 1920 × 1080, sin contenido visible ni cortes entre colores.
- Fuentes locales: los tres pesos cargados correctamente en el navegador.
- Prueba temporal de contenido de 2000 px: el marco crece a 2002 px, sin recorte; el elemento de prueba fue retirado y no forma parte de la aplicación.
- Sin errores de JavaScript ni solicitudes externas durante la revisión.
- Movimiento reducido: preferencia reconocida y cero animaciones activas.

Comprobaciones ejecutadas en la fase 2:

- TypeScript y compilación de producción con cargador nativo: correctos.
- Edge sobre el build de producción: 1920 × 1080, 1366 × 768, 768 × 1024, 640 × 800, 639 × 800, 390 × 844, 320 × 640, 844 × 390, 640 × 320 y 568 × 320.
- Sin desbordamientos ni solapamiento entre identidad y descarga. Header y marco comparten exactamente posición y ancho en las diez resoluciones.
- Inspección visual en escritorio y móvil, con el menú abierto y cerrado.
- Comparación del área ambiental a 1920 × 1080 antes y después: capturas idénticas. Hashes SHA-256 sin cambios para el tema, los tres archivos ambientales, main.tsx, package.json y package-lock.json.
- Orden de tabulación en escritorio, foco visible, apertura móvil con Enter y Espacio, navegación de enlaces con Tab y cierre mediante Escape con retorno del foco: correctos.
- Cierre al pulsar fuera, al salir el foco y al pasar de móvil a escritorio: correcto.
- prefers-reduced-motion: duración de transiciones de los controles igual a cero.
- Desplazamiento de prueba de 200 px: el header se desplaza a -200 px y el marco puede crecer con el contenido. El bloque temporal usado en la comprobación se retiró.
- Sin errores de JavaScript ni solicitudes externas durante la revisión. Se comprobaron los href de los enlaces, sin navegar a sitios externos durante las pruebas.

Comprobaciones ejecutadas en la fase 3:

- TypeScript y compilación de producción con cargador nativo: correctos.
- Edge sobre el build de producción: 1920 × 1080, 1440 × 900, 1280 × 800, 768 × 1024, 390 × 844, 320 × 640 y 568 × 320, sin desplazamiento horizontal ni recorte del título o los botones.
- Título de 180, 172.8 y 153.6 px en los tres tamaños de escritorio; 92.16 px en tablet y 72 px en móvil. Se verificó su predominio sobre la descripción y su centrado.
- Inspección visual a 1920, 768 y 390 px; los dos botones conservan dimensiones iguales.
- Un solo h1, textos exactos, enlace de descarga correcto y Explorar deshabilitado, sin destino inexistente.
- Hashes SHA-256 sin cambios para once archivos: estilos globales, tema, main.tsx, los tres archivos ambientales, Header.tsx, Header.css, navigation.ts, package.json y package-lock.json.
- Header idéntico en comparación de capturas a 1920 × 1080. Área ambiental idéntica al ocultar temporalmente el hero, sin modificar el layout, para comparar el fondo antes y después.
- Navegación por Tab hasta Descargar ISO y foco visible: correctos. El botón deshabilitado se omite del orden de tabulación. El menú móvil del header conserva apertura por teclado y cierre mediante Escape con retorno del foco.
- Movimiento reducido: transiciones del hero desactivadas y cero animaciones activas.
- Sin errores de JavaScript ni solicitudes externas durante las comprobaciones.
- En la pantalla horizontal de 568 × 320, el contenido crece verticalmente y la página permite scroll natural; no se recorta para forzar una altura de pantalla.

Comprobaciones ejecutadas en la fase 4:

- TypeScript y compilación de producción con cargador nativo: correctos.
- Comparación exacta de capturas con el menú cerrado a 1920 × 1080 y 390 × 844: resultado idéntico a la fase 3. Sin cambios de dimensiones del header, marco, hero o activadores.
- Hashes SHA-256 sin cambios para doce archivos: CSS global, tema, main.tsx, los tres archivos ambientales, Header.css, Hero.css, las configuraciones de textos/navegación y package.json/package-lock.json.
- Apertura y cierre desde ambos activadores en ocho viewports: 1920 × 1080, 1440 × 900, 1280 × 800, 768 × 1024, 390 × 844, 320 × 640, 568 × 320 y 320 × 320 (dieciséis casos de posicionamiento).
- Panel dentro del viewport visible, sin desbordamiento horizontal ni cambios en las dimensiones del contenido. En vistas bajas se verificó scroll interno, incluso después de redimensionar con el panel abierto y expandir la explicación de macOS.
- Apertura con Enter y Espacio; cierre al pulsar de nuevo el activador, Escape o espacio exterior; retorno de foco, foco visible, Tab y Shift-Tab: correctos.
- Cambio de activador con un único panel y un único aria-expanded activo: correcto.
- Cierre y reapertura durante los 150 ms de transición: un único panel y foco restablecido dentro del desplegable.
- Activación por teclado de las tres plataformas: una explicación visible a la vez, sin contenido inventado sobre otros formatos o arquitecturas.
- Los dos enlaces del panel apuntan exactamente al release oficial proporcionado. No se inició una descarga ni se verificó criptográficamente una ISO en esta fase.
- prefers-reduced-motion desactiva todas las transiciones nuevas.
- Inspección visual en escritorio, móvil y viewport bajo. Sin errores de JavaScript ni solicitudes externas durante las pruebas locales.

Comprobaciones ejecutadas en la fase 5:

- TypeScript y compilación de producción con cargador nativo: correctos.
- Edge sobre el build de producción: 1920 × 1080, 1440 × 900, 1280 × 800, 768 × 1024, 390 × 844 y 320 × 640.
- En los tres tamaños de escritorio, ancho de 95 % del área útil y margen de 2.5 %. Header y marco comparten exactamente posición y ancho, sin desbordamiento horizontal.
- Comparación antes/después de posiciones, alturas, tamaños de fuente, line-height, paddings y márgenes verticales del header, hero, título, descripción, acciones e información técnica: idénticos en las seis resoluciones.
- Hashes SHA-256 intactos para dieciséis archivos previos, incluidos estilos globales, fuentes, componentes ambientales, header, hero y centro de descargas. En theme.css solo cambiaron las variables horizontales; paleta e intensidades permanecen intactas.
- Central de aproximadamente 76 % en escritorio/tablet y 86 % en móvil; ambos vecinos parcialmente visibles. Espacios reservados 16:9, con una única captura accesible y sin imágenes ni solicitudes de recursos gráficos.
- Navegación circular mediante controles: secuencia 1, 2, 3, 0, 1 y vuelta inversa 0, 3, 2, usando índices desde cero. También se comprobaron indicadores, flechas del teclado, Home y End.
- Arrastre con mouse y eventos táctiles nativos emulados mediante CDP: cambian de captura correctamente. No se probó hardware táctil físico.
- Foco visible y movimiento reducido: correctos. El centro de descargas abre desde ambos botones, conserva un único panel y cierra con Escape devolviendo el foco.
- Inspección visual en escritorio, tablet y móvil. Sin errores de JavaScript, solicitudes externas ni descargas de imágenes en la configuración actual.

Comprobaciones ejecutadas en la fase 6:

- TypeScript y compilación de producción con cargador nativo: correctos.
- Edge sobre producción: 1920 × 1080, 1440 × 900, 1280 × 800, 768 × 1024, 390 × 844 y 320 × 640.
- Las dieciséis funcionalidades se seleccionaron en cada viewport (96 combinaciones). Nombre, descripción, demo, contexto, lista e indicadores coinciden; cada herramienta selecciona su primera demo.
- Panel y sección conservan sus nodos DOM. Variación de altura del panel entre las dieciséis selecciones: cero en las seis resoluciones. El refinamiento de espacios de tablet/móvil se volvió a comprobar con movimiento reducido.
- Distribución 30/70 en escritorio y una columna en tablet/móvil, sin desplazamiento horizontal. Inspección visual de escritorio, tablet y teléfono.
- Fuente, espaciados y posiciones verticales del header y hero coinciden con el estado previo. Hashes SHA-256 sin cambios para veintiún archivos aprobados: tema, estilos, fuentes, header, hero, descargas, galería, configuraciones previas y paquetes.
- Se mantiene el ancho de escritorio de 95 % y la alineación del header con el marco.
- Se probaron indicadores directos, teclado de tabs y funcionalidades, foco visible, Home/End, fase de salida y cambios rápidos entre herramientas sin commits visuales obsoletos.
- Explorar funciona con pulsación real en escritorio y móvil, enfoca el título y desplaza a la sección. Con movimiento reducido se comprobó el desplazamiento inmediato.
- El centro de descargas abre, cierra y devuelve el foco con Escape; la pasarela conserva su navegación.
- Cinco herramientas y dieciséis demos sin media ni annotations. Cero elementos video, fuentes, controles de reproducción o solicitudes a MP4, WebM, poster o capturas inexistentes. Sin errores de JavaScript ni solicitudes externas.
- prefers-reduced-motion elimina transiciones del explorador y actualiza la demostración inmediatamente.

Limitaciones: no hay videos reales, por lo que no se probaron reproducción, códecs, audio, búsqueda, reinicio, fullscreen, errores de formatos ni pausa real fuera de pantalla. Esas rutas del reproductor se implementaron y compilaron, pero requieren los archivos definitivos para su validación multimedia. Los textos técnicos siguen pendientes de revisión editorial contra las herramientas reales antes de publicar. Las anotaciones sincronizadas no están implementadas.

Pendientes previos: incorporar capturas reales, confirmar destinos directos de ISO/verificación y la URL de documentación. La revisión de navegador cubre Edge; Firefox, Safari y hardware móvil físico no fueron evaluados.
