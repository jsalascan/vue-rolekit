import type { IconName } from '../lib/icons'

export interface NavItem {
  id: string
  path: string
  label: string
  description: string
  icon: IconName
  /** Componente nuevo en la versión 2. */
  isNew?: boolean
  /** Tiene vídeo en /videos/<id>.mp4 */
  video?: boolean
}

export interface NavCategory {
  name: string
  icon: IconName
  items: NavItem[]
}

const item = (
  label: string,
  description: string,
  icon: IconName,
  extra: Partial<NavItem> = {}
): NavItem => {
  const id = label.replace(/^R/, 'r').replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
  return { id, path: `/${id}`, label, description, icon, ...extra }
}

export const categories: NavCategory[] = [
  {
    name: 'Formulario',
    icon: 'edit',
    items: [
      item('RButton', 'Seis variantes, tres tamaños, iconos, estado de carga y modo enlace.', 'zap', { video: true }),
      item('RInput', 'Campo de texto con iconos, botón para borrar, contraseña visible, ayuda y error.', 'edit', { video: true }),
      item('RTextarea', 'Texto multilínea que crece con el contenido y cuenta caracteres.', 'file'),
      item('RSelect', 'Desplegable propio con búsqueda, selección múltiple, iconos y teclado completo.', 'chevrons-up-down', { video: true }),
      item('RCheckbox', 'Casilla con marca animada, estado mixto y descripción.', 'check-circle'),
      item('RSwitch', 'Interruptor con pulgar elástico, tres tamaños y descripción.', 'sun', { video: true }),
      item('RRadioGroup', 'Grupo de opciones en lista o como tarjetas seleccionables.', 'list'),
      item('RSegmented', 'Control segmentado con indicador que se desliza entre opciones.', 'grid', { isNew: true, video: true }),
      item('RSlider', 'Deslizador de valor o rango con marcas, teclado y burbuja de valor.', 'filter', { isNew: true, video: true }),
      item('RDatePicker', 'Calendario propio con navegación por teclado, límites y botón «Hoy».', 'calendar', { video: true }),
      item('RNumberInput', 'Número con botones que repiten al mantener, formato de moneda y teclado.', 'plus', { isNew: true }),
      item('RPinInput', 'Código de verificación en casillas con pegado, avance automático y error.', 'lock', { isNew: true, video: true }),
      item('RAutocomplete', 'Campo con sugerencias resaltadas, búsqueda remota y teclado.', 'search', { isNew: true }),
      item('RTagsInput', 'Escribe y crea etiquetas: separadores, pegado múltiple, validación y sugerencias.', 'sparkles', { isNew: true }),
      item('RListbox', 'Lista de selección visible con filtro, casillas y seleccionar todo.', 'list', { isNew: true }),
      item('RRating', 'Valoración con estrellas, medias estrellas, etiquetas y teclado.', 'star', { isNew: true }),
      item('RColorPicker', 'Selector de color con área, tono, hexadecimal, muestras y cuentagotas.', 'droplet', { isNew: true, video: true }),
      item('RFileUpload', 'Zona para soltar archivos con validación, miniaturas y progreso.', 'cloud-upload', { isNew: true, video: true }),
    ],
  },
  {
    name: 'Datos',
    icon: 'grid',
    items: [
      item('RTable', 'Tabla ordenable y seleccionable, con celdas por slot, carga y estado vacío.', 'list', { video: true }),
      item('RStat', 'Métrica con variación y mini gráfica para paneles.', 'trending-up', { isNew: true }),
      item('RBadge', 'Etiqueta de estado en seis tonos y tres estilos, con punto que late.', 'star'),
      item('RTag', 'Chip que se quita o se marca, para filtros y listas.', 'sparkles', { isNew: true }),
      item('RCard', 'Contenedor con cabecera, acciones, pie y variantes lima e inversa.', 'folder'),
      item('RAvatar', 'Foto o iniciales con color estable y estado de conexión.', 'user'),
      item('RAvatarGroup', 'Avatares solapados con contador +N.', 'users', { isNew: true }),
      item('RKbd', 'Teclas y atajos de teclado.', 'command', { isNew: true }),
      item('RTree', 'Árbol desplegable con selección, casillas en cascada, filtro y teclado.', 'folder', { isNew: true, video: true }),
      item('RTimeline', 'Línea de tiempo con tonos, iconos, pasos pendientes y dos lados.', 'git-commit', { isNew: true }),
      item('RMeterGroup', 'Barra de uso por tramos con leyenda: almacenamiento, presupuesto…', 'layers', { isNew: true }),
      item('RCarousel', 'Carrusel con arrastre, varios por vista, autoplay y puntos.', 'image', { isNew: true }),
      item('RImage', 'Imagen con carga suave, proporción fija y visor a pantalla completa.', 'image', { isNew: true }),
    ],
  },
  {
    name: 'Navegación',
    icon: 'arrow-up-right',
    items: [
      item('RTabs', 'Pestañas con indicador animado en tres estilos, iconos y contadores.', 'folder', { video: true }),
      item('RAccordion', 'Paneles plegables con altura animada, modo único y variantes.', 'plus'),
      item('RMenu', 'Menú desplegable con iconos, atajos, grupos y teclado.', 'more', { isNew: true, video: true }),
      item('RCommandPalette', 'Paleta de comandos ⌘K con búsqueda aproximada y grupos.', 'command', { isNew: true, video: true }),
      item('RPagination', 'Paginación con huecos automáticos y modo simple.', 'chevron-right'),
      item('RBreadcrumb', 'Ruta de navegación con iconos y separadores.', 'home'),
      item('RStepper', 'Pasos de un proceso con progreso, errores y vista vertical.', 'check-circle', { isNew: true, video: true }),
      item('RContextMenu', 'Menú con clic derecho en el punto exacto, con atajos y teclado.', 'more', { isNew: true }),
    ],
  },
  {
    name: 'Feedback',
    icon: 'bell',
    items: [
      item('RAlert', 'Aviso con icono, título, acciones y botón de cerrar.', 'info'),
      item('RToast', 'Notificaciones con pausa al pasar el ratón, acciones y promesas.', 'bell', { video: true }),
      item('RModal', 'Diálogo con foco atrapado, tamaños y hoja inferior en móvil.', 'grid', { video: true }),
      item('RDrawer', 'Panel lateral o inferior para filtros, detalles y formularios.', 'menu', { isNew: true, video: true }),
      item('RTooltip', 'Bocadillo en cuatro posiciones con retardo y atajo.', 'info'),
      item('RProgressBar', 'Barra de progreso con tonos, tramos y modo indeterminado.', 'arrow-right'),
      item('RSpinner', 'Indicador de carga en anillo, puntos o barras.', 'settings'),
      item('RSkeleton', 'Marcadores de carga con brillo para texto, avatares y bloques.', 'file'),
      item('REmptyState', 'Estado vacío con icono, texto y acciones.', 'inbox', { isNew: true }),
      item('RPopover', 'Panel flotante con flecha en doce posiciones, por clic o al pasar el ratón.', 'info', { isNew: true }),
      item('RConfirmDialog', 'Confirmaciones con await confirm(), tono peligroso y texto obligatorio.', 'alert-triangle', { isNew: true }),
    ],
  },
  {
    name: 'Utilidades',
    icon: 'settings',
    items: [
      item('RDivider', 'Separador horizontal o vertical con texto o icono.', 'minus', { isNew: true }),
      item('RCopyButton', 'Botón de copiar con check animado y modo campo para comandos.', 'copy', { isNew: true }),
      item('RSplitter', 'Paneles redimensionables con arrastre, teclado y doble clic.', 'grip-vertical', { isNew: true }),
    ],
  },
]

export const navItems = categories.flatMap((c) => c.items)

export const componentCount = navItems.length

export function findNavItemForRoute(name: unknown, path: string): NavItem | undefined {
  return navItems.find((i) => i.id === name) ?? navItems.find((i) => i.path === path)
}

export function categoryOf(item: NavItem): NavCategory | undefined {
  return categories.find((c) => c.items.includes(item))
}
