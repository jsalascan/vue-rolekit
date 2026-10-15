<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import RIcon from './RIcon.vue'

const props = withDefaults(
  defineProps<{
    modelValue: string
    length?: number
    /** numeric solo acepta dígitos. */
    type?: 'numeric' | 'alphanumeric'
    /** Oculta los caracteres como en una contraseña. */
    mask?: boolean
    /** Pone un separador tras estas posiciones, p. ej. [3] para 123-456. */
    groups?: number[]
    label?: string
    hint?: string
    error?: string
    size?: 'sm' | 'md' | 'lg'
    disabled?: boolean
    autofocus?: boolean
    /** Marca todas las casillas en verde (código aceptado). */
    success?: boolean
  }>(),
  { length: 6, type: 'numeric', mask: false, groups: () => [], size: 'md', disabled: false, autofocus: false, success: false }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  complete: [value: string]
}>()

const id = useId()
const boxes = ref<HTMLInputElement[]>([])
const focusedIndex = ref(-1)
const chars = computed(() => Array.from({ length: props.length }, (_, i) => props.modelValue[i] ?? ''))
const pattern = computed(() => (props.type === 'numeric' ? /^\d$/ : /^[a-z0-9]$/i))

function setRef(el: unknown, i: number) {
  if (el) boxes.value[i] = el as HTMLInputElement
}

function update(next: string[]) {
  const value = next.join('').slice(0, props.length)
  emit('update:modelValue', value)
  if (value.length === props.length && !next.slice(0, props.length).includes('')) emit('complete', value)
}

function focusBox(i: number) {
  const el = boxes.value[Math.max(0, Math.min(props.length - 1, i))]
  el?.focus()
  el?.select()
}

function onInput(i: number, e: Event) {
  const el = e.target as HTMLInputElement
  const typed = el.value.slice(-1)
  if (!pattern.value.test(typed)) {
    el.value = chars.value[i]
    return
  }
  const next = [...chars.value]
  next[i] = props.type === 'alphanumeric' ? typed.toUpperCase() : typed
  // No deja huecos: si escribe más adelante, rellena desde la primera vacía.
  const firstEmpty = next.indexOf('')
  if (firstEmpty !== -1 && firstEmpty < i) {
    next[i] = ''
    next[firstEmpty] = typed
    update(next)
    focusBox(firstEmpty + 1)
    return
  }
  update(next)
  if (i < props.length - 1) focusBox(i + 1)
}

function onKeydown(i: number, e: KeyboardEvent) {
  if (e.key === 'Backspace') {
    e.preventDefault()
    const next = [...chars.value]
    if (next[i]) next[i] = ''
    else if (i > 0) {
      next[i - 1] = ''
      focusBox(i - 1)
    }
    update(next)
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    focusBox(i - 1)
  } else if (e.key === 'ArrowRight') {
    e.preventDefault()
    focusBox(i + 1)
  } else if (e.key === 'Home') {
    e.preventDefault()
    focusBox(0)
  } else if (e.key === 'End') {
    e.preventDefault()
    focusBox(props.length - 1)
  }
}

function onPaste(e: ClipboardEvent) {
  e.preventDefault()
  const text = (e.clipboardData?.getData('text') ?? '').replace(/[\s-]/g, '')
  const valid = [...text].filter((c) => pattern.value.test(c)).slice(0, props.length)
  if (!valid.length) return
  const next = Array.from({ length: props.length }, (_, k) => valid[k] ?? '')
  update(next.map((c) => (props.type === 'alphanumeric' ? c.toUpperCase() : c)))
  focusBox(valid.length)
}

watch(
  () => props.autofocus,
  (v) => v && setTimeout(() => focusBox(0)),
  { immediate: true }
)

defineExpose({ focus: () => focusBox(chars.value.indexOf('') === -1 ? props.length - 1 : chars.value.indexOf('')) })
</script>

<template>
  <div class="rk-field rk-pin-field">
    <label v-if="label" :for="`${id}-0`" class="rk-field__label">{{ label }}</label>
    <div
      class="rk-pin"
      :class="[`rk-pin--${size}`, { 'rk-pin--invalid': error, 'rk-pin--success': success }]"
      role="group"
      :aria-label="label || 'Código'"
    >
      <template v-for="(c, i) in chars" :key="i">
        <input
          :id="`${id}-${i}`"
          :ref="(el) => setRef(el, i)"
          class="rk-pin__box"
          :class="{ 'rk-pin__box--filled': c, 'rk-pin__box--active': focusedIndex === i }"
          :type="mask ? 'password' : 'text'"
          :inputmode="type === 'numeric' ? 'numeric' : 'text'"
          :autocomplete="i === 0 ? 'one-time-code' : 'off'"
          maxlength="2"
          :value="c"
          :disabled="disabled"
          :aria-label="`Carácter ${i + 1} de ${length}`"
          :aria-invalid="error ? 'true' : undefined"
          @input="onInput(i, $event)"
          @keydown="onKeydown(i, $event)"
          @paste="onPaste"
          @focus="(focusedIndex = i), ($event.target as HTMLInputElement).select()"
          @blur="focusedIndex = -1"
        />
        <span v-if="groups.includes(i + 1) && i < length - 1" class="rk-pin__sep" aria-hidden="true" />
      </template>
    </div>
    <p v-if="error" class="rk-field__error"><RIcon name="alert-circle" :size="14" />{{ error }}</p>
    <p v-else-if="hint" class="rk-field__hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.rk-pin {
  --_s: 48px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.rk-pin--sm {
  --_s: 38px;
  gap: 6px;
}
.rk-pin--lg {
  --_s: 58px;
  gap: 10px;
}
.rk-pin__box {
  box-sizing: border-box;
  width: var(--_s);
  height: calc(var(--_s) * 1.15);
  padding: 0;
  border: 1px solid var(--rk-rule);
  border-radius: var(--rk-radius);
  background: var(--rk-surface);
  color: var(--rk-fg);
  font-family: var(--rk-font-display);
  font-weight: 900;
  font-size: calc(var(--_s) * 0.46);
  text-align: center;
  caret-color: var(--rk-accent-ink);
  outline: none;
  transition:
    border-color var(--rk-dur) var(--rk-ease),
    box-shadow var(--rk-dur) var(--rk-ease),
    transform 160ms var(--rk-ease),
    background-color var(--rk-dur) var(--rk-ease);
}
.rk-pin__box:hover:not(:disabled) {
  border-color: color-mix(in srgb, var(--rk-fg) 28%, var(--rk-rule));
}
.rk-pin__box:focus {
  border-color: var(--rk-focus);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--rk-accent) 35%, transparent);
}
.rk-pin__box--filled {
  background: var(--rk-surface-2);
  animation: rk-pin-pop 220ms var(--rk-ease);
}
.rk-pin--invalid .rk-pin__box {
  border-color: var(--rk-danger);
  animation: rk-pin-shake 360ms var(--rk-ease);
}
.rk-pin--success .rk-pin__box {
  border-color: var(--rk-success);
  background: color-mix(in srgb, var(--rk-success) 12%, var(--rk-surface));
  color: var(--rk-success);
}
.rk-pin__box:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.rk-pin__sep {
  width: 12px;
  height: 2px;
  border-radius: 2px;
  background: var(--rk-rule);
}
@keyframes rk-pin-pop {
  50% {
    transform: scale(1.06);
  }
}
@keyframes rk-pin-shake {
  20%,
  60% {
    transform: translateX(-3px);
  }
  40%,
  80% {
    transform: translateX(3px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .rk-pin__box {
    animation: none !important;
  }
}
</style>
