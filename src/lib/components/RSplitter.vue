<script setup lang="ts">
import { ref } from 'vue'

const props = withDefaults(
  defineProps<{
    /** Tamaño del primer panel en %. */
    modelValue?: number
    orientation?: 'horizontal' | 'vertical'
    min?: number
    max?: number
    /** Valor al hacer doble clic en el separador. */
    defaultSize?: number
    label?: string
  }>(),
  { modelValue: 50, orientation: 'horizontal', min: 10, max: 90, defaultSize: 50, label: 'Redimensionar paneles' }
)

const emit = defineEmits<{ 'update:modelValue': [value: number] }>()

const rootEl = ref<HTMLElement | null>(null)
const dragging = ref(false)
const clamp = (v: number) => Math.round(Math.max(props.min, Math.min(props.max, v)) * 10) / 10

function onDown(e: PointerEvent) {
  e.preventDefault()
  dragging.value = true
  const el = e.currentTarget as HTMLElement
  el.setPointerCapture?.(e.pointerId)
  el.focus()
}
function onMove(e: PointerEvent) {
  if (!dragging.value || !rootEl.value) return
  const r = rootEl.value.getBoundingClientRect()
  const pct = props.orientation === 'horizontal' ? ((e.clientX - r.left) / r.width) * 100 : ((e.clientY - r.top) / r.height) * 100
  emit('update:modelValue', clamp(pct))
}
function onUp() {
  dragging.value = false
}
function onKeydown(e: KeyboardEvent) {
  const d = e.shiftKey ? 10 : 2
  const dec = props.orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp'
  const inc = props.orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown'
  let v: number | null = null
  if (e.key === dec) v = props.modelValue - d
  else if (e.key === inc) v = props.modelValue + d
  else if (e.key === 'Home') v = props.min
  else if (e.key === 'End') v = props.max
  else if (e.key === 'Enter') v = props.defaultSize
  if (v == null) return
  e.preventDefault()
  emit('update:modelValue', clamp(v))
}
</script>

<template>
  <div
    ref="rootEl"
    class="rk-splitter"
    :class="[`rk-splitter--${orientation}`, { 'rk-splitter--dragging': dragging }]"
    :style="{ '--_a': `${modelValue}%` }"
  >
    <div class="rk-splitter__pane"><slot name="first" /></div>
    <div
      class="rk-splitter__gutter"
      role="separator"
      tabindex="0"
      :aria-label="label"
      :aria-orientation="orientation === 'horizontal' ? 'vertical' : 'horizontal'"
      :aria-valuenow="modelValue"
      :aria-valuemin="min"
      :aria-valuemax="max"
      @pointerdown="onDown"
      @pointermove="onMove"
      @pointerup="onUp"
      @pointercancel="onUp"
      @dblclick="emit('update:modelValue', clamp(defaultSize))"
      @keydown="onKeydown"
    >
      <span class="rk-splitter__handle" />
    </div>
    <div class="rk-splitter__pane"><slot name="second" /></div>
  </div>
</template>

<style scoped>
.rk-splitter {
  display: grid;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  border: 1px solid var(--rk-rule);
  border-radius: var(--rk-radius-lg);
  background: var(--rk-surface);
}
.rk-splitter--horizontal {
  grid-template-columns: minmax(0, var(--_a)) 12px minmax(0, 1fr);
}
.rk-splitter--vertical {
  grid-template-rows: minmax(0, var(--_a)) 12px minmax(0, 1fr);
}
.rk-splitter__pane {
  min-width: 0;
  min-height: 0;
  overflow: auto;
}
.rk-splitter__gutter {
  position: relative;
  display: grid;
  place-items: center;
  outline: none;
  touch-action: none;
}
.rk-splitter--horizontal .rk-splitter__gutter {
  cursor: col-resize;
}
.rk-splitter--vertical .rk-splitter__gutter {
  cursor: row-resize;
}
.rk-splitter__gutter::before {
  content: '';
  position: absolute;
  background: var(--rk-rule);
  transition: background-color var(--rk-dur) var(--rk-ease);
}
.rk-splitter--horizontal .rk-splitter__gutter::before {
  top: 0;
  bottom: 0;
  left: 50%;
  width: 1px;
}
.rk-splitter--vertical .rk-splitter__gutter::before {
  left: 0;
  right: 0;
  top: 50%;
  height: 1px;
}
.rk-splitter__handle {
  position: relative;
  border-radius: var(--rk-radius-pill);
  background: var(--rk-surface-3);
  transition:
    background-color var(--rk-dur) var(--rk-ease),
    transform 200ms var(--rk-ease);
}
.rk-splitter--horizontal .rk-splitter__handle {
  width: 6px;
  height: 36px;
}
.rk-splitter--vertical .rk-splitter__handle {
  width: 36px;
  height: 6px;
}
.rk-splitter__gutter:hover .rk-splitter__handle,
.rk-splitter--dragging .rk-splitter__handle,
.rk-splitter__gutter:focus-visible .rk-splitter__handle {
  background: var(--rk-accent);
  transform: scale(1.15);
}
.rk-splitter__gutter:hover::before,
.rk-splitter--dragging .rk-splitter__gutter::before {
  background: color-mix(in srgb, var(--rk-accent) 60%, var(--rk-rule));
}
.rk-splitter__gutter:focus-visible .rk-splitter__handle {
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--rk-accent) 35%, transparent);
}
.rk-splitter--dragging {
  user-select: none;
}
</style>
