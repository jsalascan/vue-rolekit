<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import RIcon from './RIcon.vue'

const props = withDefaults(
  defineProps<{
    modelValue: string[]
    label?: string
    hint?: string
    error?: string
    placeholder?: string
    /** Máximo de etiquetas. */
    max?: number
    /** Teclas que cierran una etiqueta además de Enter. */
    separators?: string[]
    allowDuplicates?: boolean
    /** Sugerencias que se completan al escribir. */
    suggestions?: string[]
    /** Comprueba cada etiqueta: devuelve true o un mensaje de error. */
    validate?: (tag: string) => true | string
    size?: 'sm' | 'md' | 'lg'
    disabled?: boolean
  }>(),
  { separators: () => [','], allowDuplicates: false, suggestions: () => [], size: 'md', disabled: false }
)

const emit = defineEmits<{
  'update:modelValue': [value: string[]]
  add: [tag: string]
  remove: [tag: string]
}>()

const id = useId()
const inputEl = ref<HTMLInputElement | null>(null)
const text = ref('')
const localError = ref('')
const removing = ref(-1) // la última etiqueta queda marcada antes de borrarla con ⌫
const full = computed(() => props.max != null && props.modelValue.length >= props.max)
const hint = computed(() => {
  if (!text.value) return ''
  const t = text.value.toLowerCase()
  return props.suggestions.find((s) => s.toLowerCase().startsWith(t) && s.toLowerCase() !== t && !props.modelValue.includes(s)) ?? ''
})
const shownError = computed(() => localError.value || props.error)

function add(raw: string) {
  const tag = raw.trim()
  if (!tag || full.value) return false
  if (!props.allowDuplicates && props.modelValue.some((t) => t.toLowerCase() === tag.toLowerCase())) {
    localError.value = `«${tag}» ya está`
    return false
  }
  const ok = props.validate ? props.validate(tag) : true
  if (ok !== true) {
    localError.value = ok
    return false
  }
  localError.value = ''
  emit('update:modelValue', [...props.modelValue, tag])
  emit('add', tag)
  return true
}

function remove(i: number) {
  const tag = props.modelValue[i]
  emit('update:modelValue', props.modelValue.filter((_, k) => k !== i))
  emit('remove', tag)
  removing.value = -1
  inputEl.value?.focus()
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' || props.separators.includes(e.key)) {
    if (!text.value.trim()) return
    e.preventDefault()
    if (add(text.value)) text.value = ''
  } else if (e.key === 'Tab' && hint.value) {
    e.preventDefault()
    text.value = hint.value
  } else if (e.key === 'Backspace' && !text.value && props.modelValue.length) {
    e.preventDefault()
    const last = props.modelValue.length - 1
    if (removing.value === last) remove(last)
    else removing.value = last
  } else {
    removing.value = -1
    if (e.key !== 'Escape') localError.value = ''
  }
}

function onBlur() {
  if (text.value.trim() && add(text.value)) text.value = ''
  removing.value = -1
}

function onPaste(e: ClipboardEvent) {
  const data = e.clipboardData?.getData('text') ?? ''
  const parts = data.split(new RegExp(`[\\n${props.separators.map((s) => '\\' + s).join('')}]`)).filter((p) => p.trim())
  if (parts.length < 2) return
  e.preventDefault()
  const next = [...props.modelValue]
  for (const p of parts) {
    const tag = p.trim()
    if (props.max != null && next.length >= props.max) break
    if (!props.allowDuplicates && next.some((t) => t.toLowerCase() === tag.toLowerCase())) continue
    if (props.validate && props.validate(tag) !== true) continue
    next.push(tag)
  }
  emit('update:modelValue', next)
}
</script>

<template>
  <div class="rk-field">
    <label v-if="label" :for="id" class="rk-field__label">{{ label }}</label>
    <div
      class="rk-control rk-tags"
      :class="[`rk-control--${size}`, { 'rk-control--invalid': shownError, 'rk-control--disabled': disabled }]"
      @mousedown.self.prevent="inputEl?.focus()"
    >
      <TransitionGroup name="rk-tags">
        <span
          v-for="(tag, i) in modelValue"
          :key="tag + i"
          class="rk-tags__tag"
          :class="{ 'rk-tags__tag--removing': removing === i }"
        >
          {{ tag }}
          <button
            v-if="!disabled"
            type="button"
            class="rk-tags__x"
            :aria-label="`Quitar ${tag}`"
            tabindex="-1"
            @click="remove(i)"
          >
            <RIcon name="x" :size="12" />
          </button>
        </span>
      </TransitionGroup>
      <span class="rk-tags__input-wrap">
        <span v-if="hint" class="rk-tags__ghost" aria-hidden="true"><span>{{ text }}</span>{{ hint.slice(text.length) }}</span>
        <input
          :id="id"
          ref="inputEl"
          v-model="text"
          class="rk-control__input rk-tags__input"
          :placeholder="modelValue.length ? '' : placeholder"
          :disabled="disabled || full"
          :aria-invalid="shownError ? 'true' : undefined"
          :aria-describedby="shownError ? `${id}-error` : `${id}-hint`"
          autocomplete="off"
          @keydown="onKeydown"
          @paste="onPaste"
          @blur="onBlur"
        />
      </span>
      <span v-if="max" class="rk-tags__count">{{ modelValue.length }}/{{ max }}</span>
    </div>
    <p v-if="shownError" :id="`${id}-error`" class="rk-field__error"><RIcon name="alert-circle" :size="14" />{{ shownError }}</p>
    <p v-else :id="`${id}-hint`" class="rk-field__hint">
      <template v-if="props.hint">{{ props.hint }}</template>
      <template v-else>Enter o coma para añadir<template v-if="suggestions.length"> · Tab completa</template></template>
    </p>
  </div>
</template>

<style scoped>
.rk-tags {
  flex-wrap: wrap;
  gap: 6px;
  height: auto !important;
  min-height: var(--_h, var(--rk-h-md));
  padding-block: 5px;
  padding-left: 6px;
}
.rk-tags__tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 26px;
  padding: 0 4px 0 10px;
  border-radius: var(--rk-radius-pill);
  background: var(--rk-surface-2);
  color: var(--rk-fg);
  font-size: 0.85rem;
  font-weight: 600;
  white-space: nowrap;
  transition:
    background-color var(--rk-dur) var(--rk-ease),
    box-shadow var(--rk-dur) var(--rk-ease);
}
.rk-tags__tag--removing {
  background: color-mix(in srgb, var(--rk-danger) 16%, var(--rk-surface));
  box-shadow: inset 0 0 0 1px var(--rk-danger);
}
.rk-tags__x {
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--rk-muted);
  cursor: pointer;
}
.rk-tags__x:hover {
  background: var(--rk-surface-3);
  color: var(--rk-fg);
}
.rk-tags__input-wrap {
  position: relative;
  display: flex;
  flex: 1;
  min-width: 90px;
}
.rk-tags__input {
  padding-left: 4px !important;
}
.rk-tags__ghost {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  padding-left: 4px;
  color: var(--rk-muted);
  font: inherit;
  white-space: pre;
  pointer-events: none;
  opacity: 0.6;
}
.rk-tags__ghost span {
  visibility: hidden;
}
.rk-tags__count {
  margin-left: auto;
  padding-right: 8px;
  font-family: var(--rk-font-mono);
  font-size: 0.72rem;
  color: var(--rk-muted);
}
.rk-tags-enter-active {
  transition:
    opacity 180ms var(--rk-ease),
    transform 220ms var(--rk-ease);
}
.rk-tags-leave-active {
  position: absolute;
  opacity: 0;
  transition: opacity 120ms var(--rk-ease);
}
.rk-tags-enter-from {
  opacity: 0;
  transform: scale(0.8);
}
.rk-tags-move {
  transition: transform 220ms var(--rk-ease);
}
</style>
