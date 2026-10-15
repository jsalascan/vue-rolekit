<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    /** text: varias líneas · circle · rect */
    variant?: 'text' | 'circle' | 'rect'
    width?: string | number
    height?: string | number
    /** Líneas en la variante text; la última sale más corta. */
    lines?: number
    animated?: boolean
  }>(),
  { variant: 'rect', lines: 3, animated: true }
)

const css = (v: string | number | undefined) => (typeof v === 'number' ? `${v}px` : v)
const style = computed(() => ({
  width: css(props.width ?? (props.variant === 'circle' ? 40 : '100%')),
  height: css(props.height ?? (props.variant === 'circle' ? props.width ?? 40 : props.variant === 'text' ? undefined : 16)),
}))
</script>

<template>
  <span v-if="variant === 'text'" class="rk-skeleton-text" :style="{ width: style.width }" aria-hidden="true">
    <span
      v-for="n in lines"
      :key="n"
      class="rk-skeleton rk-skeleton--line"
      :class="{ 'rk-skeleton--static': !animated }"
      :style="{ width: n === lines && lines > 1 ? '62%' : '100%' }"
    />
  </span>
  <span v-else class="rk-skeleton" :class="[`rk-skeleton--${variant}`, { 'rk-skeleton--static': !animated }]" :style="style" aria-hidden="true" />
</template>

<style scoped>
.rk-skeleton {
  display: block;
  border-radius: var(--rk-radius-sm);
  background: linear-gradient(
    100deg,
    var(--rk-surface-2) 30%,
    color-mix(in srgb, var(--rk-surface-3) 80%, var(--rk-surface)) 50%,
    var(--rk-surface-2) 70%
  );
  background-size: 200% 100%;
  animation: rk-shimmer 1.5s ease-in-out infinite;
}
.rk-skeleton--circle {
  flex-shrink: 0;
  border-radius: 50%;
}
.rk-skeleton--static {
  animation: none;
}
.rk-skeleton-text {
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.rk-skeleton--line {
  height: 11px;
  border-radius: var(--rk-radius-pill);
}
@media (prefers-reduced-motion: reduce) {
  .rk-skeleton { animation: none; }
}
</style>
