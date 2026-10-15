<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    size?: 'sm' | 'md' | 'lg' | number
    /** ring: anillo · dots: tres puntos · bars: barras */
    variant?: 'ring' | 'dots' | 'bars'
    label?: string
  }>(),
  { size: 'md', variant: 'ring', label: 'Cargando' }
)

const px = computed(() => (typeof props.size === 'number' ? props.size : { sm: 16, md: 24, lg: 36 }[props.size]))
</script>

<template>
  <span class="rk-spinner" :class="`rk-spinner--${variant}`" :style="{ '--_s': `${px}px` }" role="status" :aria-label="label">
    <svg v-if="variant === 'ring'" viewBox="0 0 24 24" class="rk-spinner__ring" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" class="rk-spinner__track" />
      <circle cx="12" cy="12" r="9.5" class="rk-spinner__arc" pathLength="100" />
    </svg>
    <template v-else>
      <i v-for="n in 3" :key="n" aria-hidden="true" />
    </template>
  </span>
</template>

<style scoped>
.rk-spinner {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: calc(var(--_s) * 0.14);
  width: var(--_s);
  height: var(--_s);
  color: var(--rk-accent-ink);
  vertical-align: middle;
}
.rk-spinner__ring {
  width: 100%;
  height: 100%;
  animation: rk-spin 0.9s linear infinite;
}
.rk-spinner__track {
  fill: none;
  stroke: currentColor;
  stroke-width: 3;
  opacity: 0.18;
}
.rk-spinner__arc {
  fill: none;
  stroke: currentColor;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-dasharray: 30 100;
  animation: rk-spinner-arc 1.4s var(--rk-ease-in-out) infinite;
}
@keyframes rk-spinner-arc {
  0% { stroke-dasharray: 8 100; stroke-dashoffset: 0; }
  50% { stroke-dasharray: 55 100; stroke-dashoffset: -20; }
  100% { stroke-dasharray: 8 100; stroke-dashoffset: -100; }
}
.rk-spinner--dots i {
  width: 22%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: currentColor;
  animation: rk-spinner-dot 1s var(--rk-ease-in-out) infinite;
}
.rk-spinner--bars i {
  width: 18%;
  height: 70%;
  border-radius: 3px;
  background: currentColor;
  animation: rk-spinner-bar 0.9s var(--rk-ease-in-out) infinite;
}
.rk-spinner i:nth-child(2) { animation-delay: 0.15s; }
.rk-spinner i:nth-child(3) { animation-delay: 0.3s; }
@keyframes rk-spinner-dot {
  0%, 100% { transform: translateY(0); opacity: 0.35; }
  40% { transform: translateY(-45%); opacity: 1; }
}
@keyframes rk-spinner-bar {
  0%, 100% { transform: scaleY(0.4); opacity: 0.4; }
  40% { transform: scaleY(1); opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .rk-spinner__ring { animation-duration: 2.4s; }
  .rk-spinner__arc, .rk-spinner i { animation: none; }
}
</style>
