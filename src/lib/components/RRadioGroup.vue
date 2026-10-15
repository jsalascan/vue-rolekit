<script setup lang="ts">
import { useId } from 'vue'
import RIcon from './RIcon.vue'
import type { OptionValue, SelectOption } from '../types'

withDefaults(
  defineProps<{
    modelValue: OptionValue | null
    options: SelectOption[]
    label?: string
    /** `card`: cada opción es una tarjeta seleccionable. */
    variant?: 'default' | 'card'
    orientation?: 'vertical' | 'horizontal'
    disabled?: boolean
  }>(),
  { variant: 'default', orientation: 'vertical', disabled: false }
)

defineEmits<{ 'update:modelValue': [value: OptionValue] }>()

const name = useId()
</script>

<template>
  <fieldset
    class="rk-radio-group"
    :class="[`rk-radio-group--${variant}`, `rk-radio-group--${orientation}`]"
    :disabled="disabled"
  >
    <legend v-if="label" class="rk-field__label rk-radio-group__legend">{{ label }}</legend>
    <div class="rk-radio-group__items">
      <label
        v-for="opt in options"
        :key="opt.value"
        class="rk-radio"
        :class="{
          'rk-radio--checked': opt.value === modelValue,
          'rk-radio--disabled': disabled || opt.disabled,
        }"
      >
        <input
          type="radio"
          class="rk-radio__input"
          :name="name"
          :value="opt.value"
          :checked="opt.value === modelValue"
          :disabled="disabled || opt.disabled"
          @change="$emit('update:modelValue', opt.value)"
        />
        <span class="rk-radio__circle" aria-hidden="true" />
        <span v-if="opt.icon && variant === 'card'" class="rk-radio__icon">
          <RIcon :name="opt.icon" :size="18" />
        </span>
        <span class="rk-radio__text">
          <span class="rk-radio__label">{{ opt.label }}</span>
          <span v-if="opt.description" class="rk-radio__desc">{{ opt.description }}</span>
        </span>
      </label>
    </div>
  </fieldset>
</template>

<style scoped>
.rk-radio-group {
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;
  font-family: var(--rk-font-sans);
}
.rk-radio-group__legend {
  padding: 0;
  margin-bottom: 10px;
}
.rk-radio-group__items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.rk-radio-group--horizontal .rk-radio-group__items {
  flex-flow: row wrap;
  gap: 12px 24px;
}
.rk-radio-group--card .rk-radio-group__items {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 10px;
}
.rk-radio-group--card.rk-radio-group--vertical .rk-radio-group__items {
  grid-template-columns: 1fr;
}
.rk-radio {
  position: relative;
  display: inline-flex;
  align-items: flex-start;
  gap: 10px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.rk-radio--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.rk-radio__input {
  position: absolute;
  opacity: 0;
  width: 20px;
  height: 20px;
  margin: 0;
  pointer-events: none;
}
.rk-radio__circle {
  box-sizing: border-box;
  position: relative;
  width: 20px;
  height: 20px;
  margin-top: 1px;
  flex-shrink: 0;
  border: 1.5px solid color-mix(in srgb, var(--rk-muted) 70%, transparent);
  border-radius: 50%;
  background: var(--rk-surface);
  transition: border-color var(--rk-dur) var(--rk-ease), background-color var(--rk-dur) var(--rk-ease);
}
.rk-radio__circle::after {
  content: '';
  position: absolute;
  inset: 0;
  margin: auto;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--rk-on-accent);
  transform: scale(0);
  transition: transform 260ms var(--rk-ease);
}
.rk-radio--checked .rk-radio__circle {
  border-color: var(--rk-accent);
  background: var(--rk-accent);
}
.rk-radio--checked .rk-radio__circle::after {
  transform: scale(1);
}
.rk-radio:not(.rk-radio--disabled):not(.rk-radio--checked):hover .rk-radio__circle {
  border-color: var(--rk-fg);
}
.rk-radio__input:focus-visible ~ .rk-radio__circle {
  outline: 2px solid var(--rk-focus);
  outline-offset: 2px;
}
.rk-radio__text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.rk-radio__label {
  font-size: 0.9375rem;
  line-height: 1.4;
  color: var(--rk-fg);
}
.rk-radio__desc {
  font-size: 0.8125rem;
  line-height: 1.45;
  color: var(--rk-muted);
}

/* Variante tarjeta */
.rk-radio-group--card .rk-radio {
  display: flex;
  align-items: center;
  padding: 14px 16px;
  border: 1px solid var(--rk-rule);
  border-radius: var(--rk-radius);
  background: var(--rk-surface);
  box-shadow: var(--rk-shadow-sm);
  transition: border-color var(--rk-dur) var(--rk-ease), box-shadow var(--rk-dur) var(--rk-ease);
}
.rk-radio-group--card .rk-radio__text {
  flex: 1;
  order: 1;
}
.rk-radio-group--card .rk-radio__circle {
  order: 2;
  margin-top: 0;
}
.rk-radio-group--card .rk-radio__label {
  font-weight: 600;
}
.rk-radio-group--card .rk-radio__icon {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  border-radius: 10px;
  background: var(--rk-surface-2);
  color: var(--rk-fg);
  order: 0;
}
.rk-radio-group--card .rk-radio:not(.rk-radio--disabled):hover {
  border-color: color-mix(in srgb, var(--rk-muted) 55%, var(--rk-rule));
}
.rk-radio-group--card .rk-radio--checked,
.rk-radio-group--card .rk-radio--checked:hover {
  border-color: var(--rk-focus);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--rk-accent) 30%, transparent);
}
.rk-radio-group--card .rk-radio--checked .rk-radio__icon {
  background: var(--rk-accent);
  color: var(--rk-on-accent);
}
@media (prefers-reduced-motion: reduce) {
  .rk-radio__circle::after {
    transition: none;
  }
}
</style>
