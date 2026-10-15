<script setup lang="ts">
import { computed, onBeforeUnmount, ref, useId } from 'vue'
import RIcon from './RIcon.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    modelValue: number | null
    label?: string
    hint?: string
    error?: string
    min?: number
    max?: number
    step?: number
    /** Decimales fijos al mostrar y al redondear. */
    precision?: number
    /** Opciones de Intl.NumberFormat para mostrar el valor sin foco (moneda, porcentaje…). */
    format?: Intl.NumberFormatOptions
    locale?: string
    /** Botones a los lados (split) o apilados a la derecha (stacked). */
    buttons?: 'split' | 'stacked' | 'none'
    size?: 'sm' | 'md' | 'lg'
    placeholder?: string
    disabled?: boolean
    readonly?: boolean
    required?: boolean
  }>(),
  { step: 1, buttons: 'split', size: 'md', locale: 'es-ES', disabled: false, readonly: false, required: false }
)

const emit = defineEmits<{
  'update:modelValue': [value: number | null]
  change: [value: number | null]
}>()

const id = useId()
const inputEl = ref<HTMLInputElement | null>(null)
const focused = ref(false)
const draft = ref('')

const decimals = computed(() => props.precision ?? (String(props.step).split('.')[1]?.length || 0))
const formatter = computed(() => {
  // Con precision manda ella; con formato propio (moneda, %) se respetan sus decimales.
  const digits: Intl.NumberFormatOptions =
    props.precision != null
      ? { minimumFractionDigits: props.precision, maximumFractionDigits: props.precision }
      : props.format
        ? {}
        : { maximumFractionDigits: decimals.value }
  return new Intl.NumberFormat(props.locale, { ...digits, ...props.format })
})
const display = computed(() => {
  if (focused.value) return draft.value
  return props.modelValue == null ? '' : formatter.value.format(props.modelValue)
})
const atMin = computed(() => props.min != null && props.modelValue != null && props.modelValue <= props.min)
const atMax = computed(() => props.max != null && props.modelValue != null && props.modelValue >= props.max)
const inactive = computed(() => props.disabled || props.readonly)

function clamp(n: number) {
  if (props.min != null) n = Math.max(props.min, n)
  if (props.max != null) n = Math.min(props.max, n)
  const f = 10 ** decimals.value
  return Math.round(n * f) / f
}

/** Acepta coma o punto decimal y separadores de miles. */
function parse(text: string): number | null {
  const t = text.trim().replace(/\s/g, '')
  if (!t) return null
  const normalized = t.includes(',') ? t.replace(/\./g, '').replace(',', '.') : t
  const n = Number(normalized.replace(/[^\d.+-]/g, ''))
  return Number.isFinite(n) ? n : null
}

function commit(n: number | null) {
  const v = n == null ? null : clamp(n)
  if (v !== props.modelValue) {
    emit('update:modelValue', v)
    emit('change', v)
  }
  return v
}

function stepBy(dir: number, mult = 1) {
  if (inactive.value) return
  const base = props.modelValue ?? (dir > 0 ? (props.min ?? 0) - props.step : (props.max ?? 0) + props.step)
  const v = commit(base + dir * props.step * mult)
  if (focused.value) draft.value = v == null ? '' : String(v).replace('.', ',')
}

function onFocus() {
  focused.value = true
  draft.value = props.modelValue == null ? '' : String(props.modelValue).replace('.', ',')
}
function onBlur() {
  commit(parse(draft.value))
  focused.value = false
}
function onInput(e: Event) {
  draft.value = (e.target as HTMLInputElement).value
}

function onKeydown(e: KeyboardEvent) {
  const map: Record<string, () => void> = {
    ArrowUp: () => stepBy(1),
    ArrowDown: () => stepBy(-1),
    PageUp: () => stepBy(1, 10),
    PageDown: () => stepBy(-1, 10),
    Home: () => props.min != null && commit(props.min),
    End: () => props.max != null && commit(props.max),
    Enter: () => commit(parse(draft.value)),
  }
  const fn = map[e.key]
  if (!fn) return
  e.preventDefault()
  fn()
  if (e.key === 'Home' || e.key === 'End') draft.value = String(props.modelValue ?? '').replace('.', ',')
}

// Mantener pulsado repite: primero espera 400 ms y luego acelera.
let holdTimer: ReturnType<typeof setTimeout> | undefined
function startHold(dir: number) {
  stepBy(dir)
  let delay = 400
  const tick = () => {
    stepBy(dir)
    delay = Math.max(40, delay * 0.8)
    holdTimer = setTimeout(tick, delay)
  }
  holdTimer = setTimeout(tick, delay)
}
function stopHold() {
  clearTimeout(holdTimer)
}
onBeforeUnmount(stopHold)

defineExpose({ focus: () => inputEl.value?.focus() })
</script>

<template>
  <div class="rk-field" :class="$attrs.class as string">
    <label v-if="label" :for="id" class="rk-field__label">
      {{ label }}<span v-if="required" class="rk-field__required" aria-hidden="true">*</span>
    </label>
    <div
      class="rk-control rk-number"
      :class="[
        `rk-control--${size}`,
        `rk-number--${buttons}`,
        { 'rk-control--invalid': error, 'rk-control--disabled': disabled },
      ]"
    >
      <button
        v-if="buttons === 'split'"
        type="button"
        class="rk-number__btn"
        tabindex="-1"
        aria-label="Restar"
        :disabled="inactive || atMin"
        @pointerdown.prevent="startHold(-1)"
        @pointerup="stopHold"
        @pointerleave="stopHold"
      >
        <RIcon name="minus" :size="15" />
      </button>
      <span v-if="$slots.prefix" class="rk-control__affix"><slot name="prefix" /></span>
      <input
        :id="id"
        ref="inputEl"
        v-bind="{ ...$attrs, class: undefined }"
        class="rk-control__input rk-number__input"
        :class="{ 'rk-number__input--center': buttons === 'split' }"
        type="text"
        inputmode="decimal"
        role="spinbutton"
        autocomplete="off"
        :value="display"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :aria-valuenow="modelValue ?? undefined"
        :aria-valuemin="min"
        :aria-valuemax="max"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="error ? `${id}-error` : hint ? `${id}-hint` : undefined"
        @focus="onFocus"
        @blur="onBlur"
        @input="onInput"
        @keydown="onKeydown"
      />
      <span v-if="$slots.suffix" class="rk-control__affix"><slot name="suffix" /></span>
      <button
        v-if="buttons === 'split'"
        type="button"
        class="rk-number__btn"
        tabindex="-1"
        aria-label="Sumar"
        :disabled="inactive || atMax"
        @pointerdown.prevent="startHold(1)"
        @pointerup="stopHold"
        @pointerleave="stopHold"
      >
        <RIcon name="plus" :size="15" />
      </button>
      <span v-if="buttons === 'stacked'" class="rk-number__stack">
        <button
          type="button"
          tabindex="-1"
          aria-label="Sumar"
          :disabled="inactive || atMax"
          @pointerdown.prevent="startHold(1)"
          @pointerup="stopHold"
          @pointerleave="stopHold"
        >
          <RIcon name="chevron-up" :size="13" />
        </button>
        <button
          type="button"
          tabindex="-1"
          aria-label="Restar"
          :disabled="inactive || atMin"
          @pointerdown.prevent="startHold(-1)"
          @pointerup="stopHold"
          @pointerleave="stopHold"
        >
          <RIcon name="chevron-down" :size="13" />
        </button>
      </span>
    </div>
    <p v-if="error" :id="`${id}-error`" class="rk-field__error">
      <RIcon name="alert-circle" :size="14" />{{ error }}
    </p>
    <p v-else-if="hint" :id="`${id}-hint`" class="rk-field__hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.rk-number {
  font-variant-numeric: tabular-nums;
}
.rk-number--split {
  padding-inline: 4px;
}
.rk-number--stacked {
  padding-right: 4px;
}
.rk-number__input--center {
  text-align: center;
}
.rk-number__btn,
.rk-number__stack button {
  display: grid;
  place-items: center;
  border: 0;
  background: var(--rk-surface-2);
  color: var(--rk-fg);
  cursor: pointer;
  touch-action: manipulation;
  transition:
    background-color var(--rk-dur) var(--rk-ease),
    transform 120ms var(--rk-ease);
}
.rk-number__btn {
  flex-shrink: 0;
  width: calc(var(--_h, 40px) - 10px);
  aspect-ratio: 1;
  border-radius: var(--rk-radius-pill);
}
.rk-control--sm .rk-number__btn {
  width: 24px;
}
.rk-control--md .rk-number__btn {
  width: 30px;
}
.rk-control--lg .rk-number__btn {
  width: 38px;
}
.rk-number__btn:hover:not(:disabled),
.rk-number__stack button:hover:not(:disabled) {
  background: var(--rk-surface-3);
}
.rk-number__btn:active:not(:disabled) {
  transform: scale(0.92);
}
.rk-number__btn:disabled,
.rk-number__stack button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.rk-number__stack {
  display: flex;
  flex-direction: column;
  gap: 2px;
  align-self: stretch;
  justify-content: center;
}
.rk-number__stack button {
  width: 24px;
  height: 14px;
  border-radius: 5px;
}
.rk-control--lg .rk-number__stack button {
  height: 18px;
}
</style>
