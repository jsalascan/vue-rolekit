<script setup lang="ts">
withDefaults(
  defineProps<{
    modelValue: boolean
    label?: string
    description?: string
    disabled?: boolean
    size?: 'sm' | 'md' | 'lg'
    /** Etiqueta a la izquierda y el interruptor a la derecha, a todo el ancho. */
    labelLeft?: boolean
  }>(),
  { disabled: false, size: 'md', labelLeft: false }
)

defineEmits<{ 'update:modelValue': [value: boolean] }>()
</script>

<template>
  <label
    class="rk-switch"
    :class="[`rk-switch--${size}`, { 'rk-switch--disabled': disabled, 'rk-switch--left': labelLeft }]"
  >
    <input
      type="checkbox"
      role="switch"
      class="rk-switch__input"
      :checked="modelValue"
      :disabled="disabled"
      :aria-checked="modelValue"
      @change="$emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
    />
    <span class="rk-switch__track" :class="{ 'rk-switch__track--on': modelValue }" aria-hidden="true">
      <span class="rk-switch__thumb" />
    </span>
    <span v-if="label || description || $slots.default" class="rk-switch__text">
      <span class="rk-switch__label"><slot>{{ label }}</slot></span>
      <span v-if="description" class="rk-switch__desc">{{ description }}</span>
    </span>
  </label>
</template>

<style scoped>
.rk-switch {
  --_w: 40px;
  --_h: 24px;
  --_p: 3px;
  position: relative;
  display: inline-flex;
  align-items: flex-start;
  gap: 12px;
  cursor: pointer;
  font-family: var(--rk-font-sans);
  -webkit-tap-highlight-color: transparent;
}
.rk-switch--sm {
  --_w: 32px;
  --_h: 18px;
  --_p: 2px;
}
.rk-switch--lg {
  --_w: 52px;
  --_h: 30px;
  --_p: 3px;
}
.rk-switch--left {
  display: flex;
  flex-direction: row-reverse;
  justify-content: space-between;
}
.rk-switch--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.rk-switch__input {
  position: absolute;
  opacity: 0;
  width: var(--_w);
  height: var(--_h);
  margin: 0;
  pointer-events: none;
}
.rk-switch__track {
  position: relative;
  box-sizing: border-box;
  width: var(--_w);
  height: var(--_h);
  flex-shrink: 0;
  border-radius: var(--rk-radius-pill);
  background: var(--rk-surface-3);
  box-shadow: inset 0 1px 2px rgb(0 0 0 / 0.12);
  transition: background-color var(--rk-dur-slow) var(--rk-ease);
}
.rk-switch__track--on {
  background: var(--rk-accent);
}
.rk-switch__thumb {
  position: absolute;
  top: var(--_p);
  left: var(--_p);
  width: calc(var(--_h) - var(--_p) * 2);
  height: calc(var(--_h) - var(--_p) * 2);
  border-radius: var(--rk-radius-pill);
  background: #fff;
  box-shadow:
    0 1px 3px rgb(14 15 19 / 0.25),
    0 0 0 0.5px rgb(14 15 19 / 0.06);
  transition:
    transform var(--rk-dur-slow) var(--rk-ease),
    width 160ms var(--rk-ease);
}
.rk-switch__track--on .rk-switch__thumb {
  background: var(--rk-on-accent);
  transform: translateX(calc(var(--_w) - var(--_h)));
}
/* Al pulsar, el pulgar se estira un poco hacia donde va a ir. */
.rk-switch:not(.rk-switch--disabled):active .rk-switch__thumb {
  width: calc(var(--_h) - var(--_p) * 2 + 5px);
}
.rk-switch:not(.rk-switch--disabled):active .rk-switch__track--on .rk-switch__thumb {
  transform: translateX(calc(var(--_w) - var(--_h) - 5px));
}
.rk-switch__input:focus-visible + .rk-switch__track {
  outline: 2px solid var(--rk-focus);
  outline-offset: 2px;
}
.rk-switch__text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-top: calc((var(--_h) - 1.4em) / 2);
}
.rk-switch__label {
  font-size: 0.9375rem;
  line-height: 1.4;
  color: var(--rk-fg);
}
.rk-switch__desc {
  font-size: 0.8125rem;
  line-height: 1.45;
  color: var(--rk-muted);
}
@media (prefers-reduced-motion: reduce) {
  .rk-switch__track,
  .rk-switch__thumb {
    transition: none;
  }
}
</style>
