<script setup lang="ts">
import { computed, nextTick, ref, useId } from 'vue'
import RIcon from './RIcon.vue'
import RCheckbox from './RCheckbox.vue'
import type { OptionValue, SelectOption } from '../types'

const props = withDefaults(
  defineProps<{
    modelValue: OptionValue | OptionValue[] | null
    options: SelectOption[]
    multiple?: boolean
    /** Campo de búsqueda encima de la lista. */
    filter?: boolean
    label?: string
    /** Alto máximo de la lista con scroll. */
    maxHeight?: string
    /** Casillas a la izquierda en modo múltiple. */
    checkboxes?: boolean
    emptyText?: string
    disabled?: boolean
  }>(),
  { multiple: false, filter: false, maxHeight: '280px', checkboxes: true, emptyText: 'Sin resultados', disabled: false }
)

const emit = defineEmits<{ 'update:modelValue': [value: OptionValue | OptionValue[] | null] }>()

const id = useId()
const query = ref('')
const active = ref(-1)
const listEl = ref<HTMLElement | null>(null)

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const visible = computed(() => {
  const q = norm(query.value.trim())
  return q ? props.options.filter((o) => norm(o.label).includes(q) || norm(o.description ?? '').includes(q)) : props.options
})
const selected = computed(() =>
  props.multiple ? new Set((props.modelValue as OptionValue[] | null) ?? []) : new Set(props.modelValue == null ? [] : [props.modelValue as OptionValue])
)
const allOn = computed(() => visible.value.length > 0 && visible.value.every((o) => o.disabled || selected.value.has(o.value)))
const someOn = computed(() => !allOn.value && visible.value.some((o) => selected.value.has(o.value)))

function toggle(o: SelectOption) {
  if (o.disabled || props.disabled) return
  if (!props.multiple) {
    emit('update:modelValue', o.value)
    return
  }
  const next = new Set(selected.value)
  if (next.has(o.value)) next.delete(o.value)
  else next.add(o.value)
  // Respeta el orden de las opciones.
  emit('update:modelValue', props.options.filter((x) => next.has(x.value)).map((x) => x.value))
}

function toggleAll() {
  const next = new Set(selected.value)
  for (const o of visible.value) if (!o.disabled) allOn.value ? next.delete(o.value) : next.add(o.value)
  emit('update:modelValue', props.options.filter((x) => next.has(x.value)).map((x) => x.value))
}

function move(delta: number) {
  const n = visible.value.length
  if (!n) return
  let i = active.value
  for (let k = 0; k < n; k++) {
    i = (i + delta + n) % n
    if (!visible.value[i].disabled) break
  }
  active.value = i
  nextTick(() => document.getElementById(`${id}-opt-${i}`)?.scrollIntoView?.({ block: 'nearest' }))
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'ArrowDown') move(1)
  else if (e.key === 'ArrowUp') move(-1)
  else if (e.key === 'Home') (active.value = -1), move(1)
  else if (e.key === 'End') (active.value = 0), move(-1)
  else if ((e.key === 'Enter' || e.key === ' ') && active.value >= 0) toggle(visible.value[active.value])
  else if (e.key === 'a' && (e.ctrlKey || e.metaKey) && props.multiple) toggleAll()
  else return
  e.preventDefault()
}

function onFocus() {
  if (active.value < 0) {
    const first = visible.value.findIndex((o) => selected.value.has(o.value))
    active.value = first >= 0 ? first : visible.value.findIndex((o) => !o.disabled)
  }
}
</script>

<template>
  <div class="rk-field rk-listbox" :class="{ 'rk-listbox--disabled': disabled }">
    <span v-if="label" :id="`${id}-label`" class="rk-field__label">{{ label }}</span>
    <div class="rk-listbox__box">
      <div v-if="filter || (multiple && checkboxes)" class="rk-listbox__head">
        <RCheckbox
          v-if="multiple && checkboxes"
          :model-value="allOn"
          :indeterminate="someOn"
          aria-label="Seleccionar todo"
          size="sm"
          @update:model-value="toggleAll"
        />
        <label v-if="filter" class="rk-listbox__search">
          <RIcon name="search" :size="15" />
          <input v-model="query" type="search" placeholder="Filtrar…" :aria-controls="`${id}-list`" @keydown.down.prevent="listEl?.focus(), move(1)" />
        </label>
        <span v-else class="rk-listbox__all">Seleccionar todo</span>
        <span v-if="multiple" class="rk-listbox__count">{{ selected.size }}/{{ options.length }}</span>
      </div>
      <ul
        :id="`${id}-list`"
        ref="listEl"
        class="rk-listbox__list"
        role="listbox"
        :tabindex="disabled ? -1 : 0"
        :aria-multiselectable="multiple || undefined"
        :aria-labelledby="label ? `${id}-label` : undefined"
        :aria-activedescendant="active >= 0 ? `${id}-opt-${active}` : undefined"
        :style="{ maxHeight }"
        @keydown="onKeydown"
        @focus="onFocus"
      >
        <li v-if="!visible.length" class="rk-listbox__empty">{{ emptyText }}</li>
        <li
          v-for="(o, i) in visible"
          :id="`${id}-opt-${i}`"
          :key="String(o.value)"
          role="option"
          class="rk-option"
          :class="{
            'rk-option--highlighted': i === active,
            'rk-option--selected': selected.has(o.value),
            'rk-option--disabled': o.disabled,
          }"
          :aria-selected="selected.has(o.value)"
          :aria-disabled="o.disabled || undefined"
          @mousemove="!o.disabled && (active = i)"
          @click="toggle(o)"
        >
          <span v-if="multiple && checkboxes" class="rk-listbox__check" :class="{ 'rk-listbox__check--on': selected.has(o.value) }" aria-hidden="true">
            <RIcon name="check" :size="12" :stroke-width="3" />
          </span>
          <span v-if="o.icon" class="rk-option__icon"><RIcon :name="o.icon" :size="16" /></span>
          <span class="rk-option__label">
            {{ o.label }}
            <small v-if="o.description">{{ o.description }}</small>
          </span>
          <RIcon v-if="!multiple && selected.has(o.value)" name="check" :size="16" class="rk-option__check" />
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.rk-listbox__box {
  overflow: hidden;
  border: 1px solid var(--rk-rule);
  border-radius: var(--rk-radius);
  background: var(--rk-surface);
}
.rk-listbox__head {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 42px;
  padding: 0 12px;
  border-bottom: 1px solid var(--rk-rule);
}
.rk-listbox__search {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  color: var(--rk-muted);
}
.rk-listbox__search input {
  flex: 1;
  min-width: 0;
  height: 40px;
  border: 0;
  background: transparent;
  color: var(--rk-fg);
  font: inherit;
  font-size: 0.9rem;
  outline: none;
}
.rk-listbox__all {
  flex: 1;
  font-size: 0.85rem;
  color: var(--rk-muted);
}
.rk-listbox__count {
  font-family: var(--rk-font-mono);
  font-size: 0.72rem;
  color: var(--rk-muted);
}
.rk-listbox__list {
  margin: 0;
  padding: 6px;
  overflow-y: auto;
  list-style: none;
  outline: none;
}
.rk-listbox__list:focus-visible {
  box-shadow: inset 0 0 0 2px var(--rk-focus);
}
.rk-listbox__list .rk-option__label small {
  display: block;
  font-size: 0.78rem;
  color: var(--rk-muted);
}
.rk-listbox__list .rk-option__label {
  white-space: normal;
}
.rk-listbox__check {
  box-sizing: border-box;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--rk-fg) 30%, var(--rk-rule));
  border-radius: 6px;
  color: transparent;
  transition:
    background-color var(--rk-dur) var(--rk-ease),
    box-shadow var(--rk-dur) var(--rk-ease);
}
.rk-listbox__check :deep(svg) {
  display: block;
}
.rk-listbox__check--on {
  box-shadow: inset 0 0 0 1.5px var(--rk-accent);
  background: var(--rk-accent);
  color: var(--rk-on-accent);
}
.rk-listbox__empty {
  padding: 18px 10px;
  font-size: 0.875rem;
  color: var(--rk-muted);
  text-align: center;
}
.rk-listbox--disabled {
  opacity: 0.5;
  pointer-events: none;
}
</style>
