<script setup lang="ts">
import RIcon from './RIcon.vue'
import type { IconName } from '../types'

withDefaults(
  defineProps<{
    icon?: IconName
    /** Botón × para quitar la etiqueta: emite `remove`. */
    removable?: boolean
    /** Etiqueta pulsable y marcable (filtros): usa v-model:selected. */
    selectable?: boolean
    selected?: boolean
    size?: 'sm' | 'md'
    disabled?: boolean
  }>(),
  { removable: false, selectable: false, selected: false, size: 'md', disabled: false }
)

const emit = defineEmits<{ remove: []; 'update:selected': [value: boolean] }>()
</script>

<template>
  <component
    :is="selectable ? 'button' : 'span'"
    :type="selectable ? 'button' : undefined"
    class="rk-tag"
    :class="[`rk-tag--${size}`, { 'rk-tag--selectable': selectable, 'rk-tag--selected': selected, 'rk-tag--disabled': disabled }]"
    :aria-pressed="selectable ? selected : undefined"
    :disabled="selectable ? disabled : undefined"
    @click="selectable && !disabled && emit('update:selected', !selected)"
  >
    <RIcon v-if="selectable && selected" name="check" :size="13" :stroke-width="2.6" class="rk-tag__check" />
    <RIcon v-else-if="icon" :name="icon" :size="13" />
    <slot />
    <button
      v-if="removable && !selectable"
      type="button"
      class="rk-tag__remove"
      aria-label="Quitar"
      :disabled="disabled"
      @click.stop="emit('remove')"
    >
      <RIcon name="x" :size="12" :stroke-width="2.6" />
    </button>
  </component>
</template>

<style scoped>
.rk-tag {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 11px;
  border: 1px solid var(--rk-rule);
  border-radius: var(--rk-radius-sm);
  background: var(--rk-surface);
  color: var(--rk-fg);
  font-family: var(--rk-font-sans);
  font-size: 0.8125rem;
  font-weight: 500;
  white-space: nowrap;
  transition:
    background-color var(--rk-dur) var(--rk-ease),
    border-color var(--rk-dur) var(--rk-ease),
    color var(--rk-dur) var(--rk-ease),
    transform 120ms var(--rk-ease);
}
.rk-tag--sm {
  height: 24px;
  padding: 0 8px;
  font-size: 0.75rem;
}
.rk-tag:has(.rk-tag__remove) {
  padding-right: 4px;
}
.rk-tag--selectable {
  cursor: pointer;
}
.rk-tag--selectable:hover:not(:disabled) {
  border-color: color-mix(in srgb, var(--rk-muted) 55%, var(--rk-rule));
}
.rk-tag--selectable:active:not(:disabled) {
  transform: scale(0.96);
}
.rk-tag--selectable:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: 2px;
}
.rk-tag--selected,
.rk-tag--selected:hover:not(:disabled) {
  border-color: var(--rk-accent);
  background: var(--rk-accent);
  color: var(--rk-on-accent);
  font-weight: 600;
}
/* El peso visual del check cae abajo: se sube un poco para que case con el texto. */
.rk-tag__check {
  transform: translateY(-0.5px);
  animation: rk-tag-check 240ms var(--rk-ease);
}
@keyframes rk-tag-check {
  from {
    opacity: 0;
    transform: scale(0.4) translateY(-0.5px);
  }
}
.rk-tag--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.rk-tag__remove {
  display: inline-grid;
  place-items: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--rk-muted);
  cursor: pointer;
}
.rk-tag__remove:hover {
  background: var(--rk-surface-2);
  color: var(--rk-danger);
}
.rk-tag__remove:focus-visible {
  outline: 2px solid var(--rk-focus);
}
</style>
