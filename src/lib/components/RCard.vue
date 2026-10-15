<script setup lang="ts">
import RIcon from './RIcon.vue'
import type { IconName } from '../types'

withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    icon?: IconName
    /** default: superficie · outline: solo borde · accent: relleno lima · inverse: contraste */
    variant?: 'default' | 'outline' | 'accent' | 'inverse'
    padding?: 'none' | 'sm' | 'md' | 'lg'
    /** Se levanta al pasar el ratón. Con href se pinta como enlace. */
    interactive?: boolean
    href?: string
  }>(),
  { variant: 'default', padding: 'md', interactive: false }
)
</script>

<template>
  <component
    :is="href ? 'a' : 'div'"
    :href="href"
    class="rk-card"
    :class="[`rk-card--${variant}`, `rk-card--p-${padding}`, { 'rk-card--interactive': interactive || href }]"
  >
    <div v-if="$slots.media" class="rk-card__media"><slot name="media" /></div>
    <span v-if="interactive || href" class="rk-card__go" aria-hidden="true"><RIcon name="arrow-up-right" :size="18" /></span>
    <header v-if="title || icon || $slots.header || $slots.actions" class="rk-card__header">
      <span v-if="icon" class="rk-card__icon"><RIcon :name="icon" :size="19" /></span>
      <div class="rk-card__heading">
        <slot name="header">
          <h3 v-if="title" class="rk-card__title">{{ title }}</h3>
          <p v-if="subtitle" class="rk-card__subtitle">{{ subtitle }}</p>
        </slot>
      </div>
      <div v-if="$slots.actions" class="rk-card__actions"><slot name="actions" /></div>
    </header>
    <div v-if="$slots.default" class="rk-card__body"><slot /></div>
    <footer v-if="$slots.footer" class="rk-card__footer"><slot name="footer" /></footer>
  </component>
</template>

<style scoped>
.rk-card {
  --_p: 20px;
  position: relative;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: var(--_p);
  border: 1px solid var(--rk-rule);
  border-radius: var(--rk-radius-lg);
  background: var(--rk-surface);
  background-clip: padding-box;
  color: var(--rk-fg);
  font-family: var(--rk-font-sans);
  text-decoration: none;
  box-shadow: var(--rk-shadow-sm);
  transition:
    transform 240ms var(--rk-ease),
    box-shadow 240ms var(--rk-ease),
    border-color 240ms var(--rk-ease);
}
.rk-card--p-none { --_p: 0px; }
.rk-card--p-sm { --_p: 14px; }
.rk-card--p-lg { --_p: 28px; }
.rk-card--outline {
  background: transparent;
  box-shadow: none;
}
.rk-card--accent {
  border-color: transparent;
  background: var(--rk-accent);
  color: var(--rk-on-accent);
  --rk-muted: color-mix(in srgb, var(--rk-on-accent) 70%, transparent);
}
.rk-card--inverse {
  border-color: transparent;
  background: var(--rk-fg);
  color: var(--rk-bg);
  --rk-muted: color-mix(in srgb, var(--rk-bg) 65%, transparent);
}
.rk-card--interactive {
  cursor: pointer;
}
.rk-card--interactive:hover {
  border-color: color-mix(in srgb, var(--rk-accent) 55%, var(--rk-rule));
}
/* Flecha de destino: gira hacia el enlace y se vuelve chip lima al pasar. */
.rk-card__go {
  position: absolute;
  top: calc(var(--_p) - 4px);
  right: calc(var(--_p) - 4px);
  z-index: 1;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 11px;
  background: var(--rk-surface-2);
  color: var(--rk-muted);
  transition:
    background-color 240ms var(--rk-ease),
    color 240ms var(--rk-ease),
    transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
}
.rk-card__go :deep(svg) {
  display: block;
}
.rk-card--interactive:hover .rk-card__go {
  background: var(--rk-accent);
  color: var(--rk-on-accent);
  transform: rotate(45deg);
}
.rk-card--accent .rk-card__go,
.rk-card--accent.rk-card--interactive:hover .rk-card__go {
  background: var(--rk-on-accent);
  color: var(--rk-accent);
}
.rk-card--accent.rk-card--interactive:hover {
  border-color: transparent;
}
.rk-card--interactive:has(.rk-card__go) .rk-card__header {
  padding-right: 40px;
}
@media (prefers-reduced-motion: reduce) {
  .rk-card__go {
    transition: none;
  }
}
.rk-card--interactive:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: 3px;
}
.rk-card__media {
  margin: calc(var(--_p) * -1) calc(var(--_p) * -1) 0;
  overflow: hidden;
  border-radius: calc(var(--rk-radius-lg) - 1px) calc(var(--rk-radius-lg) - 1px) 0 0;
}
.rk-card__media :deep(img) {
  display: block;
  width: 100%;
  height: auto;
}
.rk-card__header {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}
.rk-card__icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 12px;
  background: var(--rk-surface-2);
}
.rk-card--accent .rk-card__icon {
  background: rgb(14 15 19 / 0.1);
}
.rk-card--inverse .rk-card__icon {
  background: color-mix(in srgb, var(--rk-bg) 14%, transparent);
}
.rk-card__heading {
  flex: 1;
  min-width: 0;
}
.rk-card__title {
  margin: 0;
  font-size: 1.0625rem;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.01em;
}
.rk-card__subtitle {
  margin: 3px 0 0;
  font-size: 0.875rem;
  color: var(--rk-muted);
}
.rk-card__actions {
  display: flex;
  gap: 6px;
  margin: -4px -6px 0 0;
}
.rk-card__body {
  /* Los bloques del cuerpo respiran solos, sin márgenes sueltos en cada hijo. */
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 0.9375rem;
  line-height: 1.6;
}
.rk-card__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  margin: 4px calc(var(--_p) * -1) calc(var(--_p) * -1);
  padding: 12px var(--_p);
  border-top: 1px solid var(--rk-rule);
}
.rk-card--accent .rk-card__footer,
.rk-card--inverse .rk-card__footer {
  border-top-color: color-mix(in srgb, currentColor 14%, transparent);
}
@media (prefers-reduced-motion: reduce) {
  .rk-card--interactive:hover {
    transform: none;
  }
}
</style>
