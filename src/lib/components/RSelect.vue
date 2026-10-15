<script setup lang="ts">
import { computed, nextTick, ref, useId, watch } from 'vue'
import RIcon from './RIcon.vue'
import { useClickOutside } from '../composables/useClickOutside'
import type { OptionValue, SelectOption } from '../types'

const props = withDefaults(
  defineProps<{
    modelValue: OptionValue | OptionValue[] | null
    options: SelectOption[]
    label?: string
    placeholder?: string
    hint?: string
    error?: string
    size?: 'sm' | 'md' | 'lg'
    /** Selección múltiple: modelValue pasa a ser un array. */
    multiple?: boolean
    /** Campo de búsqueda dentro del panel. */
    searchable?: boolean
    clearable?: boolean
    disabled?: boolean
    emptyText?: string
  }>(),
  {
    placeholder: 'Selecciona…',
    size: 'md',
    multiple: false,
    searchable: false,
    clearable: false,
    disabled: false,
    emptyText: 'Sin resultados',
  }
)

const emit = defineEmits<{
  'update:modelValue': [value: OptionValue | OptionValue[] | null]
}>()

const id = useId()
const listId = `${id}-list`
const open = ref(false)
const query = ref('')
const highlighted = ref(-1)
const rootEl = ref<HTMLElement | null>(null)
const triggerEl = ref<HTMLElement | null>(null)
const searchEl = ref<HTMLInputElement | null>(null)
const listEl = ref<HTMLElement | null>(null)

const values = computed<OptionValue[]>(() =>
  props.multiple
    ? Array.isArray(props.modelValue)
      ? props.modelValue
      : []
    : props.modelValue == null || Array.isArray(props.modelValue)
      ? []
      : [props.modelValue]
)
const selectedOptions = computed(() =>
  values.value
    .map((v) => props.options.find((o) => o.value === v))
    .filter((o): o is SelectOption => !!o)
)
const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return props.options
  return props.options.filter(
    (o) => o.label.toLowerCase().includes(q) || o.description?.toLowerCase().includes(q)
  )
})
const isSelected = (o: SelectOption) => values.value.includes(o.value)
const activeId = computed(() =>
  open.value && highlighted.value >= 0 ? `${id}-opt-${highlighted.value}` : undefined
)

function openPanel() {
  if (props.disabled || open.value) return
  open.value = true
  query.value = ''
  const first = filtered.value.findIndex((o) => isSelected(o))
  highlighted.value = first >= 0 ? first : nextEnabled(-1, 1)
  nextTick(() => {
    searchEl.value?.focus()
    scrollToHighlighted()
  })
}
function close(refocus = true) {
  if (!open.value) return
  open.value = false
  if (refocus) triggerEl.value?.focus()
}
function toggle() {
  if (open.value) close()
  else openPanel()
}

function select(o: SelectOption) {
  if (o.disabled) return
  if (props.multiple) {
    const next = isSelected(o) ? values.value.filter((v) => v !== o.value) : [...values.value, o.value]
    emit('update:modelValue', next)
  } else {
    emit('update:modelValue', o.value)
    close()
  }
}
function removeValue(v: OptionValue) {
  emit(
    'update:modelValue',
    values.value.filter((x) => x !== v)
  )
}
function clear() {
  emit('update:modelValue', props.multiple ? [] : null)
  triggerEl.value?.focus()
}

function nextEnabled(from: number, dir: 1 | -1) {
  const list = filtered.value
  for (let step = 1; step <= list.length; step++) {
    const i = (from + dir * step + list.length * 2) % list.length
    if (!list[i]?.disabled) return i
  }
  return -1
}
function scrollToHighlighted() {
  const el = document.getElementById(`${id}-opt-${highlighted.value}`)
  el?.scrollIntoView?.({ block: 'nearest' })
}

let typeahead = ''
let typeaheadTimer: ReturnType<typeof setTimeout> | undefined

function onKeydown(event: KeyboardEvent) {
  if (props.disabled) return
  const key = event.key
  if (!open.value) {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(key)) {
      event.preventDefault()
      openPanel()
    }
    return
  }
  switch (key) {
    case 'Escape':
      event.preventDefault()
      close()
      return
    case 'Tab':
      close(false)
      return
    case 'ArrowDown':
    case 'ArrowUp':
      event.preventDefault()
      highlighted.value = nextEnabled(highlighted.value, key === 'ArrowDown' ? 1 : -1)
      nextTick(scrollToHighlighted)
      return
    case 'Home':
    case 'End':
      if (props.searchable) return
      event.preventDefault()
      highlighted.value = key === 'Home' ? nextEnabled(-1, 1) : nextEnabled(filtered.value.length, -1)
      nextTick(scrollToHighlighted)
      return
    case 'Enter':
      event.preventDefault()
      if (filtered.value[highlighted.value]) select(filtered.value[highlighted.value])
      return
    case ' ':
      if (props.searchable) return
      event.preventDefault()
      if (filtered.value[highlighted.value]) select(filtered.value[highlighted.value])
      return
  }
  // Escribir salta a la opción que empieza por esas letras (sin buscador).
  if (!props.searchable && key.length === 1 && !event.metaKey && !event.ctrlKey) {
    typeahead += key.toLowerCase()
    clearTimeout(typeaheadTimer)
    typeaheadTimer = setTimeout(() => (typeahead = ''), 600)
    const i = filtered.value.findIndex((o) => !o.disabled && o.label.toLowerCase().startsWith(typeahead))
    if (i >= 0) {
      highlighted.value = i
      nextTick(scrollToHighlighted)
    }
  }
}

watch(query, () => {
  highlighted.value = nextEnabled(-1, 1)
})

useClickOutside([rootEl], () => close(false))
</script>

<template>
  <div ref="rootEl" class="rk-field rk-select">
    <span v-if="label" :id="`${id}-label`" class="rk-field__label">{{ label }}</span>
    <div class="rk-select__anchor">
    <div
      ref="triggerEl"
      class="rk-control rk-select__trigger"
      :class="[
        `rk-control--${size}`,
        {
          'rk-control--open': open,
          'rk-control--invalid': error,
          'rk-control--disabled': disabled,
        },
      ]"
      role="combobox"
      :tabindex="disabled ? -1 : 0"
      aria-haspopup="listbox"
      :aria-expanded="open"
      :aria-controls="listId"
      :aria-labelledby="label ? `${id}-label` : undefined"
      :aria-disabled="disabled || undefined"
      :aria-activedescendant="searchable ? undefined : activeId"
      :aria-invalid="error ? 'true' : undefined"
      @click="toggle"
      @keydown="onKeydown"
    >
      <span class="rk-select__value">
        <template v-if="multiple && selectedOptions.length">
          <span v-for="o in selectedOptions.slice(0, 3)" :key="o.value" class="rk-select__chip">
            {{ o.label }}
            <button
              type="button"
              class="rk-select__chip-x"
              :aria-label="`Quitar ${o.label}`"
              tabindex="-1"
              @click.stop="removeValue(o.value)"
            >
              <RIcon name="x" :size="12" :stroke-width="2.5" />
            </button>
          </span>
          <span v-if="selectedOptions.length > 3" class="rk-select__more">
            +{{ selectedOptions.length - 3 }}
          </span>
        </template>
        <template v-else-if="!multiple && selectedOptions[0]">
          <RIcon v-if="selectedOptions[0].icon" :name="selectedOptions[0].icon" :size="16" class="rk-select__lead" />
          <span class="rk-select__text">{{ selectedOptions[0].label }}</span>
        </template>
        <span v-else class="rk-select__placeholder">{{ placeholder }}</span>
      </span>
      <button
        v-if="clearable && selectedOptions.length && !disabled"
        type="button"
        class="rk-control__btn"
        aria-label="Borrar selección"
        tabindex="-1"
        @click.stop="clear"
      >
        <RIcon name="x" :size="15" />
      </button>
      <RIcon name="chevron-down" :size="16" class="rk-select__chevron" />
    </div>

    <Transition name="rk-pop">
      <div v-if="open" class="rk-panel rk-select__panel">
        <div v-if="searchable" class="rk-select__search">
          <RIcon name="search" :size="15" />
          <input
            ref="searchEl"
            v-model="query"
            type="text"
            class="rk-select__search-input"
            placeholder="Buscar…"
            role="searchbox"
            aria-autocomplete="list"
            :aria-controls="listId"
            :aria-activedescendant="activeId"
            @keydown="onKeydown"
          />
        </div>
        <ul
          :id="listId"
          ref="listEl"
          class="rk-select__list"
          role="listbox"
          :aria-multiselectable="multiple || undefined"
          :aria-labelledby="label ? `${id}-label` : undefined"
        >
          <li
            v-for="(o, i) in filtered"
            :id="`${id}-opt-${i}`"
            :key="o.value"
            role="option"
            :aria-selected="isSelected(o)"
            :aria-disabled="o.disabled || undefined"
            class="rk-option"
            :class="{
              'rk-option--highlighted': i === highlighted,
              'rk-option--selected': isSelected(o),
              'rk-option--disabled': o.disabled,
            }"
            @mousemove="!o.disabled && (highlighted = i)"
            @mousedown.prevent
            @click="select(o)"
          >
            <span v-if="multiple" class="rk-select__box" :class="{ 'rk-select__box--on': isSelected(o) }">
              <RIcon v-if="isSelected(o)" name="check" :size="12" :stroke-width="3" />
            </span>
            <span v-if="o.icon" class="rk-option__icon"><RIcon :name="o.icon" :size="16" /></span>
            <span class="rk-option__label">
              {{ o.label }}
              <small v-if="o.description" class="rk-select__desc">{{ o.description }}</small>
            </span>
            <RIcon v-if="!multiple && isSelected(o)" name="check" :size="16" class="rk-option__check" />
          </li>
          <li v-if="!filtered.length" class="rk-select__empty" role="presentation">{{ emptyText }}</li>
        </ul>
      </div>
    </Transition>
    </div>

    <p v-if="error" class="rk-field__error"><RIcon name="alert-circle" :size="14" />{{ error }}</p>
    <p v-else-if="hint" class="rk-field__hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.rk-select__anchor {
  position: relative;
}
.rk-select__trigger {
  cursor: pointer;
  user-select: none;
  outline: none;
}
.rk-select__trigger:focus-visible {
  border-color: var(--rk-focus);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--rk-accent) 32%, transparent);
}
.rk-control--disabled.rk-select__trigger {
  cursor: not-allowed;
}
.rk-select__value {
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  min-width: 0;
  padding: 4px 0;
}
.rk-select__text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.rk-select__lead {
  margin-right: 4px;
  color: var(--rk-muted);
}
.rk-select__placeholder {
  color: var(--rk-muted);
}
.rk-select__chip {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  height: 24px;
  padding: 0 4px 0 8px;
  border-radius: var(--rk-radius-sm);
  background: var(--rk-surface-2);
  font-size: 0.8125rem;
  font-weight: 500;
}
.rk-select__chip-x {
  display: inline-grid;
  place-items: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--rk-muted);
  cursor: pointer;
}
.rk-select__chip-x:hover {
  background: var(--rk-surface-3);
  color: var(--rk-fg);
}
.rk-select__more {
  font-size: 0.8125rem;
  color: var(--rk-muted);
}
.rk-select__chevron {
  color: var(--rk-muted);
  transition: transform var(--rk-dur) var(--rk-ease);
}
.rk-control--open .rk-select__chevron {
  transform: rotate(180deg);
}

.rk-select__panel {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 40;
  width: 100%;
  min-width: 220px;
  transform-origin: top center;
}
.rk-select__search {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: -2px -2px 6px;
  padding: 0 10px;
  height: 38px;
  border-bottom: 1px solid var(--rk-rule);
  color: var(--rk-muted);
}
.rk-select__search-input {
  outline: none !important;
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--rk-fg);
  font: inherit;
  font-size: 0.9375rem;
}
.rk-select__list {
  max-height: 264px;
  margin: 0;
  padding: 0;
  overflow-y: auto;
  list-style: none;
  overscroll-behavior: contain;
}
.rk-select__desc {
  display: block;
  margin-top: 1px;
  font-size: 0.78rem;
  font-weight: 400;
  color: var(--rk-muted);
  white-space: normal;
}
.rk-option:has(.rk-select__desc) {
  padding-block: 7px;
}
.rk-select__box {
  display: inline-grid;
  place-items: center;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  border: 1.5px solid var(--rk-muted);
  border-radius: 5px;
  color: var(--rk-on-accent);
  transition: background-color var(--rk-dur) var(--rk-ease), border-color var(--rk-dur) var(--rk-ease);
}
.rk-select__box--on {
  background: var(--rk-accent);
  border-color: var(--rk-accent);
}
.rk-select__empty {
  padding: 18px 10px;
  text-align: center;
  font-size: 0.875rem;
  color: var(--rk-muted);
}
</style>
