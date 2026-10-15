<script setup lang="ts" generic="T extends string | SelectOption">
import { computed, nextTick, ref, useId, watch } from 'vue'
import RIcon from './RIcon.vue'
import RSpinner from './RSpinner.vue'
import { useClickOutside } from '../composables/useClickOutside'
import type { IconName } from '../icons'
import type { SelectOption } from '../types'

const props = withDefaults(
  defineProps<{
    /** Texto del campo. */
    modelValue: string
    /** Sugerencias: textos u opciones con icono y descripción. */
    options: T[]
    label?: string
    hint?: string
    error?: string
    placeholder?: string
    icon?: IconName
    size?: 'sm' | 'md' | 'lg'
    /** Filtra las opciones en local. Desactívalo si filtras tú al recibir `search`. */
    filter?: boolean
    /** Muestra un indicador mientras llegan resultados remotos. */
    loading?: boolean
    /** Caracteres mínimos antes de abrir. */
    minChars?: number
    emptyText?: string
    disabled?: boolean
  }>(),
  { size: 'md', filter: true, loading: false, minChars: 1, emptyText: 'Sin resultados', disabled: false }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  select: [option: T]
  search: [query: string]
}>()

const id = useId()
const rootEl = ref<HTMLElement | null>(null)
const inputEl = ref<HTMLInputElement | null>(null)
const open = ref(false)
const active = ref(-1)
useClickOutside([rootEl], () => (open.value = false))

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const labelOf = (o: T) => (typeof o === 'string' ? o : o.label)
const results = computed(() => {
  const q = norm(props.modelValue.trim())
  const list = props.options.filter((o) => typeof o === 'string' || !o.disabled)
  if (!props.filter || !q) return list.slice(0, 50)
  // Primero las que empiezan por el texto, luego las que lo contienen.
  const starts: T[] = []
  const contains: T[] = []
  for (const o of list) {
    const l = norm(labelOf(o))
    if (l.startsWith(q)) starts.push(o)
    else if (l.includes(q)) contains.push(o)
  }
  return [...starts, ...contains].slice(0, 50)
})
const showPanel = computed(
  () => open.value && props.modelValue.trim().length >= props.minChars && (props.loading || results.value.length > 0 || props.modelValue.trim() !== '')
)

/** Parte la etiqueta para resaltar lo que coincide. */
function parts(label: string) {
  const q = norm(props.modelValue.trim())
  const i = q ? norm(label).indexOf(q) : -1
  if (i < 0) return [{ t: label, m: false }]
  return [
    { t: label.slice(0, i), m: false },
    { t: label.slice(i, i + q.length), m: true },
    { t: label.slice(i + q.length), m: false },
  ].filter((p) => p.t)
}

watch(
  () => props.modelValue,
  (q) => emit('search', q)
)
watch([results, () => open.value], () => (active.value = results.value.length ? 0 : -1), { immediate: true })

function onInput(e: Event) {
  emit('update:modelValue', (e.target as HTMLInputElement).value)
  open.value = true
}

function choose(o: T) {
  emit('update:modelValue', labelOf(o))
  emit('select', o)
  open.value = false
}

function scrollActive() {
  nextTick(() => document.getElementById(`${id}-opt-${active.value}`)?.scrollIntoView?.({ block: 'nearest' }))
}

function onKeydown(e: KeyboardEvent) {
  const n = results.value.length
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    if (!open.value) {
      open.value = true
      return
    }
    if (!n) return
    active.value = (active.value + (e.key === 'ArrowDown' ? 1 : -1) + n) % n
    scrollActive()
  } else if (e.key === 'Enter' && showPanel.value && active.value >= 0) {
    e.preventDefault()
    choose(results.value[active.value])
  } else if (e.key === 'Escape') {
    if (open.value) {
      e.preventDefault()
      open.value = false
    } else emit('update:modelValue', '')
  } else if (e.key === 'Tab' && showPanel.value && active.value >= 0) {
    choose(results.value[active.value])
  }
}
</script>

<template>
  <div ref="rootEl" class="rk-field rk-auto">
    <label v-if="label" :for="id" class="rk-field__label">{{ label }}</label>
    <div class="rk-auto__anchor">
      <div
        class="rk-control"
        :class="[
          `rk-control--${size}`,
          { 'rk-control--invalid': error, 'rk-control--disabled': disabled, 'rk-control--open': showPanel },
        ]"
      >
        <span class="rk-control__affix"><RIcon :name="icon || 'search'" :size="size === 'sm' ? 15 : 17" /></span>
        <input
          :id="id"
          ref="inputEl"
          class="rk-control__input"
          role="combobox"
          aria-autocomplete="list"
          autocomplete="off"
          :aria-expanded="showPanel"
          :aria-controls="`${id}-list`"
          :aria-activedescendant="showPanel && active >= 0 ? `${id}-opt-${active}` : undefined"
          :aria-invalid="error ? 'true' : undefined"
          :value="modelValue"
          :placeholder="placeholder"
          :disabled="disabled"
          @input="onInput"
          @focus="open = true"
          @keydown="onKeydown"
        />
        <RSpinner v-if="loading" size="sm" class="rk-auto__spin" />
        <button
          v-else-if="modelValue && !disabled"
          type="button"
          class="rk-control__btn"
          aria-label="Borrar"
          @click="emit('update:modelValue', ''), inputEl?.focus()"
        >
          <RIcon name="x" :size="15" />
        </button>
      </div>
      <Transition name="rk-pop">
        <ul v-if="showPanel" :id="`${id}-list`" class="rk-panel rk-auto__panel" role="listbox">
          <li v-if="loading && !results.length" class="rk-auto__empty">Buscando…</li>
          <li v-else-if="!results.length" class="rk-auto__empty">{{ emptyText }}</li>
          <li
            v-for="(o, i) in results"
            :id="`${id}-opt-${i}`"
            :key="labelOf(o) + i"
            role="option"
            class="rk-option"
            :class="{ 'rk-option--highlighted': i === active }"
            :aria-selected="i === active"
            @mousemove="active = i"
            @mousedown.prevent
            @click="choose(o)"
          >
            <span v-if="typeof o !== 'string' && o.icon" class="rk-option__icon"><RIcon :name="o.icon" :size="16" /></span>
            <span class="rk-option__label">
              <span>
                <template v-for="(p, k) in parts(labelOf(o))" :key="k"><mark v-if="p.m" class="rk-auto__mark">{{ p.t }}</mark><template v-else>{{ p.t }}</template></template>
              </span>
              <small v-if="typeof o !== 'string' && o.description">{{ o.description }}</small>
            </span>
          </li>
        </ul>
      </Transition>
    </div>
    <p v-if="error" class="rk-field__error"><RIcon name="alert-circle" :size="14" />{{ error }}</p>
    <p v-else-if="hint" class="rk-field__hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.rk-auto__anchor {
  position: relative;
}
.rk-auto__panel {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 50;
  max-height: 280px;
  margin: 0;
  overflow-y: auto;
  list-style: none;
  transform-origin: top;
}
.rk-auto__spin {
  margin-right: 10px;
}
.rk-auto__empty {
  padding: 14px 10px;
  font-size: 0.875rem;
  color: var(--rk-muted);
  text-align: center;
}
.rk-option__label small {
  display: block;
  margin-top: 1px;
  font-size: 0.78rem;
  color: var(--rk-muted);
}
.rk-auto__mark {
  padding: 0 1px;
  border-radius: 3px;
  background: color-mix(in srgb, var(--rk-accent) 55%, transparent);
  color: inherit;
  font-weight: 700;
}
</style>
