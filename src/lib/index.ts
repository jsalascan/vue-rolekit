import './styles/tokens.css'

// Base
export { default as RIcon } from './components/RIcon.vue'
export { icons } from './icons'

// Formulario
export { default as RButton } from './components/RButton.vue'
export { default as RInput } from './components/RInput.vue'
export { default as RTextarea } from './components/RTextarea.vue'
export { default as RSelect } from './components/RSelect.vue'
export { default as RCheckbox } from './components/RCheckbox.vue'
export { default as RSwitch } from './components/RSwitch.vue'
export { default as RRadioGroup } from './components/RRadioGroup.vue'
export { default as RSegmented } from './components/RSegmented.vue'
export { default as RSlider } from './components/RSlider.vue'
export { default as RDatePicker } from './components/RDatePicker.vue'
export { default as RNumberInput } from './components/RNumberInput.vue'
export { default as RPinInput } from './components/RPinInput.vue'
export { default as RAutocomplete } from './components/RAutocomplete.vue'
export { default as RTagsInput } from './components/RTagsInput.vue'
export { default as RListbox } from './components/RListbox.vue'
export { default as RRating } from './components/RRating.vue'
export { default as RColorPicker } from './components/RColorPicker.vue'
export { default as RFileUpload } from './components/RFileUpload.vue'

// Datos
export { default as RTable } from './components/RTable.vue'
export { default as RStat } from './components/RStat.vue'
export { default as RBadge } from './components/RBadge.vue'
export { default as RTag } from './components/RTag.vue'
export { default as RCard } from './components/RCard.vue'
export { default as RAvatar } from './components/RAvatar.vue'
export { default as RAvatarGroup } from './components/RAvatarGroup.vue'
export { default as RKbd } from './components/RKbd.vue'
export { default as RTree } from './components/RTree.vue'
export { default as RTimeline } from './components/RTimeline.vue'
export { default as RMeterGroup } from './components/RMeterGroup.vue'
export { default as RCarousel } from './components/RCarousel.vue'
export { default as RImage } from './components/RImage.vue'

// Navegación
export { default as RTabs } from './components/RTabs.vue'
export { default as RAccordion } from './components/RAccordion.vue'
export { default as RMenu } from './components/RMenu.vue'
export { default as RCommandPalette } from './components/RCommandPalette.vue'
export { default as RPagination } from './components/RPagination.vue'
export { default as RBreadcrumb } from './components/RBreadcrumb.vue'
export { default as RStepper } from './components/RStepper.vue'
export { default as RContextMenu } from './components/RContextMenu.vue'

// Feedback y superposiciones
export { default as RAlert } from './components/RAlert.vue'
export { default as RToast } from './components/RToast.vue'
export { default as RModal } from './components/RModal.vue'
export { default as RDrawer } from './components/RDrawer.vue'
export { default as RTooltip } from './components/RTooltip.vue'
export { default as RProgressBar } from './components/RProgressBar.vue'
export { default as RSpinner } from './components/RSpinner.vue'
export { default as RSkeleton } from './components/RSkeleton.vue'
export { default as REmptyState } from './components/REmptyState.vue'
export { default as RPopover } from './components/RPopover.vue'
export { default as RConfirmDialog } from './components/RConfirmDialog.vue'

// Utilidades y maquetación
export { default as RDivider } from './components/RDivider.vue'
export { default as RCopyButton } from './components/RCopyButton.vue'
export { default as RSplitter } from './components/RSplitter.vue'

// Composables
export { useToast } from './composables/useToast'
export type { ToastOptions } from './composables/useToast'
export { useConfirm } from './composables/useConfirm'
export type { ConfirmOptions } from './composables/useConfirm'

export type {
  IconName,
  Size,
  Tone,
  Column,
  SortState,
  SortDirection,
  OptionValue,
  SelectOption,
  SegmentedOption,
  TabItem,
  AccordionItem,
  BreadcrumbItem,
  MenuItem,
  CommandItem,
  ToastVariant,
  ToastAction,
  ToastItem,
  TreeNode,
  TimelineItem,
  StepItem,
  MeterItem,
  FileRejection,
} from './types'
