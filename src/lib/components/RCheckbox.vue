<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'

const props = withDefaults(
  defineProps<{
    modelValue: boolean
    label?: string
    description?: string
    /** Estado mixto (p. ej. «seleccionar todo» con parte marcada). */
    indeterminate?: boolean
    disabled?: boolean
    size?: 'sm' | 'md'
    ariaLabel?: string
  }>(),
  { indeterminate: false, disabled: false, size: 'md' }
)

defineEmits<{ 'update:modelValue': [value: boolean] }>()

const input = ref<HTMLInputElement | null>(null)
const sync = () => {
  if (input.value) input.value.indeterminate = props.indeterminate
}
onMounted(sync)
watch(() => props.indeterminate, sync)
</script>

<template>
  <label
    class="rk-checkbox"
    :class="[`rk-checkbox--${size}`, { 'rk-checkbox--disabled': disabled }]"
  >
    <input
      ref="input"
      type="checkbox"
      class="rk-checkbox__input"
      :checked="modelValue"
      :disabled="disabled"
      :aria-label="ariaLabel"
      :aria-checked="indeterminate ? 'mixed' : undefined"
      @change="$emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
    />
    <span
      class="rk-checkbox__box"
      :class="{ 'rk-checkbox__box--on': modelValue || indeterminate }"
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
        <path v-if="indeterminate" class="rk-checkbox__mark" d="M6 12h12" pathLength="1" />
        <path v-else class="rk-checkbox__mark" d="M6 12.2l3.8 3.8L18 8" pathLength="1" />
      </svg>
    </span>
    <span v-if="label || description || $slots.default" class="rk-checkbox__text">
      <span class="rk-checkbox__label"><slot>{{ label }}</slot></span>
      <span v-if="description" class="rk-checkbox__desc">{{ description }}</span>
    </span>
  </label>
</template>

<style scoped>
.rk-checkbox {
  --_s: 20px;
  position: relative;
  display: inline-flex;
  align-items: flex-start;
  gap: 10px;
  cursor: pointer;
  font-family: var(--rk-font-sans);
  -webkit-tap-highlight-color: transparent;
}
.rk-checkbox--sm {
  --_s: 16px;
}
.rk-checkbox--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.rk-checkbox__input {
  position: absolute;
  opacity: 0;
  width: var(--_s);
  height: var(--_s);
  margin: 0;
  pointer-events: none;
}
.rk-checkbox__box {
  box-sizing: border-box;
  display: grid;
  place-items: center;
  width: var(--_s);
  height: var(--_s);
  flex-shrink: 0;
  /* Borde con sombra interior: el hueco queda en píxeles enteros y el check, centrado. */
  box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--rk-muted) 70%, transparent);
  border-radius: 6px;
  background: var(--rk-surface);
  color: var(--rk-on-accent);
  transition:
    box-shadow var(--rk-dur) var(--rk-ease),
    background-color var(--rk-dur) var(--rk-ease),
    transform 120ms var(--rk-ease);
}
.rk-checkbox:has(.rk-checkbox__text) .rk-checkbox__box {
  /* Con texto: centra la casilla con la primera línea. */
  margin-top: 1px;
}
.rk-checkbox__box svg {
  display: block;
  width: 14px;
  height: 14px;
}
.rk-checkbox--sm .rk-checkbox__box svg {
  width: 12px;
  height: 12px;
}
.rk-checkbox__mark {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 220ms var(--rk-ease) 40ms;
}
.rk-checkbox__box--on {
  background: var(--rk-accent);
  box-shadow: inset 0 0 0 1.5px var(--rk-accent);
}
.rk-checkbox__box--on .rk-checkbox__mark {
  stroke-dashoffset: 0;
}
.rk-checkbox:not(.rk-checkbox--disabled):hover .rk-checkbox__box:not(.rk-checkbox__box--on) {
  box-shadow: inset 0 0 0 1.5px var(--rk-fg);
}
.rk-checkbox:not(.rk-checkbox--disabled):active .rk-checkbox__box {
  transform: scale(0.9);
}
.rk-checkbox__input:focus-visible + .rk-checkbox__box {
  outline: 2px solid var(--rk-focus);
  outline-offset: 2px;
}
.rk-checkbox__text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.rk-checkbox__label {
  font-size: 0.9375rem;
  line-height: 1.4;
  color: var(--rk-fg);
}
.rk-checkbox--sm .rk-checkbox__label {
  font-size: 0.875rem;
  line-height: 1.2;
}
.rk-checkbox__desc {
  font-size: 0.8125rem;
  line-height: 1.45;
  color: var(--rk-muted);
}
@media (prefers-reduced-motion: reduce) {
  .rk-checkbox__mark {
    transition: none;
  }
}
</style>
