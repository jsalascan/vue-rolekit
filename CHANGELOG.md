# Changelog

Todos los cambios relevantes de vue-rolekit. El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y las versiones, [SemVer](https://semver.org/lang/es/).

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

[2.0.1]: https://github.com/jsalascan/vue-rolekit/releases/tag/v2.0.1
[2.0.0]: https://github.com/jsalascan/vue-rolekit/releases/tag/v2.0.0
[1.0.3]: https://github.com/jsalascan/vue-rolekit/releases/tag/v1.0.3
