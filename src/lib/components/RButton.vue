<script setup lang="ts">
import { computed } from 'vue'
import RIcon from './RIcon.vue'
import type { IconName } from '../icons'

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'link'
    size?: 'sm' | 'md' | 'lg'
    icon?: IconName
    iconRight?: IconName
    /** Botón solo con icono: cuadrado. Pon `aria-label`. */
    iconOnly?: boolean
    loading?: boolean
    disabled?: boolean
    block?: boolean
    /** pill (por defecto, como el portfolio) o rounded (esquinas de 12px). */
    shape?: 'pill' | 'rounded'
    /** Con href se pinta un <a>. */
    href?: string
    type?: 'button' | 'submit' | 'reset'
  }>(),
  {
    variant: 'primary',
    size: 'md',
    loading: false,
    disabled: false,
    block: false,
    shape: 'pill',
    iconOnly: false,
    type: 'button',
  }
)

const iconSize = computed(() => ({ sm: 15, md: 17, lg: 19 })[props.size])
const inactive = computed(() => props.disabled || props.loading)
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href && !inactive ? href : undefined"
    :type="href ? undefined : type"
    :disabled="href ? undefined : inactive"
    :aria-disabled="href && inactive ? 'true' : undefined"
    :aria-busy="loading || undefined"
    class="rk-btn"
    :class="[
      `rk-btn--${variant}`,
      `rk-btn--${size}`,
      { 'rk-btn--block': block, 'rk-btn--rounded': shape === 'rounded', 'rk-btn--icon': iconOnly, 'rk-btn--loading': loading },
    ]"
  >
    <span v-if="loading" class="rk-btn__spinner" aria-hidden="true" />
    <span class="rk-btn__content">
      <RIcon v-if="icon" :name="icon" :size="iconSize" />
      <slot name="icon" />
      <span v-if="$slots.default" class="rk-btn__label"><slot /></span>
      <RIcon v-if="iconRight" :name="iconRight" :size="iconSize" class="rk-btn__icon-right" />
      <slot name="iconRight" />
    </span>
  </component>
</template>

<style scoped>
.rk-btn {
  --_h: var(--rk-h-md);
  --_px: 16px;
  --_fs: 0.9375rem;
  --_bg: var(--rk-accent);
  --_fg: var(--rk-on-accent);
  --_bd: transparent;
  --_hover: color-mix(in srgb, var(--rk-accent) 86%, #fff);
  position: relative;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: var(--_h);
  padding: 0 var(--_px);
  border: 1px solid var(--_bd);
  border-radius: var(--rk-radius-pill);
  background: var(--_bg);
  color: var(--_fg);
  font-family: var(--rk-font-sans);
  font-size: var(--_fs);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.005em;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition:
    background-color var(--rk-dur) var(--rk-ease),
    border-color var(--rk-dur) var(--rk-ease),
    color var(--rk-dur) var(--rk-ease),
    box-shadow var(--rk-dur) var(--rk-ease),
    transform 120ms var(--rk-ease);
}
.rk-btn:not(:disabled):not([aria-disabled='true']):hover {
  background: var(--_hover);
}
.rk-btn:not(:disabled):not([aria-disabled='true']):active {
  transform: scale(0.97);
}
.rk-btn:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: 2px;
}
.rk-btn:disabled,
.rk-btn[aria-disabled='true'] {
  opacity: 0.5;
  cursor: not-allowed;
}
.rk-btn--loading:disabled {
  opacity: 1;
  cursor: progress;
}

.rk-btn__content {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: opacity var(--rk-dur) var(--rk-ease);
}
.rk-btn--loading .rk-btn__content {
  opacity: 0;
}
.rk-btn__label {
  display: inline-flex;
  align-items: center;
}
.rk-btn__spinner {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 1.1em;
  height: 1.1em;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: rk-spin 0.7s linear infinite;
}

/* Tamaños */
.rk-btn--sm {
  --_h: var(--rk-h-sm);
  --_px: 12px;
  --_fs: 0.8125rem;
}
.rk-btn--sm .rk-btn__content {
  gap: 6px;
}
.rk-btn--lg {
  --_h: var(--rk-h-lg);
  --_px: 22px;
  --_fs: 1rem;
}
.rk-btn--icon {
  width: var(--_h);
  padding: 0;
}
.rk-btn--block {
  display: flex;
  width: 100%;
}
.rk-btn--rounded {
  border-radius: var(--rk-radius);
}
.rk-btn--rounded.rk-btn--sm {
  border-radius: var(--rk-radius-sm);
}

/* Variantes */
.rk-btn--primary {
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 0.35),
    0 1px 2px rgb(14 15 19 / 0.12);
}
.rk-btn--secondary {
  --_bg: var(--rk-surface-2);
  --_fg: var(--rk-fg);
  --_hover: var(--rk-surface-3);
}
.rk-btn--outline {
  --_bg: var(--rk-surface);
  --_fg: var(--rk-fg);
  --_bd: var(--rk-rule);
  --_hover: var(--rk-surface-2);
  box-shadow: var(--rk-shadow-sm);
}
.rk-btn--ghost {
  --_bg: transparent;
  --_fg: var(--rk-fg);
  --_hover: var(--rk-surface-2);
}
.rk-btn--danger {
  --_bg: var(--rk-danger);
  --_fg: var(--rk-on-danger);
  --_hover: color-mix(in srgb, var(--rk-danger) 88%, var(--rk-fg));
}
.rk-btn--link {
  --_bg: transparent;
  --_fg: var(--rk-accent-ink);
  --_hover: transparent;
  --_px: 2px;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.25em;
}
.rk-btn--link:not(:disabled):hover {
  text-decoration-thickness: 2px;
}
.rk-btn--link:active {
  transform: none !important;
}

@media (prefers-reduced-motion: reduce) {
  .rk-btn {
    transition: none;
  }
  .rk-btn:active {
    transform: none !important;
  }
  .rk-btn__spinner {
    animation-duration: 1.6s;
  }
}
</style>
