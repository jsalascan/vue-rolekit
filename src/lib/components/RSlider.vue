<script setup lang="ts">
import { computed, ref, useId } from 'vue'

const props = withDefaults(
  defineProps<{
    /** Un número, o `[desde, hasta]` para un rango. */
    modelValue: number | [number, number]
    min?: number
    max?: number
    step?: number
    label?: string
    /** Muestra el valor encima del pulgar al arrastrar o enfocar. */
    tooltip?: boolean
    /** Marcas en la pista: `true` en cada paso, o una lista de valores. */
    marks?: boolean | number[]
    disabled?: boolean
    format?: (value: number) => string
  }>(),
  { min: 0, max: 100, step: 1, tooltip: true, marks: false, disabled: false }
)

const emit = defineEmits<{
  'update:modelValue': [value: number | [number, number]]
  change: [value: number | [number, number]]
}>()

const id = useId()
const trackEl = ref<HTMLElement | null>(null)
const dragging = ref<number | null>(null)
const focused = ref<number | null>(null)

const isRange = computed(() => Array.isArray(props.modelValue))
const values = computed<number[]>(() =>
  Array.isArray(props.modelValue) ? [...props.modelValue] : [props.modelValue]
)
const pct = (v: number) => ((v - props.min) / (props.max - props.min)) * 100
const fmt = (v: number) => (props.format ? props.format(v) : String(v))

const fill = computed(() =>
  isRange.value
    ? { left: `${pct(values.value[0])}%`, width: `${pct(values.value[1]) - pct(values.value[0])}%` }
    : { left: '0%', width: `${pct(values.value[0])}%` }
)

const markList = computed(() => {
  if (!props.marks) return []
  if (Array.isArray(props.marks)) return props.marks
  const count = Math.round((props.max - props.min) / props.step)
  if (count > 40) return []
  return Array.from({ length: count + 1 }, (_, i) => props.min + i * props.step)
})

function snap(v: number) {
  const s = Math.round((v - props.min) / props.step) * props.step + props.min
  const decimals = (String(props.step).split('.')[1] ?? '').length
  return Math.min(props.max, Math.max(props.min, Number(s.toFixed(decimals))))
}

function commit(index: number, raw: number) {
  const v = snap(raw)
  if (!isRange.value) {
    if (v !== values.value[0]) emit('update:modelValue', v)
    return
  }
  const next = [...values.value] as [number, number]
  next[index] = index === 0 ? Math.min(v, next[1]) : Math.max(v, next[0])
  if (next[0] !== values.value[0] || next[1] !== values.value[1]) emit('update:modelValue', next)
}

function valueAt(clientX: number) {
  const rect = trackEl.value!.getBoundingClientRect()
  const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
  return props.min + ratio * (props.max - props.min)
}

function onPointerDown(e: PointerEvent) {
  if (props.disabled || !trackEl.value) return
  e.preventDefault()
  const v = valueAt(e.clientX)
  const index = isRange.value
    ? Math.abs(v - values.value[0]) <= Math.abs(v - values.value[1])
      ? 0
      : 1
    : 0
  dragging.value = index
  commit(index, v)
  const thumbs = trackEl.value.parentElement?.querySelectorAll<HTMLElement>('[role="slider"]')
  thumbs?.[index]?.focus()
  const move = (ev: PointerEvent) => dragging.value !== null && commit(dragging.value, valueAt(ev.clientX))
  const up = () => {
    dragging.value = null
    emit('change', props.modelValue)
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerup', up)
  }
  window.addEventListener('pointermove', move)
  window.addEventListener('pointerup', up)
}

function onKeydown(index: number, e: KeyboardEvent) {
  const big = Math.max(props.step, (props.max - props.min) / 10)
  const current = values.value[index]
  const map: Record<string, number> = {
    ArrowRight: current + props.step,
    ArrowUp: current + props.step,
    ArrowLeft: current - props.step,
    ArrowDown: current - props.step,
    PageUp: current + big,
    PageDown: current - big,
    Home: props.min,
    End: props.max,
  }
  if (!(e.key in map)) return
  e.preventDefault()
  commit(index, map[e.key])
  emit('change', props.modelValue)
}
</script>

<template>
  <div class="rk-slider" :class="{ 'rk-slider--disabled': disabled }">
    <div v-if="label" class="rk-slider__head">
      <span :id="`${id}-label`" class="rk-field__label">{{ label }}</span>
      <span class="rk-slider__readout">{{ values.map(fmt).join(' – ') }}</span>
    </div>
    <div class="rk-slider__body" @pointerdown="onPointerDown">
      <div ref="trackEl" class="rk-slider__track">
        <div class="rk-slider__fill" :style="fill" />
        <span
          v-for="m in markList"
          :key="m"
          class="rk-slider__mark"
          :class="{
            'rk-slider__mark--in': isRange ? m >= values[0] && m <= values[1] : m <= values[0],
          }"
          :style="{ left: `${pct(m)}%` }"
        />
      </div>
      <div
        v-for="(v, i) in values"
        :key="i"
        class="rk-slider__thumb"
        :class="{ 'rk-slider__thumb--active': dragging === i }"
        :style="{ left: `${pct(v)}%` }"
        role="slider"
        :tabindex="disabled ? -1 : 0"
        :aria-valuemin="min"
        :aria-valuemax="max"
        :aria-valuenow="v"
        :aria-valuetext="fmt(v)"
        :aria-labelledby="label ? `${id}-label` : undefined"
        :aria-label="!label ? (isRange ? (i === 0 ? 'Mínimo' : 'Máximo') : 'Valor') : undefined"
        :aria-disabled="disabled || undefined"
        @keydown="onKeydown(i, $event)"
        @focus="focused = i"
        @blur="focused = null"
      >
        <span
          v-if="tooltip"
          class="rk-slider__tip"
          :class="{ 'rk-slider__tip--show': dragging === i || focused === i }"
          aria-hidden="true"
        >
          {{ fmt(v) }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.rk-slider {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  font-family: var(--rk-font-sans);
}
.rk-slider--disabled {
  opacity: 0.5;
  pointer-events: none;
}
.rk-slider__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}
.rk-slider__readout {
  font-family: var(--rk-font-mono);
  font-size: 0.8125rem;
  color: var(--rk-muted);
  font-variant-numeric: tabular-nums;
}
.rk-slider__body {
  position: relative;
  height: 24px;
  margin: 0 10px;
  touch-action: none;
  cursor: pointer;
}
.rk-slider__track {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 6px;
  margin-top: -3px;
  border-radius: var(--rk-radius-pill);
  background: var(--rk-surface-3);
}
.rk-slider__fill {
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: inherit;
  background: var(--rk-accent);
}
.rk-slider__mark {
  position: absolute;
  top: 50%;
  width: 4px;
  height: 4px;
  margin: -2px 0 0 -2px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--rk-muted) 60%, transparent);
}
.rk-slider__mark--in {
  background: color-mix(in srgb, var(--rk-on-accent) 45%, transparent);
}
.rk-slider__thumb {
  position: absolute;
  top: 50%;
  width: 20px;
  height: 20px;
  margin: -10px 0 0 -10px;
  border-radius: 50%;
  background: #fff;
  box-shadow:
    0 0 0 2px var(--rk-accent),
    0 2px 6px rgb(14 15 19 / 0.3);
  outline: none;
  cursor: grab;
  transition:
    transform 160ms var(--rk-ease),
    box-shadow 160ms var(--rk-ease);
}
.rk-slider__thumb:hover,
.rk-slider__thumb:focus-visible {
  box-shadow:
    0 0 0 2px var(--rk-accent),
    0 0 0 8px color-mix(in srgb, var(--rk-accent) 28%, transparent),
    0 2px 6px rgb(14 15 19 / 0.3);
}
.rk-slider__thumb--active {
  transform: scale(1.12);
  cursor: grabbing;
}
.rk-slider__tip {
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  padding: 3px 7px;
  border-radius: 7px;
  background: var(--rk-fg);
  color: var(--rk-bg);
  font-family: var(--rk-font-mono);
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transform: translate(-50%, 4px) scale(0.9);
  transition:
    opacity 140ms var(--rk-ease),
    transform 200ms var(--rk-ease);
}
.rk-slider__tip--show {
  opacity: 1;
  transform: translate(-50%, 0) scale(1);
}
@media (prefers-reduced-motion: reduce) {
  .rk-slider__thumb,
  .rk-slider__tip {
    transition: none;
  }
}
</style>
