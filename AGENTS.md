# Nimbo — Instrucciones del proyecto

Landing oficial de Nimbo, distribución Linux orientada a seguridad informática desarrollada por LockNet. Diseño sobrio, minimalista y propio de un proyecto de software libre creado por desarrolladores.

## Reglas permanentes

1. Trabajar exclusivamente en la fase solicitada.
2. No implementar funcionalidades de fases posteriores.
3. No cambiar decisiones visuales previamente aprobadas, salvo nueva instrucción explícita del usuario.
4. No agregar adornos, cuadrículas, iconos, textos ni animaciones innecesarias.
5. No inventar capturas de pantalla, demostraciones ni resultados técnicos.
6. Inspeccionar la estructura, package.json, configuración y componentes antes de modificar el proyecto. Reutilizar lo compatible y evitar reconstrucciones o componentes duplicados.
7. Priorizar código limpio, modular, mantenible y de alto rendimiento.
8. Respetar prefers-reduced-motion y los estándares de accesibilidad. Los fondos decorativos deben permanecer ocultos a lectores de pantalla y no interceptar eventos.
9. No instalar dependencias innecesarias. Servir fuentes y recursos localmente, sin solicitudes externas en ejecución.
10. No realizar commits ni publicar cambios sin autorización.
11. Al finalizar cada fase, ejecutar las comprobaciones técnicas necesarias, incluyendo TypeScript y producción. Entregar un resumen breve de cambios, pruebas y errores pendientes; no afirmar verificaciones no realizadas. La revisión visual corresponde al propietario, según las reglas siguientes.
12. Detenerse al finalizar cada fase y esperar aprobación explícita antes de avanzar.

## Optimización de tokens (reglas permanentes)

- No generar imágenes, capturas de pantalla, maquetas ni previsualizaciones visuales.
- No utilizar herramientas de captura del navegador salvo autorización explícita.
- No generar informes extensos.
- No repetir instrucciones ya documentadas en AGENTS.md.
- Inspeccionar únicamente los archivos relevantes para la fase actual.
- Evitar reescribir componentes que ya funcionan.
- Ejecutar las comprobaciones técnicas necesarias.
- Al finalizar, proporcionar un resumen breve de cambios, pruebas y errores pendientes.
- El propietario realizará la revisión visual directamente en el navegador.

## Fundación visual de la fase 1 (aprobada)

- Paleta: exterior `#101012`, base `#1C1E1F`, gris cálido `#403739`, azul mineral `#35454B`, verde pizarra `#34423B`, panel futuro `#111516`, texto `#D1CFC0`.
- Centralizar el tema en `src/theme.css`; preparar sobrescrituras mediante variables CSS sin implementar temas regionales, traducciones ni cambios de idioma.
- Marco centrado de aproximadamente 88.8 %, márgenes de 5.6 %, radio de 16 px y borde blanco al 10 %. Conservar 74 px superiores y 24 px inferiores en escritorio.
- Usar altura mínima de revisión que pueda crecer con contenido futuro; evitar altura fija y bloqueo global del scroll vertical.
- Degradados amplios y orgánicos al 65 %. Grano estático monocromático con fractalNoise, frecuencia 0.87, tres octavas, opacidad de 16 % y mezcla soft-light.
- Reutilizar AmbientBackground y su configuración. Esta paleta sustituye los antiguos estudios cromáticos y sus atajos temporales.
- Bricolage Grotesque principal y JetBrains Mono técnica, con los pesos y subconjuntos necesarios, servidos localmente.
- La fase 1 no incorpora contenido visible. Las ampliaciones requieren una fase posterior expresamente autorizada.
- Railway, Zen Browser, Omarchy y Warp son referencias conceptuales; no copiar diseños completos.

## Fase 2 — Header y navegación principal (aprobada)

- Implementar únicamente el header y su navegación; conservar exactamente el fondo, el tema, las fuentes y el sistema ambiental aprobados.
- Situar el header fuera del marco ambiental, ocupando el espacio superior ya reservado. Compartir alineación y ancho con el marco. Usar Flexbox y flujo natural, sin fixed ni sticky.
- Identidad textual `nimbo.`, Bricolage Grotesque 600, aproximadamente 32 px y espaciado ligeramente negativo; sin logotipo gráfico ni efectos.
- Enlaces: Documentación, GitHub y Descargar. Centralizar URLs y textos en `src/config/navigation.ts`, sin incorporar todavía una biblioteca de internacionalización.
- GitHub: `https://github.com/teamlocknet/nimbo`. Documentación usa provisionalmente ese repositorio hasta confirmar su URL. Descargar enlaza a `https://github.com/teamlocknet/nimbo/releases`.
- Descargar lleva un chevron descendente decorativo, sin desplegable de descarga ni iconos de plataformas.
- En móvil conservar identidad y descarga visibles; el menú de enlaces secundarios debe admitir teclado, Escape, foco visible y cierre al interactuar fuera.
- Respetar prefers-reduced-motion. No instalar dependencias de navegación.
- No incorporar hero, footer, selector de idiomas o herramientas, capturas de ISO, videos, araña, cursor personalizado, ASCII, partículas, nuevos degradados, cuadrículas decorativas ni información de versiones.
- Verificar TypeScript, producción, alineación y responsive, y comprobar que el fondo aprobado permanece intacto. Detenerse al finalizar la fase 2 hasta aprobación explícita.

## Fase 3 — Hero principal e identidad visual (aprobada)

- Implementar únicamente el hero dentro del marco ambiental existente. Mantener intactos el header, la paleta, las fuentes, los estilos globales y los componentes ambientales aprobados.
- Contenido exacto: `nimbo.`, `Linux para seguridad informática.`, `Descargar ISO`, `Explorar` y `Debian 12 · AMD64 · v1.0.0`. No agregar más textos visibles.
- Un único h1, Bricolage Grotesque 600 disponible, tamaño con clamp de aproximadamente 150–190 px en escritorio, color sólido aprobado y composición centrada. Información técnica en JetBrains Mono de 11–13 px con opacidad reducida.
- Hero sin fondo propio, marcos adicionales, alturas rígidas ni 100vh/100dvh. Usar padding amplio y responsive, dejando flujo natural para las secciones futuras.
- Descargar ISO reutiliza navigationUrls.download. Explorar permanece deshabilitado mientras no exista su destino; el componente admite onExplore para la integración futura, sin inventar secciones ni enlaces.
- Centralizar los textos en src/config/hero.ts y reutilizar la identidad y las URLs existentes. No instalar dependencias.
- No incorporar araña, ASCII, partículas, cursor personalizado, animaciones complejas, capturas de ISO, terminales simuladas, videos, footer, selectores, desplegable de descargas, nuevos colores ni degradados.
- Verificar TypeScript, producción, accesibilidad y responsive a 1920, 1440, 1280, 768 y 390 px, además de conservar las fases aprobadas. Detenerse al finalizar hasta aprobación explícita.

## Fase 4 — Centro de descargas (aprobada)

- Incorporar únicamente el desplegable compartido por Descargar y Descargar ISO. Conservar las proporciones, espacios, colores, tipografías, header, hero y fondo aprobados; solo cambiar las conexiones de los dos botones.
- Usar DownloadMenu y DownloadMenuProvider: un solo panel mediante portal al body, una sola instancia abierta, sin modificar el layout ni ser recortado por el marco ambiental.
- Superficie local del desplegable `#1A1C1E`, ancho preferido de 304 px que se reduce si lo requiere el viewport, borde blanco al 10 %, radio de 8 px y sombra discreta. No añadir colores al tema global ni nuevos fondos ambientales.
- Centralizar versión, arquitectura, URLs y textos en download.config.ts. Release oficial: `https://github.com/teamlocknet/nimbo/releases/tag/v1.0.0`. Si no se confirma un archivo ISO o de verificación específico, conservar esa página como destino e informar la limitación.
- No inventar nombres de archivos, URLs directas, tamaños, firmas, hashes ni compatibilidad probada. Una sola ISO AMD64; Windows, macOS y Linux son métodos de instalación y ejecución. Apple Silicon requiere emulación x86-64, no una ISO ARM64.
- Usar SVG monocromáticos locales, incluyendo Tux reconocible. Las ilustraciones vectoriales originales de DownloadIcons.tsx tienen licencia MIT delimitada en icons.LICENSE; no incorporar una biblioteca de iconos.
- Apertura por opacidad, desplazamiento de 6 px y escala 0.98 durante 200 ms; cierre de 150 ms; chevron gira 180 grados. Desactivar transiciones con prefers-reduced-motion.
- Posicionar normalmente debajo del activador; ajustar al viewport visible y, si falta espacio, situar encima y habilitar scroll interno. Recalcular al cambiar tamaño, scroll o contenido.
- Cerrar con Escape, pulsación exterior, cambio de foco o límites de Tab. Escape y el cierre sobre espacio no interactivo devuelven foco al activador; Tab continúa en el orden natural y una pulsación en otro control respeta su foco. Usar aria-expanded, aria-controls, foco visible y enlaces/botones nativos, sin roles de menú ARIA.
- Mantener Explorar deshabilitado. No añadir selectores, footer, capturas, videos, araña, partículas, ASCII, cursor personalizado ni explorador de herramientas.
- Verificar TypeScript, producción, apertura desde ambos botones, exclusividad, plataformas, foco, enlaces, posiciones responsive, consola y conservación visual. Detenerse al finalizar esta fase.

## Fase 5 — Ancho horizontal y pasarela de capturas (aprobada)

- Únicamente ampliar el espacio horizontal y añadir SystemGallery inmediatamente después de Hero, dentro del marco ambiental existente.
- Esta fase sustituye el ancho histórico de 88.8 % por 95 % en escritorio, con márgenes aproximados de 2.5 %. Centralizar en --frame-width y --frame-gutter de theme.css. Compartir alineación del header y marco, sin max-width limitante.
- Márgenes adaptativos en tablet/móvil. Conservar radios, paleta, fuentes, intensidades, grano, todos los espacios verticales y la disposición del hero. No modificar componentes o estilos previos salvo las variables horizontales y la inserción de la galería.
- SystemGallery muestra Conoce Nimbo., una captura central al 76 % en escritorio, anterior y siguiente parcialmente visibles, laterales escalados al 91 % y opacidad reducida. En móvil, central al 86 % y laterales al 94 %.
- Cuatro elementos configurables: Escritorio, Terminal, Navegador y Gestor de archivos. Galería circular con flechas, indicadores, estado seleccionado, mouse, gestos táctiles y teclado. Sin autoplay ni dock global.
- Mientras no existan imágenes reales, mostrar únicamente espacios reservados 16:9, fondo #141819, borde sutil, radio de 8 px, nombre y Captura pendiente. No generar ni descargar imágenes sustitutas, fondos falsos, terminales, ventanas ni capturas de otras distribuciones.
- gallery.config.ts centraliza id, título, src opcional, alt y dimensiones/relación. Src vacío o fallido conserva el espacio reservado; al cargar una imagen real desaparece el texto provisional. Usar object-fit contain, sin deformar ni recortar información.
- Directorio previsto: public/media/iso/, con desktop.webp, terminal.webp, browser.webp y file-manager.webp cuando estén disponibles. No crear archivos de imagen ficticios. Documentar las rutas.
- Transiciones de 500 ms sin rebotes ni perspectiva; desactivarlas con prefers-reduced-motion. Contener el overflow dentro de la pasarela y preservar el desplazamiento vertical táctil.
- Mantener Explorar deshabilitado y el centro de descargas intacto. No añadir herramientas, footer, idiomas, araña, accesorios culturales, cursores, partículas, ASCII, videos, nuevas paletas ni textos publicitarios.
- Verificar aprovechamiento horizontal a 1920, 1440 y 1280 px, métricas verticales, alineación, descargas, circularidad, arrastre, touch, teclado, placeholders, consola, TypeScript y producción. Detenerse al finalizar hasta aprobación explícita.

## Fase 6 — Explorador interactivo de herramientas (aprobada)

- Incorporar únicamente ToolsExplorer después de SystemGallery, dentro del mismo marco ambiental, con id estable herramientas y título Herramientas. Conectar Explorar mediante su propiedad existente, conservando su apariencia y todas las secciones aprobadas.
- No modificar estilos globales, paleta, tipografías, ancho de 95 %, márgenes, distribución vertical previa, fondo, header, hero, centro de descargas ni pasarela. La única conexión previa autorizada es Explorar.
- Selector local compacto Audit, Red, Net, Integración y APT, con selección inicial Audit. Sin Inicio, dock global, fixed ni sticky. Superficie #171A1C; panel único de #111516 al 52 %, borde sutil, radio 12 px y grid 30/70 en escritorio.
- Configuración tipada en tools.config.ts y tools.types.ts: cinco herramientas y dieciséis demos (4/3/3/3/3). Una única selección por toolId/demoId sincroniza nombre, descripción, funcionalidades, ventana, contexto e indicadores. Al cambiar herramienta, seleccionar su primera demo.
- Mostrar nombres y descripciones editoriales proporcionados por el propietario, pendientes de contraste con las herramientas reales antes de publicar. No inventar resultados. En APT, describir InRelease y la cadena de hashes de Packages/.deb, sin afirmar firmas individuales de los .deb.
- Las demos sin media muestran solo icono de video, nombre y Grabación pendiente, sin video, controles, duración, comandos, hashes o salidas ficticias. Campos multimedia y anotaciones permanecen ausentes hasta contar con archivos y tiempos reales.
- DemoStage utiliza una ventana principal y dos capas decorativas, sin videos secundarios, perspectiva ni blur. Superficie principal #0D0E0E; marco opcional #292E30, capas con los colores mineral y cálido existentes. showWindowFrame debe poder desactivarse para evitar duplicar barras de las grabaciones.
- DemoPlayer usa HTMLVideoElement con controles nativos, MP4/WebM, poster, sonido inicialmente silenciado, reinicio y teclado. Los controles aparecen solo tras recibir metadata real. Pausar y reiniciar al cambiar demo, pausar al salir de pantalla o esconderse el documento; limpiar observadores y listeners. No autoplay, loop ni avance automático. Cargar exclusivamente media de la demo activa, con preload metadata, sin bibliotecas nuevas.
- Separar navegación, presentación, reproducción y transiciones. Mantener un único panel y la sección montados. Salida de 200 ms y entrada de 220 ms, con opacidad, desplazamiento de 5 px y escala 0.97, cancelando timers/RAF obsoletos. Movimiento reducido cambia inmediatamente, sin animación.
- Reservar espacio adaptable en introducción, selectores y contexto para mantener estable la altura al alternar contenido. En tablet/móvil apilar contenido y mantener legibles textos y controles, sin overflow horizontal.
- Selector principal con patrón de tabs y teclado. Funcionalidades e indicadores con botones nativos, grupos etiquetados y aria-pressed. Foco visible; Explorar enfoca el h2 y desplaza a la sección, inmediatamente con prefers-reduced-motion.
- Preparar public/media/tools/ con audit (init, capture, verify, report), red (status, enable, disable), net (connection, communication, disconnect), integration (transfer, integrity, modification) y apt (public-key, repository, installation). Solo .gitkeep hasta recibir demo.mp4, demo.webm y poster.webp reales.
- DemoAnnotation admite id, startTime, endTime, title, description y position opcional; no inventar marcas temporales ni renderizar todavía overlays sincronizados.
- No incorporar footer, idiomas, araña, accesorios, cursor personalizado, partículas, ASCII, videos generados, terminales simuladas, nuevos degradados o paletas, navegación flotante ni funcionalidades de fase 7.
- Verificar TypeScript, producción, las cinco herramientas y dieciséis demos, sincronización, contexto, transiciones, teclado, Explorar, estabilidad, responsive (1920/1440/1280/768/390 px), ausencia de solicitudes multimedia, consola y conservación de fases previas. Informar explícitamente de reproducción o compatibilidad no verificadas por ausencia de videos reales. Detenerse al finalizar esta fase, sin commits ni publicación.

## Fase 7 — Footer (aprobada)

- Footer fuera del marco ambiental, alineado mediante la misma celda y márgenes compartidos del header y marco. Reutilizar tema, fuentes y URLs existentes.
- Identidad nimbo., crédito LockNet, enlaces Documentación/GitHub/Releases, idiomas en texto y línea inferior © 2026 LockNet. / GNU/Linux · Debian 12.
- Centralizar idiomas BCP 47 en src/config/locales.ts, con es-CO inicial. Lista provisional estática, sin botones o enlaces que simulen cambios de idioma, colores o accesorios.
- No modificar las seis fases aprobadas salvo insertar Footer en App. No añadir dependencias, multimedia ni efectos nuevos.
- Ejecutar TypeScript y producción; sin capturas ni revisión visual automatizada. Resumen final de máximo 150 palabras. Detenerse al finalizar.

## Fase 8 y 8.1 — Internacionalización e identidad regional (aprobada)

- Autorizada la internacionalización completa con i18next y react-i18next, sustituyendo las restricciones históricas sobre idiomas y temas regionales de fases anteriores.
- Una única instancia i18next mantiene el idioma. Derivar de ella la región; no duplicar estado, selectores ni registros regionales. src/config/locales.ts centraliza los ocho códigos BCP 47, nombres nativos, matices ambientales, motivos del título e identidad cultural reutilizable en fases futuras.
- El selector existente del footer debe funcionar sin recarga y persistir mediante localStorage, con es-CO como valor inicial y tolerancia a almacenamiento bloqueado o valores inválidos.
- Traducir toda la interfaz, incluidos textos técnicos explicativos, alternativas y etiquetas accesibles. Conservar marcas, versiones, protocolos, IDs de navegación y fuentes locales. Las traducciones deben mantener las selecciones de galería y herramientas.
- Los temas regionales reutilizan únicamente los tres colores ambientales aprobados y sus mezclas. Conservar superficies, intensidad del 65 %, grano, geometría y espaciados existentes.
- Confinar los ocho motivos vectoriales a las letras del h1 nimbo., conservando tipografía, tamaño, peso, posición y base #D1CFC0. Transición de 500 ms y respeto a movimiento reducido; sin selectores adicionales ni araña.
- No generar imágenes, capturas ni previsualizaciones. Ejecutar TypeScript, producción y comprobaciones de traducciones/persistencia; entregar un resumen breve y detenerse.

## Fase 9 — Araña articulada (aprobada)

- Araña original en Canvas 2D global mediante portal, fuera del layout y sin interceptar eventos. Canvas limitado al viewport y adaptado al DPR; posición en coordenadas del documento.
- Anatomía pixelada, ocho patas segmentadas, apoyos estables, marcha alternada y máquina idle/walking/turning/inspecting/collecting. Configuración y capas separadas de locomoción, comportamiento, renderizado y región.
- Puntos digitales únicamente ficticios y decorativos, sin datos del visitante ni solicitudes de red. Evitar pausas sobre contenido importante. No añadir sistemas de partículas o telarañas.
- Reutilizar useRegion sin reiniciar posición ni animación. Preparar la capa cultural sin implementar accesorios.
- requestAnimationFrame/deltaTime, pausa con documento oculto, control accesible en el footer, persistencia de su preferencia y respeto a movimiento reducido. Limpiar frames, listeners y observers.
- No modificar las secciones aprobadas salvo la conexión de la mascota y su control discreto. Sin dependencias nuevas, imágenes, capturas, previsualizaciones ni commits. Ejecutar TypeScript, producción y pruebas numéricas/de ciclo de vida. Resumen de máximo 150 palabras y detenerse.

## Fase 10 — Skins y accesorios culturales

- Ocho variantes culturales en src/components/Spider/skins/, elegidas exclusivamente por el estado regional existente. Colombia inicial con sombrero vueltiao y ruana.
- Accesorios pixelados en capas, con paletas secundarias locales y anclajes compartidos de cabeza, cefalotórax, abdomen y laterales. Mantener intactos anatomía, articulación, locomoción, velocidad, exploración y máquina de estados.
- Cambiar vestimenta sin reiniciar canvas, posición, dirección, estado ni datos recogidos. Transición de 400 ms entre capas, continua ante selecciones rápidas e inmediata con movimiento reducido o mascota desactivada.
- No modificar otras secciones, temas globales ni internacionalización; sin selector de skins, dependencias nuevas, imágenes, capturas, previsualizaciones ni commits.
- Verificar las ocho variantes, anclajes, giros, continuidad regional, limpieza y rendimiento mediante pruebas técnicas, TypeScript y producción. Resumen de máximo 100 palabras y detenerse.

## Integración audiovisual final

- Integrar exclusivamente los diez MP4 finales de videosFinal mediante copia, sin modificar, mover, eliminar, recomprimir ni recodificar originales. Centralizar rutas y segmentos en media.config.ts y conservar una sola copia por archivo compartido.
- Mantener las dieciséis funcionalidades: quince con grabaciones reales y Reportes pendiente. Límites temporales contrastados con observaciones editoriales, presupuestos de fotogramas finales y SHA-256 de los informes QC externos; no estimar timestamps.
- Conservar diseño, fuentes, colores, internacionalización, araña y skins. Sin nuevos zooms CSS, dependencias ni commits. Controles nativos, contain 16:9, carga metadata únicamente del seleccionado, pausa y liberación del anterior; cambiar idioma conserva el video y su tiempo.
- Los controles nativos muestran el tiempo del archivo completo; búsquedas, reinicio y reproducción se delimitan al segmento. Sin autoplay o avance automático entre funcionalidades. Respetar movimiento reducido y ocultación del documento.
- Verificar archivos/rutas/hashes, segmentos, reproducción y limpieza, TypeScript y producción. Pruebas de navegador sin interfaz gráfica ni capturas cuando sea posible; no atribuirles revisión visual continua o fluidez garantizada a 60 FPS. Resumen máximo de 150 palabras y detenerse.

## Simplificación del título y herramientas (actualización vigente)

- Retirar la araña, sus skins, animaciones, control del footer y pruebas específicas. Eliminar los motivos regionales del título y sus recursos; conservar idiomas y matices ambientales existentes.
- El h1 nimbo. queda en blanco sólido, con la misma tipografía, tamaño, posición y proporciones. Retirar únicamente la línea Debian 12 · AMD64 · v1.0.0 y sus estilos; conservar descripción, botones y espacios restantes.
- Mantener exclusivamente Audit y Net, con sus siete pasos originales, seis asignaciones multimedia y Reportes pendiente. Conservar diseño, navegación, reproductor y segmentos; no eliminar los MP4 originales ni modificar el fondo, la paleta general, la galería o las demás secciones.
- Verificar TypeScript, producción, traducciones y medios sin capturas ni previsualizaciones. Sin commits ni publicación.

## Navegación flotante y separación vertical (actualización vigente)

- Header fijo al borde superior y alineado con los márgenes existentes, sin fondo, bordes, sombra, blur ni superficies semitransparentes. Conservar logotipo, enlaces y descargas; el menú móvil muestra únicamente enlaces, sin tarjeta. El espacio vacío del header no intercepta controles de la página.
- Elegir por contraste los tonos claro/oscuro existentes para cada control según la superficie de fondo; transición de color de 180 ms, inmediata con movimiento reducido. Limpiar observers, listeners y RAF, sin estado React por fotograma.
- Reservar altura de navegación en el layout y en los desplazamientos internos. Hero con mínimo del viewport visible menos la reserva superior; galería y herramientas con mínimo de 100svh, padding vertical compartido y crecimiento natural. Footer con mayor espacio vertical. Sin scroll snapping, líneas divisorias nuevas ni marcos adicionales.
- Conservar fondo ambiental, fuentes, paleta y componentes internos. Verificar TypeScript, producción, responsive, contraste y navegación sin capturas ni previsualizaciones; sin commits ni publicación.

## Capturas reales, reproductores completos y secciones editoriales (actualización vigente)

- Mantener el proyecto existente. Navbar fijo de ancho completo con fondo exterior opaco, sin tarjeta ni esquinas; GitHub utiliza el símbolo original local. El inicio conserva tamaños, fondo y botones, sin subtítulo ni línea técnica.
- Copiar sin alterar los 14 PNG seleccionados de Downloads a public/media/screenshots; excluir 09-menu-internet.png. Galería con tres capturas reales, sin diapositiva vacía: portátil frontal CSS, proporciones originales, precarga y avance circular de 4500 ms. Conservar navegación manual, pausa accesible, pausa por interacción/visibilidad y movimiento reducido.
- Audit/Net: una grabación completa por herramienta, nombre/descripción y reproductor amplio, sin pasos, columnas, indicadores, capas apiladas ni textos inferiores. Medios definitivos sin configurar hasta recibirlos; rutas previstas audit/full.mp4 y net/full.mp4. Controles personalizados: reproducir/pausar y progreso; clic sobre video, posiciones independientes, pausa solo al cambiar herramienta, sin reinicio por render/idioma ni pausa por scroll/animación. Streaming nativo, preload metadata/none, sin blobs ni autoplay.
- Después: Herramientas integradas con Wireshark, Nmap y Tor Browser, logos originales locales y configuración ampliable; Seguridad y funcionalidades con ocho bloques alternados 30/70, parejas diagonales intercambiables sin cambio de tamaño, doble clic/Enter para ampliar, Escape y retorno de foco. No incluir controles o miniaturas en los bloques editoriales.
- Conservar fondo ambiental, paleta, fuentes, botones e idiomas. Traducir las nuevas cadenas a los ocho idiomas. Mantener sin alterar los MP4 anteriores, fuera de la configuración activa; no generar sustitutos de recursos pendientes. Registrar procedencias y condiciones de marcas.
- Verificar TypeScript, producción, imágenes/logos locales, responsive, carrusel, capturas, selectores y reproductor; sin capturas ni previsualizaciones. Servidor 127.0.0.1:5173 activo, sin commits, pushes ni despliegues.

## Corrección de navegación, portátil y transiciones (actualización vigente)

- Navbar con anclas reales: inicio, conoce-nimbo, herramientas y seguridad. Desplazamiento suave y reserva superior para títulos; teclado y móvil funcionales. GitHub usa el SVG original de Octicons local con aviso MIT.
- Conoce Nimbo es exclusivamente una galería: tres capturas reales dentro de portátiles frontales con marco, cámara, bisagras y base metálica SVG con teclado/panel táctil. Solo flechas discretas, indicadores y nombre; no controles de reproducción ni progreso.
- Un único intervalo de 4500 ms desde el montaje avanza el carrusel, sin reiniciarse por renderizados/idioma/selección ni detenerse por hover, foco o scroll. Saltar ticks solo con documento oculto. Movimiento reducido elimina la animación, sin impedir el cambio de imagen. Transiciones de 650 ms con translate3d, scale, opacity y cubic-bezier(0.22, 1, 0.36, 1); nodos persistentes y vuelta circular equivalente sin salto visual.
- Seguridad mantiene dos imágenes montadas y fuentes constantes, con alineación diagonal de píxeles y dos fases de 280/340 ms: separación, cambio de profundidad y asentamiento. Sin cambio de tamaño, desapariciones ni controles adicionales. Conservar ampliación por doble clic/Enter y Escape.
- Mantener reproductor exclusivamente en Herramientas propias, sin etapas ni capas y sin modificar su lógica de reproducción estable. No tocar herramientas integradas, fuentes, paleta, fondo, título ni botones de descarga.
- Capturas locales autorizadas para la verificación visual de esta corrección. Ejecutar pruebas reales de interacción, varios ciclos, responsive, consola, TypeScript y producción; informar lo no comprobado. Sin commits, pushes ni despliegues; servidor 5173 activo.

## Comandos

- Inicio: `npm run dev`.
- TypeScript: `npm exec tsc -- -b`.
- Producción: `npm run build`.
- En PowerShell con scripts deshabilitados, usar `npm.cmd`.
- Si el sandbox impide que esbuild lea directorios ascendentes al cargar la configuración, usar Node.js compatible con TypeScript nativo y `npm run build -- --configLoader native` o `npm run dev -- --configLoader native`. No modificar permisos del sistema para eludir el error.
