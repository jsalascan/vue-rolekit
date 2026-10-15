<p align="center">
  <a href="https://jsalascan.github.io/vue-rolekit/">
    <img src="https://raw.githubusercontent.com/jsalascan/vue-rolekit/main/public/og-image.png" alt="vue-rolekit: componentes Vue 3 que se notan" width="100%" />
  </a>
</p>

<p align="center">
  <strong>53 componentes Vue 3 accesibles, tipados y con estilo propio en grafito y lima.</strong><br />
  Tema claro y oscuro, cero dependencias además de Vue y listos para SSR.
</p>

<p align="center">
  <a href="https://jsalascan.github.io/vue-rolekit/">Documentación</a> ·
  <a href="https://jsalascan.github.io/vue-rolekit/r-command-palette">Ver en vivo</a> ·
  <a href="https://www.npmjs.com/package/vue-rolekit">npm</a> ·
  <a href="#novedades-en-20">Novedades en 2.0</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/vue-rolekit"><img src="https://img.shields.io/npm/v/vue-rolekit?color=c6f432&labelColor=0e0f13&label=npm" alt="Versión en npm" /></a>
  <a href="https://www.npmjs.com/package/vue-rolekit"><img src="https://img.shields.io/npm/dm/vue-rolekit?color=c6f432&labelColor=0e0f13&label=descargas" alt="Descargas al mes" /></a>
  <a href="https://bundlephobia.com/package/vue-rolekit"><img src="https://img.shields.io/bundlephobia/minzip/vue-rolekit?color=c6f432&labelColor=0e0f13&label=gzip" alt="Tamaño gzip" /></a>
  <img src="https://img.shields.io/badge/vue-3.5%2B-c6f432?labelColor=0e0f13" alt="Vue 3.5+" />
  <img src="https://img.shields.io/badge/TypeScript-estricto-c6f432?labelColor=0e0f13" alt="TypeScript estricto" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/licencia-MIT-c6f432?labelColor=0e0f13" alt="Licencia MIT" /></a>
</p>

---

## Por qué vue-rolekit

- **Con carácter.** Tipografía Red Hat Display, mono IBM Plex y un lima que se reconoce. No parece otra plantilla más.
- **Teclado de verdad.** Flechas, Inicio/Fin, escribir para saltar, Esc, foco atrapado en diálogos y `aria-*` correctos. Probado a mano.
- **Tema por variables CSS.** Cambia `--rk-accent` y cambia toda la librería, en claro y en oscuro.
- **Tipada.** TypeScript estricto; `RTable` es genérica y sus slots conocen el tipo de tus filas.
- **Ligera.** Sin dependencias más allá de Vue. Iconos incluidos y CSS sin frameworks.
- **SSR y Nuxt.** Nada toca `window` ni `document` al renderizar en servidor.
- **Movimiento con cuidado.** Curvas suaves, sin rebotes gratuitos, y respeta `prefers-reduced-motion`.

## Instalación

```bash
pnpm add vue-rolekit
# o: npm i vue-rolekit · yarn add vue-rolekit
```

Importa los estilos una vez, en tu `main.ts`:

```ts
import 'vue-rolekit/style.css' // o 'vue-rolekit/dist/vue-rolekit.css'
import 'vue-rolekit/dist/fonts.css' // opcional: Red Hat Text, Red Hat Display e IBM Plex Mono
```

Sin `fonts.css`, los componentes usan las fuentes del sistema.

## Uso

Cada componente se importa por su nombre, sin plugin global:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { RButton, RInput, RSelect, RToast, useToast } from 'vue-rolekit'

const email = ref('')
const role = ref('editor')
const toast = useToast()

const roles = [
  { value: 'admin', label: 'Administrador', icon: 'lock' },
  { value: 'editor', label: 'Editor', icon: 'edit' },
]

function invite() {
  toast.promise(api.invite(email.value, role.value), {
    loading: 'Enviando invitación…',
    success: 'Invitación enviada',
    error: 'No se pudo enviar',
  })
}
</script>

<template>
  <RInput v-model="email" label="Correo" icon="mail" clearable />
  <RSelect v-model="role" label="Rol" :options="roles" />
  <RButton icon="mail" @click="invite">Invitar</RButton>

  <!-- Una vez en la app: aquí aparecen los toasts -->
  <RToast position="bottom-right" />
</template>
```

Las confirmaciones se esperan con `await`:

```ts
import { useConfirm } from 'vue-rolekit' // monta <RConfirmDialog /> una vez en la app

const confirm = useConfirm()

if (await confirm({ title: '¿Borrar el proyecto?', tone: 'danger', requireText: 'borrar' })) {
  // …
}
```

## Componentes

Cada nombre enlaza a su página, con ejemplos en vivo, código y tabla de API. ✦ = nuevo en 2.0.

### Formulario

| | |
|---|---|
| [`RButton`](https://jsalascan.github.io/vue-rolekit/r-button) | Seis variantes, tres tamaños, iconos, estado de carga y modo enlace. |
| [`RInput`](https://jsalascan.github.io/vue-rolekit/r-input) | Iconos, botón para borrar, contraseña visible, ayuda y error. |
| [`RTextarea`](https://jsalascan.github.io/vue-rolekit/r-textarea) | Crece con el contenido y cuenta caracteres. |
| [`RSelect`](https://jsalascan.github.io/vue-rolekit/r-select) | Búsqueda, selección múltiple, iconos y teclado completo. |
| [`RCheckbox`](https://jsalascan.github.io/vue-rolekit/r-checkbox) | Marca animada, estado mixto y descripción. |
| [`RSwitch`](https://jsalascan.github.io/vue-rolekit/r-switch) | Pulgar elástico, tres tamaños y descripción. |
| [`RRadioGroup`](https://jsalascan.github.io/vue-rolekit/r-radio-group) | En lista o como tarjetas seleccionables. |
| [`RSegmented`](https://jsalascan.github.io/vue-rolekit/r-segmented) ✦ | Indicador que se desliza entre opciones. |
| [`RSlider`](https://jsalascan.github.io/vue-rolekit/r-slider) ✦ | Valor o rango, marcas, teclado y burbuja de valor. |
| [`RDatePicker`](https://jsalascan.github.io/vue-rolekit/r-date-picker) | Calendario propio con teclado, límites y botón «Hoy». |
| [`RNumberInput`](https://jsalascan.github.io/vue-rolekit/r-number-input) ✦ | Botones que repiten al mantener y formato de moneda. |
| [`RPinInput`](https://jsalascan.github.io/vue-rolekit/r-pin-input) ✦ | Código en casillas con pegado y avance automático. |
| [`RAutocomplete`](https://jsalascan.github.io/vue-rolekit/r-autocomplete) ✦ | Sugerencias resaltadas y búsqueda remota. |
| [`RTagsInput`](https://jsalascan.github.io/vue-rolekit/r-tags-input) ✦ | Etiquetas con separadores, pegado múltiple y validación. |
| [`RListbox`](https://jsalascan.github.io/vue-rolekit/r-listbox) ✦ | Lista visible con filtro, casillas y seleccionar todo. |
| [`RRating`](https://jsalascan.github.io/vue-rolekit/r-rating) ✦ | Estrellas, medias estrellas, etiquetas y teclado. |
| [`RColorPicker`](https://jsalascan.github.io/vue-rolekit/r-color-picker) ✦ | Área, tono, hexadecimal, muestras y cuentagotas. |
| [`RFileUpload`](https://jsalascan.github.io/vue-rolekit/r-file-upload) ✦ | Soltar archivos con validación, miniaturas y progreso. |

### Datos

| | |
|---|---|
| [`RTable`](https://jsalascan.github.io/vue-rolekit/r-table) | Ordenable y seleccionable, celdas por slot, carga y vacío. |
| [`RStat`](https://jsalascan.github.io/vue-rolekit/r-stat) ✦ | Métrica con variación y mini gráfica. |
| [`RBadge`](https://jsalascan.github.io/vue-rolekit/r-badge) | Seis tonos, tres estilos y punto que late. |
| [`RTag`](https://jsalascan.github.io/vue-rolekit/r-tag) ✦ | Chip que se quita o se marca, para filtros. |
| [`RCard`](https://jsalascan.github.io/vue-rolekit/r-card) | Cabecera, acciones, pie y variantes lima e inversa. |
| [`RAvatar`](https://jsalascan.github.io/vue-rolekit/r-avatar) | Foto o iniciales con color estable y estado. |
| [`RAvatarGroup`](https://jsalascan.github.io/vue-rolekit/r-avatar-group) ✦ | Avatares solapados con contador +N. |
| [`RKbd`](https://jsalascan.github.io/vue-rolekit/r-kbd) ✦ | Teclas y atajos. |
| [`RTree`](https://jsalascan.github.io/vue-rolekit/r-tree) ✦ | Árbol con selección, casillas en cascada, filtro y teclado. |
| [`RTimeline`](https://jsalascan.github.io/vue-rolekit/r-timeline) ✦ | Tonos, iconos, pasos pendientes y dos lados. |
| [`RMeterGroup`](https://jsalascan.github.io/vue-rolekit/r-meter-group) ✦ | Barra de uso por tramos con leyenda. |
| [`RCarousel`](https://jsalascan.github.io/vue-rolekit/r-carousel) ✦ | Arrastre, varios por vista, autoplay y puntos. |
| [`RImage`](https://jsalascan.github.io/vue-rolekit/r-image) ✦ | Carga suave, proporción fija y visor a pantalla completa. |

### Navegación

| | |
|---|---|
| [`RTabs`](https://jsalascan.github.io/vue-rolekit/r-tabs) | Indicador animado en tres estilos, iconos y contadores. |
| [`RAccordion`](https://jsalascan.github.io/vue-rolekit/r-accordion) | Altura animada, modo único y variantes. |
| [`RMenu`](https://jsalascan.github.io/vue-rolekit/r-menu) ✦ | Desplegable con iconos, atajos, grupos y teclado. |
| [`RCommandPalette`](https://jsalascan.github.io/vue-rolekit/r-command-palette) ✦ | Paleta ⌘K con búsqueda aproximada y grupos. |
| [`RPagination`](https://jsalascan.github.io/vue-rolekit/r-pagination) | Indicador que se desliza y número de huecos constante. |
| [`RBreadcrumb`](https://jsalascan.github.io/vue-rolekit/r-breadcrumb) | Ruta con iconos y separadores. |
| [`RStepper`](https://jsalascan.github.io/vue-rolekit/r-stepper) ✦ | Pasos con progreso, errores y vista vertical. |
| [`RContextMenu`](https://jsalascan.github.io/vue-rolekit/r-context-menu) ✦ | Clic derecho en el punto exacto, con atajos y teclado. |

### Feedback

| | |
|---|---|
| [`RAlert`](https://jsalascan.github.io/vue-rolekit/r-alert) | Icono, título, acciones y botón de cerrar. |
| [`RToast`](https://jsalascan.github.io/vue-rolekit/r-toast) | Pausa al pasar el ratón, acciones y promesas (`useToast`). |
| [`RModal`](https://jsalascan.github.io/vue-rolekit/r-modal) | Foco atrapado, tamaños y hoja inferior en móvil. |
| [`RDrawer`](https://jsalascan.github.io/vue-rolekit/r-drawer) ✦ | Panel lateral o inferior. |
| [`RTooltip`](https://jsalascan.github.io/vue-rolekit/r-tooltip) | Cuatro posiciones, retardo y atajo. |
| [`RProgressBar`](https://jsalascan.github.io/vue-rolekit/r-progress-bar) | Tonos, tramos y modo indeterminado. |
| [`RSpinner`](https://jsalascan.github.io/vue-rolekit/r-spinner) | Anillo, puntos o barras. |
| [`RSkeleton`](https://jsalascan.github.io/vue-rolekit/r-skeleton) | Marcadores de carga con brillo. |
| [`REmptyState`](https://jsalascan.github.io/vue-rolekit/r-empty-state) ✦ | Estado vacío con icono, texto y acciones. |
| [`RPopover`](https://jsalascan.github.io/vue-rolekit/r-popover) ✦ | Panel flotante con flecha en doce posiciones. |
| [`RConfirmDialog`](https://jsalascan.github.io/vue-rolekit/r-confirm-dialog) ✦ | `await confirm()`, tono peligroso y texto obligatorio. |

### Utilidades

| | |
|---|---|
| [`RDivider`](https://jsalascan.github.io/vue-rolekit/r-divider) ✦ | Separador horizontal o vertical con texto o icono. |
| [`RCopyButton`](https://jsalascan.github.io/vue-rolekit/r-copy-button) ✦ | Copiar con check animado y modo campo para comandos. |
| [`RSplitter`](https://jsalascan.github.io/vue-rolekit/r-splitter) ✦ | Paneles redimensionables con arrastre y teclado. |
| `RIcon` | Más de 60 iconos de trazo incluidos (`icons` exporta el catálogo). |

## Tema

Sin `data-theme`, los componentes siguen el modo del sistema (`prefers-color-scheme`). Para fijarlo:

```html
<html data-theme="dark"> <!-- o "light" -->
```

Todos los colores, radios y fuentes son variables CSS con especificidad cero (`:where()`), así que un `:root` tuyo gana siempre, en claro y en oscuro:

```css
:root {
  --rk-accent: #7c5cff;   /* tu color de marca */
  --rk-on-accent: #ffffff;
  --rk-radius: 8px;
  --rk-font-sans: 'Inter', system-ui, sans-serif;
}
```

| Variable | Uso |
|---|---|
| `--rk-bg`, `--rk-surface`, `--rk-surface-2`, `--rk-surface-3` | Fondo de página y superficies por nivel |
| `--rk-fg`, `--rk-muted` | Texto y texto secundario |
| `--rk-rule`, `--rk-subtle` | Bordes y filetes; hover de filas y opciones |
| `--rk-accent`, `--rk-on-accent` | Color principal y texto encima |
| `--rk-accent-ink`, `--rk-focus` | Acento legible como texto y anillo de foco (más oscuro en claro) |
| `--rk-info`, `--rk-danger`, `--rk-success`, `--rk-warning` | Tonos semánticos |
| `--rk-radius-sm`, `--rk-radius`, `--rk-radius-lg`, `--rk-radius-pill` | Radios |
| `--rk-h-sm`, `--rk-h-md`, `--rk-h-lg` | Alturas de controles (32, 40 y 48 px) |
| `--rk-font-sans`, `--rk-font-display`, `--rk-font-mono` | Texto, titulares y código |
| `--rk-ease`, `--rk-dur`, `--rk-dur-slow` | Curva y duraciones de las animaciones |

## Accesibilidad

- Roles y atributos ARIA según los patrones de WAI-ARIA: `combobox`, `listbox`, `menu`, `tablist`, `dialog`, `grid`, `tree`, `slider`…
- Navegación completa con teclado, foco visible en lima y foco atrapado y devuelto en modales y cajones.
- Contraste AA en los dos temas; en claro, el lima se usa como fondo y nunca como color de texto.
- Con `prefers-reduced-motion`, las animaciones se reducen a fundidos.

## Novedades en 2.0

- **Rediseño completo** en grafito y lima, con Red Hat Display, Red Hat Text e IBM Plex Mono.
- **30 componentes nuevos**: de `RSegmented` y `RSlider` a `RCommandPalette`, `RTree`, `RColorPicker` o `RSplitter`.
- **Tema oscuro por defecto en la documentación**; la librería sigue el sistema salvo que fijes `data-theme`.
- **Documentación nueva**: ejemplos en vivo, índice por página, enlaces directos a cada ejemplo y a cada prop (`/r-button#api-props-variant`) y vídeos de los componentes grabados con [HyperFrames](https://github.com/heygen-com/hyperframes).

**Migrar desde 1.x.** Las variables de 1.x (`--rk-bg`, `--rk-fg`, `--rk-muted`, `--rk-rule`, `--rk-subtle`, `--rk-accent`…) siguen existiendo, así que tus sobrescrituras funcionan. Cambian los valores por defecto (radios más amplios y fuentes nuevas) y se añaden superficies, alturas y curvas. Si fijabas `--rk-radius: 2px` para el aspecto anterior, mantenlo.

## Desarrollo

```bash
pnpm install
pnpm dev          # documentación en http://localhost:5173
pnpm test         # Vitest
pnpm build        # librería en dist/ con tipos
pnpm build:site   # documentación estática en site/ (con sitemap.xml y robots.txt)
```

Los vídeos viven en `videos/`, un proyecto de HyperFrames aparte. Cada escena monta la librería compilada y un guion mueve cursor y teclado fotograma a fotograma:

```bash
pnpm build                  # la escena usa dist/
cd videos && npm install
node gen.mjs                # genera las escenas por componente
./render.sh hero-reel       # MP4 y póster en public/videos/
```

## Contribuir

Issues y pull requests son bienvenidos: lee [CONTRIBUTING.md](CONTRIBUTING.md). Los cambios de cada versión están en [CHANGELOG.md](CHANGELOG.md).

## Licencia

[MIT](LICENSE)
