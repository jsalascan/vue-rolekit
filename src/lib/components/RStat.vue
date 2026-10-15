<script setup lang="ts">
import { computed } from 'vue'
import RIcon from './RIcon.vue'
import type { IconName } from '../types'

const props = withDefaults(
  defineProps<{
    label: string
    value: string | number
    /** Variación en %, p. ej. 12.4 o -3. */
    delta?: number
    /** Si bajar es bueno (gastos, errores…). */
    invertDelta?: boolean
    caption?: string
    icon?: IconName
    /** Serie para la mini gráfica. */
    trend?: number[]
  }>(),
  { invertDelta: false }
)

const good = computed(() => (props.delta ?? 0) * (props.invertDelta ? -1 : 1) >= 0)

const path = computed(() => {
  const t = props.trend
  if (!t || t.length < 2) return ''
  const min = Math.min(...t)
  const max = Math.max(...t)
  const span = max - min || 1
  return t
    .map((v, i) => `${i ? 'L' : 'M'}${((i / (t.length - 1)) * 100).toFixed(2)},${(28 - ((v - min) / span) * 24).toFixed(2)}`)
    .join(' ')
})
</script>

<template>
  <div class="rk-stat">
    <div class="rk-stat__top">
      <span class="rk-stat__label">{{ label }}</span>
      <span v-if="icon" class="rk-stat__icon"><RIcon :name="icon" :size="16" /></span>
    </div>
    <div class="rk-stat__row">
      <span class="rk-stat__value">{{ value }}</span>
      <span v-if="delta !== undefined" class="rk-stat__delta" :class="good ? 'rk-stat__delta--good' : 'rk-stat__delta--bad'">
        <RIcon :name="delta >= 0 ? 'trending-up' : 'trending-down'" :size="14" :stroke-width="2.4" />
        {{ delta > 0 ? '+' : '' }}{{ delta }}%
      </span>
    </div>
    <svg v-if="path" class="rk-stat__spark" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
      <path :d="`${path} L100,30 L0,30 Z`" class="rk-stat__area" />
      <path :d="path" class="rk-stat__line" vector-effect="non-scaling-stroke" />
    </svg>
    <p v-if="caption" class="rk-stat__caption">{{ caption }}</p>
  </div>
</template>

<style scoped>
.rk-stat {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-family: var(--rk-font-sans);
  color: var(--rk-fg);
}
.rk-stat__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.rk-stat__label {
  font-family: var(--rk-font-mono);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--rk-muted);
}
.rk-stat__icon {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 9px;
  background: var(--rk-surface-2);
  color: var(--rk-muted);
}
.rk-stat__row {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 10px;
}
.rk-stat__value {
  font-family: var(--rk-font-display);
  font-size: 2.125rem;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.045em;
  font-variant-numeric: tabular-nums;
}
.rk-stat__delta {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 22px;
  padding: 0 7px;
  border-radius: var(--rk-radius-pill);
  font-size: 0.78rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.rk-stat__delta--good {
  color: var(--rk-success);
  background: color-mix(in srgb, var(--rk-success) 13%, transparent);
}
.rk-stat__delta--bad {
  color: var(--rk-danger);
  background: color-mix(in srgb, var(--rk-danger) 13%, transparent);
}
.rk-stat__spark {
  width: 100%;
  height: 36px;
  overflow: visible;
}
.rk-stat__line {
  fill: none;
  stroke: var(--rk-accent-ink);
  stroke-width: 2;
  stroke-linejoin: round;
  stroke-linecap: round;
}
.rk-stat__area {
  fill: color-mix(in srgb, var(--rk-accent) 22%, transparent);
}
.rk-stat__caption {
  margin: 0;
  font-size: 0.8125rem;
  color: var(--rk-muted);
}
</style>
