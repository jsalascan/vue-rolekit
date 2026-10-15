import type { IconName } from './icons'

export type { IconName }

export type Size = 'sm' | 'md' | 'lg'

export type Tone = 'neutral' | 'accent' | 'info' | 'success' | 'warning' | 'danger'

export interface Column<Row = Record<string, unknown>> {
  key: string
  label: string
  /** Permite ordenar por esta columna pulsando la cabecera. */
  sortable?: boolean
  /** Comparador propio para ordenar; por defecto compara números o texto. */
  sort?: (a: Row, b: Row) => number
  align?: 'left' | 'center' | 'right'
  width?: string
}

export type SortDirection = 'asc' | 'desc'

export interface SortState {
  key: string
  direction: SortDirection
}

export type OptionValue = string | number

export interface SelectOption {
  value: OptionValue
  label: string
  description?: string
  icon?: IconName
  disabled?: boolean
}

export interface TabItem {
  value: string
  label: string
  icon?: IconName
  /** Número o texto corto junto a la etiqueta. */
  badge?: string | number
  disabled?: boolean
}

export interface SegmentedOption {
  value: string
  label?: string
  icon?: IconName
  disabled?: boolean
}

export interface AccordionItem {
  id: string
  title: string
  subtitle?: string
  icon?: IconName
  disabled?: boolean
}

export interface BreadcrumbItem {
  label: string
  to?: string
  icon?: IconName
}

export interface MenuItem {
  label?: string
  icon?: IconName
  /** Atajo mostrado a la derecha, p. ej. '⌘K'. */
  shortcut?: string
  danger?: boolean
  disabled?: boolean
  /** Separador en lugar de opción. */
  separator?: boolean
  /** Rótulo de grupo en lugar de opción. */
  heading?: string
  onSelect?: () => void
  [key: string]: unknown
}

export interface CommandItem {
  id: string
  label: string
  group?: string
  icon?: IconName
  description?: string
  shortcut?: string
  keywords?: string[]
  onSelect?: () => void
}

export type ToastVariant = 'info' | 'success' | 'warning' | 'danger' | 'loading'

export interface ToastAction {
  label: string
  onClick: () => void
}

export interface ToastItem {
  id: number
  variant: ToastVariant
  title?: string
  message: string
  duration: number
  action?: ToastAction
  createdAt: number
}

export interface TreeNode {
  id: string
  label: string
  icon?: IconName
  /** Texto pequeño a la derecha (tamaño, contador…). */
  meta?: string
  disabled?: boolean
  children?: TreeNode[]
}

export interface TimelineItem {
  title: string
  description?: string
  date?: string
  icon?: IconName
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info'
  /** Paso aún por llegar: punto hueco y línea discontinua. */
  pending?: boolean
}

export interface StepItem {
  title: string
  description?: string
  icon?: IconName
  disabled?: boolean
  /** Marca el paso con error. */
  error?: boolean
}

export interface MeterItem {
  label: string
  value: number
  color?: string
  icon?: IconName
}

export interface FileRejection {
  file: File
  reason: 'type' | 'size' | 'count'
  message: string
}
