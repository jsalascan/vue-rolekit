<script setup lang="ts">
import { onBeforeUnmount, ref, useId } from 'vue'

const props = withDefaults(
  defineProps<{
    text: string
    placement?: 'top' | 'bottom' | 'left' | 'right'
    /** Retraso en ms antes de mostrarse. */
    delay?: number
    shortcut?: string
  }>(),
  { placement: 'top', delay: 250 }
)

const id = useId()
const visible = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

function show() {
  clearTimeout(timer)
  timer = setTimeout(() => (visible.value = true), props.delay)
}
function hide() {
  clearTimeout(timer)
  visible.value = false
}
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <span
    class="rk-tooltip"
    :aria-describedby="id"
    @mouseenter="show"
    @mouseleave="hide"
    @focusin="show"
    @focusout="hide"
    @keydown.esc="hide"
  >
    <slot />
    <span
      :id="id"
      class="rk-tooltip__bubble"
      :class="[`rk-tooltip__bubble--${placement}`, { 'rk-tooltip__bubble--show': visible }]"
      role="tooltip"
    >
      {{ text }}<kbd v-if="shortcut" class="rk-tooltip__kbd">{{ shortcut }}</kbd>
    </span>
  </span>
</template>

<style scoped>
.rk-tooltip {
  position: relative;
  display: inline-flex;
}
.rk-tooltip__bubble {
  --_x: -50%;
  --_y: 0;
  --_o: 4px;
  position: absolute;
  z-index: 60;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--rk-tooltip-bg);
  color: var(--rk-tooltip-fg);
  font-family: var(--rk-font-sans);
  font-size: 0.8125rem;
  font-weight: 500;
  line-height: 1.3;
  white-space: nowrap;
  box-shadow: 0 8px 24px -8px rgb(0 0 0 / 0.4);
  opacity: 0;
  pointer-events: none;
  transition:
    opacity 140ms var(--rk-ease),
    transform 200ms var(--rk-ease);
}
.rk-tooltip__bubble--top { bottom: calc(100% + 8px); left: 50%; transform: translate(-50%, var(--_o)); }
.rk-tooltip__bubble--bottom { top: calc(100% + 8px); left: 50%; transform: translate(-50%, calc(var(--_o) * -1)); }
.rk-tooltip__bubble--left { right: calc(100% + 8px); top: 50%; transform: translate(var(--_o), -50%); }
.rk-tooltip__bubble--right { left: calc(100% + 8px); top: 50%; transform: translate(calc(var(--_o) * -1), -50%); }
.rk-tooltip__bubble--show { opacity: 1; --_o: 0px; }
.rk-tooltip__kbd {
  padding: 1px 5px;
  border-radius: 4px;
  background: rgb(255 255 255 / 0.14);
  font-family: var(--rk-font-mono);
  font-size: 0.7rem;
}
@media (prefers-reduced-motion: reduce) {
  .rk-tooltip__bubble { transition: opacity 100ms linear; }
}
</style>
