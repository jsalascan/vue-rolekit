import { reactive } from 'vue'
import type { IconName } from '../icons'

export interface ConfirmOptions {
  title: string
  description?: string
  confirmText?: string
  cancelText?: string
  /** danger pinta el botón de confirmar en rojo. */
  tone?: 'accent' | 'danger'
  icon?: IconName
  /** Obliga a escribir este texto para confirmar (acciones destructivas). */
  requireText?: string
}

interface ConfirmRequest extends ConfirmOptions {
  id: number
  resolve: (ok: boolean) => void
}

// Una sola cola compartida: <RConfirmDialog /> montado una vez muestra la primera.
const queue = reactive<ConfirmRequest[]>([])
let seq = 0

/**
 * Diálogos de confirmación con promesa:
 *   const confirm = useConfirm()
 *   if (await confirm({ title: '¿Borrar proyecto?', tone: 'danger' })) borrar()
 * Necesita un <RConfirmDialog /> en la app.
 */
export function useConfirm() {
  function confirm(options: ConfirmOptions | string): Promise<boolean> {
    const opts = typeof options === 'string' ? { title: options } : options
    return new Promise((resolve) => queue.push({ ...opts, id: ++seq, resolve }))
  }
  return Object.assign(confirm, { queue })
}

/** Uso interno de RConfirmDialog. */
export function settleConfirm(ok: boolean) {
  const req = queue.shift()
  req?.resolve(ok)
}

export const confirmQueue = queue
