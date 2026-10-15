import { useToast } from '../lib'

/** «Tamaños y estado» → «tamanos-y-estado»: ids estables para enlazar secciones. */
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** URL absoluta de la página actual apuntando a `id` (o a la página si no hay id). */
export function linkTo(id?: string) {
  const url = new URL(window.location.href)
  url.hash = id ? `#${id}` : ''
  return url.toString()
}

/**
 * Copia el enlace directo a una sección y lo deja en la barra de direcciones
 * sin saltar: así quien lo comparte ve exactamente lo que va a enviar.
 */
export async function copyLink(id?: string, label?: string) {
  const toast = useToast()
  const url = linkTo(id)
  try {
    await navigator.clipboard.writeText(url)
    window.history.replaceState(window.history.state, '', id ? `#${id}` : window.location.pathname)
    toast.success(label ? `Enlace a «${label}» copiado` : 'Enlace copiado', { duration: 2400 })
  } catch {
    toast.error('No se pudo copiar el enlace', { duration: 3000 })
  }
}

/** Clic en un título: copia su enlace y baja hasta él con suavidad. */
export function shareSection(e: MouseEvent, id: string, label?: string) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return // abrir en otra pestaña sigue funcionando
  e.preventDefault()
  copyLink(id, label)
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
