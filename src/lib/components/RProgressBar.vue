<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    value?: number
    max?: number
    label?: string
    showValue?: boolean
    /** Sin valor conocido: barra que va y viene. */
    indeterminate?: boolean
    tone?: 'accent' | 'success' | 'warning' | 'danger' | 'neutral'
    size?: 'sm' | 'md' | 'lg'
    /** Divide la barra en tramos. */
    segments?: number
  }>(),
  { value: 0, max: 100, showValue: true, indeterminate: false, tone: 'accent', size: 'md' }
)

const percent = computed(() => Math.min(100, Math.max(0, (props.value / props.max) * 100)))
</script>

<template>
  <div class="rk-progress" :class="[`rk-progress--${tone}`, `rk-progress--${size}`]">
    <div v-if="label || (showValue && !indeterminate)" class="rk-progress__head">
      <span class="rk-progress__label">{{ label }}</span>
      <span v-if="showValue && !indeterminate" class="rk-progress__value">{{ Math.round(percent) }}%</span>
    </div>
    <div
      class="rk-progress__track"
      :class="{ 'rk-progress__track--indeterminate': indeterminate }"
      role="progressbar"
      :aria-label="label"
      :aria-valuenow="indeterminate ? undefined : value"
      aria-valuemin="0"
      :aria-valuemax="max"
    >
      <div class="rk-progress__fill" :style="indeterminate ? undefined : { transform: `scaleX(${percent / 100})` }" />
      <template v-if="segments && segments > 1">
        <span v-for="n in segments - 1" :key="n" class="rk-progress__gap" :style="{ left: `${(n / segments) * 100}%` }" />
      </template>
    </div>
  </div>
</template>

<style scoped>
.rk-progress {
  --_c: var(--rk-accent);
  --_h: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  font-family: var(--rk-font-sans);
}
.rk-progress--sm { --_h: 4px; }
.rk-progress--lg { --_h: 14px; }
.rk-progress--success { --_c: var(--rk-success); }
.rk-progress--warning { --_c: var(--rk-warning); }
.rk-progress--danger { --_c: var(--rk-danger); }
.rk-progress--neutral { --_c: var(--rk-fg); }
.rk-progress__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}
.rk-progress__label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--rk-fg);
}
.rk-progress__value {
  font-family: var(--rk-font-mono);
  font-size: 0.8125rem;
  color: var(--rk-muted);
  font-variant-numeric: tabular-nums;
}
.rk-progress__track {
  position: relative;
  height: var(--_h);
  overflow: hidden;
  border-radius: var(--rk-radius-pill);
  background: var(--rk-surface-3);
}
.rk-progress__fill {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--_c);
  transform-origin: left;
  transition: transform 600ms var(--rk-ease);
}
.rk-progress__track--indeterminate .rk-progress__fill {
  width: 40%;
  right: auto;
  animation: rk-progress-indeterminate 1.3s var(--rk-ease-in-out) infinite;
}
@keyframes rk-progress-indeterminate {
  from { transform: translateX(-110%); }
  to { transform: translateX(260%); }
}
.rk-progress__gap {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 3px;
  margin-left: -1.5px;
  background: var(--rk-surface);
}
@media (prefers-reduced-motion: reduce) {
  .rk-progress__fill { transition: none; }
  .rk-progress__track--indeterminate .rk-progress__fill { animation-duration: 3s; }
}
</style>
