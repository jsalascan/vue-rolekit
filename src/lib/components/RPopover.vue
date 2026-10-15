<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, useId, watch } from 'vue'
import { useClickOutside } from '../composables/useClickOutside'

const props = withDefaults(
  defineProps<{
    placement?: 'top' | 'bottom' | 'left' | 'right'
    align?: 'start' | 'center' | 'end'
    /** click abre y cierra al pulsar · hover abre al pasar el ratón o con foco. */
    trigger?: 'click' | 'hover'
    width?: string
    arrow?: boolean
    /** Retardo al cerrar en modo hover, para poder llegar al panel. */
    closeDelay?: number
  }>(),
  { placement: 'bottom', align: 'center', trigger: 'click', arrow: true, closeDelay: 120 }
)

const open = defineModel<boolean>('open', { default: false })

defineSlots<{
  trigger(props: { open: boolean; toggle: () => void; props: Record<string, unknown> }): unknown
  default(props: { close: () => void }): unknown
}>()

const id = useId()
const rootEl = ref<HTMLElement | null>(null)
const panelEl = ref<HTMLElement | null>(null)
useClickOutside([rootEl], () => props.trigger === 'click' && (open.value = false))

const toggle = () => (open.value = !open.value)
const close = () => (open.value = false)

let t: ReturnType<typeof setTimeout> | undefined
function enter() {
  if (props.trigger !== 'hover') return
  clearTimeout(t)
  open.value = true
}
function leave() {
  if (props.trigger !== 'hover') return
  clearTimeout(t)
  t = setTimeout(() => (open.value = false), props.closeDelay)
}
onBeforeUnmount(() => clearTimeout(t))

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) {
    e.stopPropagation()
    open.value = false
    rootEl.value?.querySelector<HTMLElement>('[aria-controls]')?.focus()
  }
}

watch(open, (v) => {
  if (v && props.trigger === 'click')
    nextTick(() => panelEl.value?.querySelector<HTMLElement>('input, button, [tabindex]:not([tabindex="-1"]), a')?.focus())
})

const triggerProps = computed(() => ({
  'aria-expanded': open.value,
  'aria-controls': `${id}-pop`,
  'aria-haspopup': 'dialog',
  ...(props.trigger === 'click' ? { onClick: toggle } : { onFocus: enter, onBlur: leave }),
}))
</script>

<template>
  <div
    ref="rootEl"
    class="rk-popover"
    :class="[`rk-popover--${placement}`, `rk-popover--${align}`]"
    @mouseenter="enter"
    @mouseleave="leave"
    @keydown="onKeydown"
  >
    <slot name="trigger" :open="open" :toggle="toggle" :props="triggerProps" />
    <Transition name="rk-popover">
      <div
        v-if="open"
        :id="`${id}-pop`"
        ref="panelEl"
        class="rk-panel rk-popover__panel"
        role="dialog"
        :style="{ width }"
      >
        <span v-if="arrow" class="rk-popover__arrow" aria-hidden="true" />
        <slot :close="close" />
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.rk-popover {
  position: relative;
  display: inline-flex;
}
.rk-popover__panel {
  --_gap: 10px;
  position: absolute;
  z-index: 60;
  padding: 14px;
  font-size: 0.9rem;
  line-height: 1.5;
}
/* Posición: lado + alineación. */
.rk-popover--bottom .rk-popover__panel { top: calc(100% + var(--_gap)); }
.rk-popover--top .rk-popover__panel { bottom: calc(100% + var(--_gap)); }
.rk-popover--left .rk-popover__panel { right: calc(100% + var(--_gap)); }
.rk-popover--right .rk-popover__panel { left: calc(100% + var(--_gap)); }
.rk-popover--top.rk-popover--start .rk-popover__panel,
.rk-popover--bottom.rk-popover--start .rk-popover__panel { left: 0; }
.rk-popover--top.rk-popover--end .rk-popover__panel,
.rk-popover--bottom.rk-popover--end .rk-popover__panel { right: 0; }
.rk-popover--top.rk-popover--center .rk-popover__panel,
.rk-popover--bottom.rk-popover--center .rk-popover__panel { left: 50%; translate: -50% 0; }
.rk-popover--left.rk-popover--start .rk-popover__panel,
.rk-popover--right.rk-popover--start .rk-popover__panel { top: 0; }
.rk-popover--left.rk-popover--end .rk-popover__panel,
.rk-popover--right.rk-popover--end .rk-popover__panel { bottom: 0; }
.rk-popover--left.rk-popover--center .rk-popover__panel,
.rk-popover--right.rk-popover--center .rk-popover__panel { top: 50%; translate: 0 -50%; }

.rk-popover__arrow {
  position: absolute;
  width: 12px;
  height: 12px;
  border: 1px solid var(--rk-rule);
  background: var(--rk-surface);
  rotate: 45deg;
}
.rk-popover--bottom .rk-popover__arrow { top: -7px; border-right: 0; border-bottom: 0; }
.rk-popover--top .rk-popover__arrow { bottom: -7px; border-left: 0; border-top: 0; }
.rk-popover--left .rk-popover__arrow { right: -7px; border-left: 0; border-bottom: 0; }
.rk-popover--right .rk-popover__arrow { left: -7px; border-right: 0; border-top: 0; }
.rk-popover--top.rk-popover--center .rk-popover__arrow,
.rk-popover--bottom.rk-popover--center .rk-popover__arrow { left: calc(50% - 6px); }
.rk-popover--top.rk-popover--start .rk-popover__arrow,
.rk-popover--bottom.rk-popover--start .rk-popover__arrow { left: 18px; }
.rk-popover--top.rk-popover--end .rk-popover__arrow,
.rk-popover--bottom.rk-popover--end .rk-popover__arrow { right: 18px; }
.rk-popover--left.rk-popover--center .rk-popover__arrow,
.rk-popover--right.rk-popover--center .rk-popover__arrow { top: calc(50% - 6px); }
.rk-popover--left.rk-popover--start .rk-popover__arrow,
.rk-popover--right.rk-popover--start .rk-popover__arrow { top: 14px; }
.rk-popover--left.rk-popover--end .rk-popover__arrow,
.rk-popover--right.rk-popover--end .rk-popover__arrow { bottom: 14px; }

.rk-popover-enter-active {
  transition:
    opacity 160ms var(--rk-ease),
    transform 220ms var(--rk-ease);
}
.rk-popover-leave-active {
  transition:
    opacity 120ms var(--rk-ease),
    transform 120ms var(--rk-ease);
}
.rk-popover-enter-from,
.rk-popover-leave-to {
  opacity: 0;
}
.rk-popover--bottom .rk-popover-enter-from,
.rk-popover--bottom .rk-popover-leave-to { transform: translateY(-6px); }
.rk-popover--top .rk-popover-enter-from,
.rk-popover--top .rk-popover-leave-to { transform: translateY(6px); }
.rk-popover--left .rk-popover-enter-from,
.rk-popover--left .rk-popover-leave-to { transform: translateX(6px); }
.rk-popover--right .rk-popover-enter-from,
.rk-popover--right .rk-popover-leave-to { transform: translateX(-6px); }
</style>
