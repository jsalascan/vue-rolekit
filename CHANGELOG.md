# Changelog

Todos los cambios relevantes de vue-rolekit. El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y las versiones, [SemVer](https://semver.org/lang/es/).

## [2.1.2] - 2027-01-01

### Corregido

- `RDatePicker`: RePág y AvPág desde los días 29, 30 o 31 ya no se saltan los meses más cortos. Desde el 31 de enero, AvPág lleva al último día de febrero y no a marzo.

## [2.1.1] - 2026-12-23

Sin cambios en los componentes: solo documentación.

### Documentación

- Paso entre la portada y los componentes con fundido: el índice lateral ya no aparece ni desaparece de golpe.
- Al cambiar de página se empieza arriba en el acto, sin desplazamiento animado desde la altura anterior.
- Entrada escalonada de la portada, reducida a un fundido con `prefers-reduced-motion`.
- Iconos en las categorías del índice lateral.
- README sin el enlace «Ver en vivo», que llevaba a un componente suelto: los ejemplos en vivo están en la documentación.

## [2.1.0] - 2026-12-23

### Cambiado

- `RCommandPalette` en móvil:
  - Panel flotante con márgenes en lugar de pantalla completa: tocar fuera la cierra y el teclado no la tapa.
  - Campo de 16 px, para que iOS no haga zoom.
  - En pantallas táctiles se ocultan las pistas de teclado (Esc, atajos y Enter).
- `RCommandPalette`: las filas con descripción tienen relleno vertical y el campo de búsqueda ya no se encoge cuando la lista es larga.

### Documentación

- Reel del hero en versión clara y oscura, según el tema.
- Etiqueta «nuevo» unificada.
- Lista de componentes en rejilla, y compacta en móvil.
- Ejemplos sin huecos vacíos en móvil.
- Título del hero siempre en dos líneas.

## [2.0.1] - 2026-12-17

### Cambiado

- Metadatos del paquete: descripción, palabras clave, `sideEffects` para tree-shaking, campos `style`, `unpkg` y `jsdelivr`, y la entrada `vue-rolekit/style.css`.
- La imagen del README se ve también en npm.

## [2.0.0] - 2026-12-17

### Añadido

- 30 componentes nuevos:
  - **Formulario:** `RSegmented`, `RSlider`, `RNumberInput`, `RPinInput`, `RAutocomplete`, `RTagsInput`, `RListbox`, `RRating`, `RColorPicker` y `RFileUpload`.
  - **Datos:** `RStat`, `RTag`, `RAvatarGroup`, `RKbd`, `RTree`, `RTimeline`, `RMeterGroup`, `RCarousel` y `RImage`.
  - **Navegación:** `RMenu`, `RCommandPalette`, `RStepper` y `RContextMenu`.
  - **Feedback:** `RDrawer`, `REmptyState`, `RPopover` y `RConfirmDialog`.
  - **Utilidades:** `RDivider`, `RCopyButton` y `RSplitter`.
- `RIcon`, con más de 60 iconos y el catálogo `icons`, y los composables `useConfirm` y `useToast().promise`.
- Tokens: `--rk-surface*`, `--rk-accent-ink`, `--rk-focus`, `--rk-h-*`, `--rk-radius-*`, `--rk-font-display`, `--rk-ease` y `--rk-dur*`.

### Cambiado

- Rediseño completo en grafito y lima, con Red Hat Display, Red Hat Text e IBM Plex Mono.
- `RPagination`: número de huecos constante e indicador que se desliza.
- `RAlert`, `RCard`, `RCheckbox`, `RSkeleton` y `RTable`: estilos revisados al píxel.

### Migración

- Las variables de 1.x siguen existiendo. Para conservar el aspecto anterior, fija `--rk-radius` y `--rk-font-sans` en tu `:root`.

## [1.0.3] - 2026-10-15

- Estética de documento técnico y modo oscuro automático.

[2.1.2]: https://github.com/jsalascan/vue-rolekit/releases/tag/v2.1.2
[2.1.1]: https://github.com/jsalascan/vue-rolekit/releases/tag/v2.1.1
[2.1.0]: https://github.com/jsalascan/vue-rolekit/releases/tag/v2.1.0
[2.0.1]: https://github.com/jsalascan/vue-rolekit/releases/tag/v2.0.1
[2.0.0]: https://github.com/jsalascan/vue-rolekit/releases/tag/v2.0.0
[1.0.3]: https://github.com/jsalascan/vue-rolekit/releases/tag/v1.0.3
