import { nextTick, watch, type Ref } from 'vue'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Mientras `active()` sea true, el foco no sale de `container`: entra al abrir,
 * Tab da la vuelta dentro y al cerrar vuelve al elemento que lo tenía antes.
 */
export function useFocusTrap(container: Ref<HTMLElement | null>, active: () => boolean) {
  let previous: HTMLElement | null = null

  function onKeydown(e: KeyboardEvent) {
    if (e.key !== 'Tab' || !container.value) return
    const items = [...container.value.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
      (el) => el.offsetParent !== null || el === document.activeElement
    )
    if (!items.length) {
      e.preventDefault()
      return
    }
    const first = items[0]
    const last = items[items.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  watch(active, async (on) => {
    if (on) {
      previous = document.activeElement as HTMLElement | null
      await nextTick()
      const el = container.value
      if (!el) return
      const auto = el.querySelector<HTMLElement>('[autofocus]') ?? el.querySelector<HTMLElement>(FOCUSABLE)
      ;(auto ?? el).focus({ preventScroll: true })
      document.addEventListener('keydown', onKeydown)
    } else {
      document.removeEventListener('keydown', onKeydown)
      previous?.focus?.({ preventScroll: true })
      previous = null
    }
  })
}
