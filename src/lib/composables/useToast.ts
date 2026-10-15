import { reactive } from 'vue'
import type { ToastAction, ToastItem, ToastVariant } from '../types'

const toasts = reactive<ToastItem[]>([])
let nextId = 1

interface Timer {
  handle?: ReturnType<typeof setTimeout>
  started: number
  remaining: number
}
const timers = new Map<number, Timer>()

export interface ToastOptions {
  variant?: ToastVariant
  title?: string
  /** ms hasta cerrarse; 0 = no se cierra solo. */
  duration?: number
  action?: ToastAction
}

function schedule(id: number, ms: number) {
  if (ms <= 0) return
  const t: Timer = { started: Date.now(), remaining: ms }
  t.handle = setTimeout(() => dismiss(id), ms)
  timers.set(id, t)
}

function clearTimer(id: number) {
  const t = timers.get(id)
  if (t?.handle) clearTimeout(t.handle)
  timers.delete(id)
}

function show(message: string, options: ToastOptions = {}) {
  const id = nextId++
  const variant = options.variant ?? 'info'
  const duration = options.duration ?? (variant === 'loading' ? 0 : 4500)
  toasts.push({ id, message, variant, title: options.title, duration, action: options.action, createdAt: Date.now() })
  // Como mucho cinco a la vez: el más antiguo sale.
  if (toasts.length > 5) dismiss(toasts[0].id)
  schedule(id, duration)
  return id
}

/** Cambia un toast existente (útil para pasar de «cargando» a «hecho»). */
function update(id: number, message: string, options: ToastOptions = {}) {
  const toast = toasts.find((t) => t.id === id)
  if (!toast) return
  clearTimer(id)
  toast.message = message
  if (options.variant) toast.variant = options.variant
  if (options.title !== undefined) toast.title = options.title
  if (options.action !== undefined) toast.action = options.action
  toast.duration = options.duration ?? (toast.variant === 'loading' ? 0 : 4500)
  toast.createdAt = Date.now()
  schedule(id, toast.duration)
}

function dismiss(id: number) {
  clearTimer(id)
  const idx = toasts.findIndex((t) => t.id === id)
  if (idx !== -1) toasts.splice(idx, 1)
}

function clear() {
  for (const t of [...toasts]) dismiss(t.id)
}

function pause(id: number) {
  const t = timers.get(id)
  if (!t?.handle) return
  clearTimeout(t.handle)
  t.handle = undefined
  t.remaining -= Date.now() - t.started
}

function resume(id: number) {
  const t = timers.get(id)
  if (!t || t.handle) return
  t.started = Date.now()
  t.handle = setTimeout(() => dismiss(id), Math.max(0, t.remaining))
}

/** Muestra «cargando» mientras la promesa está pendiente y luego éxito o error. */
async function promise<T>(
  p: Promise<T>,
  messages: { loading: string; success: string | ((v: T) => string); error: string | ((e: unknown) => string) }
): Promise<T> {
  const id = show(messages.loading, { variant: 'loading' })
  try {
    const value = await p
    update(id, typeof messages.success === 'function' ? messages.success(value) : messages.success, { variant: 'success' })
    return value
  } catch (e) {
    update(id, typeof messages.error === 'function' ? messages.error(e) : messages.error, { variant: 'danger' })
    throw e
  }
}

const api = {
  toasts,
  show,
  success: (m: string, o: Omit<ToastOptions, 'variant'> = {}) => show(m, { ...o, variant: 'success' }),
  error: (m: string, o: Omit<ToastOptions, 'variant'> = {}) => show(m, { ...o, variant: 'danger' }),
  warning: (m: string, o: Omit<ToastOptions, 'variant'> = {}) => show(m, { ...o, variant: 'warning' }),
  info: (m: string, o: Omit<ToastOptions, 'variant'> = {}) => show(m, { ...o, variant: 'info' }),
  loading: (m: string, o: Omit<ToastOptions, 'variant'> = {}) => show(m, { ...o, variant: 'loading' }),
  update,
  dismiss,
  clear,
  pause,
  resume,
  promise,
}

export function useToast() {
  return api
}
