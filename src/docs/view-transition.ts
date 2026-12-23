import { nextTick, ref } from 'vue'
import type { Router } from 'vue-router'

/** Hay una View Transition en curso: App.vue apaga su fundido de página para no sumar dos. */
export const viewTransitionActive = ref(false)

/**
 * Entre la portada y los componentes cambia todo el layout (aparece o se va el
 * índice lateral), así que se funde la pantalla entera con la View Transitions
 * API. Entre componentes basta el fundido de página, y sin soporte también.
 */
export function setupViewTransitions(router: Router) {
  if (typeof document.startViewTransition !== 'function') return

  let finishUpdate: (() => void) | undefined

  router.beforeResolve((to, from) => {
    if (!from.matched.length || (to.path === '/') === (from.path === '/')) return
    return new Promise<void>((resolve) => {
      const transition = document.startViewTransition(() => {
        viewTransitionActive.value = true
        // La navegación sigue con la captura anterior ya hecha.
        resolve()
        return new Promise<void>((done) => (finishUpdate = done))
      })
      // Si se salta (pestaña oculta, otra navegación), la página cambia igual.
      transition.ready.catch(() => {})
      transition.finished.finally(() => (viewTransitionActive.value = false))
    })
  })

  router.afterEach(async () => {
    const done = finishUpdate
    finishUpdate = undefined
    if (!done) return
    await nextTick()
    // Un turno más para que el router coloque el scroll antes de la captura nueva.
    setTimeout(done)
  })
}
