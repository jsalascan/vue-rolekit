<script setup lang="ts">
import { computed, ref } from 'vue'
import RIcon from './RIcon.vue'
import type { IconName } from '../icons'

const props = withDefaults(
  defineProps<{
    modelValue: number
    max?: number
    /** Permite medias estrellas al pulsar en la mitad izquierda. */
    half?: boolean
    icon?: IconName
    size?: 'sm' | 'md' | 'lg'
    readonly?: boolean
    disabled?: boolean
    /** Pulsar el valor actual lo borra. */
    clearable?: boolean
    /** Texto para cada valor, p. ej. ['Mal', 'Regular', …]. Se lee y se muestra al lado. */
    labels?: string[]
    showValue?: boolean
    ariaLabel?: string
  }>(),
  { max: 5, half: false, icon: 'star', size: 'md', readonly: false, disabled: false, clearable: true, showValue: false }
)

const emit = defineEmits<{ 'update:modelValue': [value: number] }>()

const hover = ref<number | null>(null)
const shown = computed(() => hover.value ?? props.modelValue)
const px = computed(() => ({ sm: 16, md: 22, lg: 30 })[props.size])
const interactive = computed(() => !props.readonly && !props.disabled)
const step = computed(() => (props.half ? 0.5 : 1))
const label = computed(() => {
  if (!props.labels?.length) return ''
  const i = Math.ceil(shown.value) - 1
  return i >= 0 ? props.labels[Math.min(i, props.labels.length - 1)] : ''
})

/** Relleno de 0 a 1 de la estrella i (1..max). */
function fill(i: number) {
  return Math.max(0, Math.min(1, shown.value - (i - 1)))
}

function valueAt(i: number, e: PointerEvent | MouseEvent) {
  if (!props.half) return i
  const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
  return e.clientX - r.left < r.width / 2 ? i - 0.5 : i
}

function set(v: number) {
  if (!interactive.value) return
  emit('update:modelValue', props.clearable && v === props.modelValue ? 0 : v)
}

function onKeydown(e: KeyboardEvent) {
  if (!interactive.value) return
  const keys: Record<string, number> = {
    ArrowRight: props.modelValue + step.value,
    ArrowUp: props.modelValue + step.value,
    ArrowLeft: props.modelValue - step.value,
    ArrowDown: props.modelValue - step.value,
    Home: 0,
    End: props.max,
  }
  if (!(e.key in keys)) {
    const n = Number(e.key)
    if (Number.isInteger(n) && n >= 0 && n <= props.max) {
      e.preventDefault()
      emit('update:modelValue', n)
    }
    return
  }
  e.preventDefault()
  emit('update:modelValue', Math.max(0, Math.min(props.max, keys[e.key])))
}
</script>

<template>
  <div
    class="rk-rating"
    :class="[`rk-rating--${size}`, { 'rk-rating--interactive': interactive, 'rk-rating--disabled': disabled }]"
    role="slider"
    :tabindex="interactive ? 0 : undefined"
    :aria-label="ariaLabel || 'Valoración'"
    :aria-valuemin="0"
    :aria-valuemax="max"
    :aria-valuenow="modelValue"
    :aria-valuetext="label || `${modelValue} de ${max}`"
    :aria-readonly="readonly || undefined"
    :aria-disabled="disabled || undefined"
    @keydown="onKeydown"
    @mouseleave="hover = null"
  >
    <span class="rk-rating__items">
      <span
        v-for="i in max"
        :key="i"
        class="rk-rating__item"
        :class="{ 'rk-rating__item--on': fill(i) > 0, 'rk-rating__item--hover': hover !== null && fill(i) > 0 }"
        :style="{ '--_fill': `${fill(i) * 100}%`, '--_d': `${(i - 1) * 30}ms` }"
        @mousemove="interactive && (hover = valueAt(i, $event))"
        @click="set(valueAt(i, $event))"
      >
        <RIcon :name="icon" :size="px" class="rk-rating__base" />
        <span class="rk-rating__fill"><RIcon :name="icon" :size="px" /></span>
      </span>
    </span>
    <span v-if="showValue || label" class="rk-rating__value">
      <template v-if="showValue">{{ shown.toLocaleString('es-ES', { maximumFractionDigits: 1 }) }}</template>
      <template v-if="label"><span v-if="showValue"> · </span>{{ label }}</template>
    </span>
  </div>
</template>

<style scoped>
.rk-rating {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border-radius: var(--rk-radius-sm);
  font-family: var(--rk-font-sans);
  outline: none;
}
.rk-rating:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: 4px;
}
.rk-rating__items {
  display: inline-flex;
  gap: 2px;
}
.rk-rating--sm .rk-rating__items {
  gap: 1px;
}
.rk-rating__item {
  position: relative;
  display: grid;
  align-items: center;
  color: color-mix(in srgb, var(--rk-fg) 16%, transparent);
  transition: transform 180ms var(--rk-ease);
}
.rk-rating__item > * {
  grid-area: 1 / 1;
}
/* Sin hueco de línea base: la estrella de relleno queda exactamente sobre la de fondo. */
.rk-rating__item :deep(svg) {
  display: block;
}
.rk-rating__base :deep(path),
.rk-rating__base {
  fill: currentColor;
  stroke: currentColor;
}
.rk-rating__fill {
  display: flex;
  width: var(--_fill);
  overflow: hidden;
  color: var(--rk-accent);
}
.rk-rating__fill :deep(svg) {
  fill: currentColor;
  stroke: color-mix(in srgb, var(--rk-accent) 70%, var(--rk-fg));
}
.rk-rating--interactive .rk-rating__item {
  cursor: pointer;
}
.rk-rating--interactive .rk-rating__item:hover {
  transform: scale(1.15);
}
.rk-rating__item--on {
  animation: rk-rating-in 260ms var(--rk-ease) both;
  animation-delay: var(--_d);
}
.rk-rating--disabled {
  opacity: 0.5;
}
.rk-rating__value {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--rk-muted);
  font-variant-numeric: tabular-nums;
}
@keyframes rk-rating-in {
  40% {
    transform: scale(1.2);
  }
}
@media (prefers-reduced-motion: reduce) {
  .rk-rating__item {
    animation: none !important;
    transition: none;
  }
}
</style>
