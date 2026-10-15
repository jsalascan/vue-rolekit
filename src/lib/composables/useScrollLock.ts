import { onBeforeUnmount, watch } from 'vue'

let locks = 0

function lock() {
  if (locks++ > 0) return
  const body = document.body
  // Al ocultar la barra de scroll se compensa su ancho para que la página no salte.
  const scrollbar = window.innerWidth - document.documentElement.clientWidth
  body.style.overflow = 'hidden'
  if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
}

function unlock() {
  if (locks === 0 || --locks > 0) return
  document.body.style.overflow = ''
  document.body.style.paddingRight = ''
}

/** Bloquea el scroll de la página mientras `active()` sea true. Admite varios a la vez. */
export function useScrollLock(active: () => boolean) {
  let held = false
  watch(active, (on) => {
    if (on && !held) {
      lock()
      held = true
    } else if (!on && held) {
      unlock()
      held = false
    }
  })
  onBeforeUnmount(() => {
    if (held) unlock()
  })
}
