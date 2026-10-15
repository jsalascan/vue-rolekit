<script setup lang="ts">
import { computed } from 'vue'
import RIcon from './RIcon.vue'
import type { MeterItem } from '../types'

const props = withDefaults(
  defineProps<{
    items: MeterItem[]
    /** Total de la barra. Por defecto, la suma de los valores. */
    max?: number
    label?: string
    /** Texto del total a la derecha, p. ej. '72 de 128 GB'. */
    summary?: string
    size?: 'sm' | 'md' | 'lg'
    /** Leyenda debajo con porcentaje o valor. */
    legend?: 'percent' | 'value' | 'none'
    unit?: string
  }>(),
  { size: 'md', legend: 'percent', unit: '' }
)

const PALETTE = ['var(--rk-accent)', 'var(--rk-info)', 'var(--rk-warning)', 'var(--rk-success)', 'var(--rk-danger)', 'var(--rk-muted)']
const total = computed(() => props.max ?? props.items.reduce((a, b) => a + b.value, 0))
const segments = computed(() =>
  props.items.map((it, i) => ({
    ...it,
    color: it.color ?? PALETTE[i % PALETTE.length],
    pct: total.value ? (it.value / total.value) * 100 : 0,
  }))
)
const fmt = (n: number) => n.toLocaleString('es-ES', { maximumFractionDigits: 1 })
</script>

<template>
  <div class="rk-meter" :class="`rk-meter--${size}`">
    <div v-if="label || summary" class="rk-meter__head">
      <span class="rk-meter__label">{{ label }}</span>
      <span v-if="summary" class="rk-meter__summary">{{ summary }}</span>
    </div>
    <div
      class="rk-meter__bar"
      role="meter"
      :aria-label="label || 'Uso'"
      :aria-valuenow="items.reduce((a, b) => a + b.value, 0)"
      :aria-valuemin="0"
      :aria-valuemax="total"
    >
      <span
        v-for="(s, i) in segments"
        :key="s.label"
        class="rk-meter__seg"
        :style="{ width: `${s.pct}%`, background: s.color, '--_i': i }"
        :title="`${s.label}: ${fmt(s.value)}${unit}`"
      />
    </div>
    <ul v-if="legend !== 'none'" class="rk-meter__legend">
      <li v-for="s in segments" :key="s.label">
        <span class="rk-meter__swatch" :style="{ background: s.color }" />
        <RIcon v-if="s.icon" :name="s.icon" :size="14" class="rk-meter__icon" />
        <span>{{ s.label }}</span>
        <span class="rk-meter__num">{{ legend === 'percent' ? `${fmt(s.pct)} %` : `${fmt(s.value)}${unit}` }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.rk-meter {
  --_h: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-family: var(--rk-font-sans);
  color: var(--rk-fg);
}
.rk-meter--sm {
  --_h: 6px;
}
.rk-meter--lg {
  --_h: 16px;
}
.rk-meter__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}
.rk-meter__label {
  font-size: 0.9rem;
  font-weight: 600;
}
.rk-meter__summary {
  font-family: var(--rk-font-mono);
  font-size: 0.75rem;
  color: var(--rk-muted);
}
.rk-meter__bar {
  display: flex;
  gap: 3px;
  height: var(--_h);
  overflow: hidden;
  border-radius: var(--rk-radius-pill);
  background: var(--rk-surface-2);
}
.rk-meter__seg {
  flex-shrink: 0;
  height: 100%;
  border-radius: 2px;
  transform-origin: left;
  animation: rk-meter-grow 700ms var(--rk-ease) both;
  animation-delay: calc(var(--_i) * 90ms);
  transition: width 500ms var(--rk-ease);
}
.rk-meter__seg:first-child {
  border-radius: var(--rk-radius-pill) 2px 2px var(--rk-radius-pill);
}
.rk-meter__legend {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.82rem;
}
.rk-meter__legend li {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}
.rk-meter__swatch {
  width: 10px;
  height: 10px;
  border-radius: 3px;
}
.rk-meter__icon {
  color: var(--rk-muted);
}
.rk-meter__num {
  font-family: var(--rk-font-mono);
  font-size: 0.72rem;
  color: var(--rk-muted);
}
@keyframes rk-meter-grow {
  from {
    transform: scaleX(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .rk-meter__seg {
    animation: none;
  }
}
</style>
