<script setup lang="ts">
import RIcon from './RIcon.vue'
import type { IconName, Tone } from '../types'

withDefaults(
  defineProps<{
    tone?: Tone
    /** soft: fondo tintado · solid: relleno · outline: solo borde */
    variant?: 'soft' | 'solid' | 'outline'
    size?: 'sm' | 'md'
    /** Punto de estado delante del texto. */
    dot?: boolean
    /** El punto late (en vivo, procesando…). */
    pulse?: boolean
    icon?: IconName
  }>(),
  { tone: 'neutral', variant: 'soft', size: 'md', dot: false, pulse: false }
)
</script>

<template>
  <span class="rk-badge" :class="[`rk-badge--${tone}`, `rk-badge--${variant}`, `rk-badge--${size}`]">
    <span v-if="dot" class="rk-badge__dot" :class="{ 'rk-badge__dot--pulse': pulse }" aria-hidden="true" />
    <RIcon v-if="icon" :name="icon" :size="size === 'sm' ? 11 : 13" :stroke-width="2.4" />
    <slot />
  </span>
</template>

<style scoped>
.rk-badge {
  --_c: var(--rk-muted);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 9px;
  border: 1px solid transparent;
  border-radius: var(--rk-radius-pill);
  font-family: var(--rk-font-sans);
  font-size: 0.78rem;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  vertical-align: middle;
}
.rk-badge--sm {
  height: 20px;
  padding: 0 7px;
  gap: 5px;
  font-size: 0.7rem;
}
.rk-badge--neutral { --_c: var(--rk-fg); }
.rk-badge--accent { --_c: var(--rk-accent-ink); }
.rk-badge--info { --_c: var(--rk-info); }
.rk-badge--success { --_c: var(--rk-success); }
.rk-badge--warning { --_c: var(--rk-warning); }
.rk-badge--danger { --_c: var(--rk-danger); }

.rk-badge--soft {
  background: color-mix(in srgb, var(--_c) 12%, var(--rk-surface));
  color: var(--_c);
}
.rk-badge--neutral.rk-badge--soft {
  background: var(--rk-surface-2);
}
.rk-badge--accent.rk-badge--soft {
  background: color-mix(in srgb, var(--rk-accent) 30%, var(--rk-surface));
}
.rk-badge--outline {
  border-color: color-mix(in srgb, var(--_c) 40%, transparent);
  color: var(--_c);
}
.rk-badge--solid {
  background: var(--_c);
  color: var(--rk-surface);
}
.rk-badge--accent.rk-badge--solid {
  background: var(--rk-accent);
  color: var(--rk-on-accent);
}
.rk-badge__dot {
  position: relative;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
.rk-badge__dot--pulse::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: currentColor;
  animation: rk-badge-pulse 1.6s var(--rk-ease) infinite;
}
@keyframes rk-badge-pulse {
  from { transform: scale(1); opacity: 0.7; }
  to { transform: scale(3); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .rk-badge__dot--pulse::after { animation: none; }
}
</style>
