import { onBeforeUnmount, onMounted, type Ref } from 'vue'

/**
 * Llama a `handler` cuando se pulsa fuera de alguno de los elementos dados.
 * Los listeners se ponen en onMounted para que el componente funcione en SSR.
 */
export function useClickOutside(
  targets: Ref<HTMLElement | null | undefined>[],
  handler: (event: PointerEvent) => void
) {
  function onPointerDown(event: PointerEvent) {
    const path = event.composedPath()
    if (targets.some((t) => t.value && path.includes(t.value))) return
    handler(event)
  }
  onMounted(() => document.addEventListener('pointerdown', onPointerDown, true))
  onBeforeUnmount(() => document.removeEventListener('pointerdown', onPointerDown, true))
}
