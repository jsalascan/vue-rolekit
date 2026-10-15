<script setup lang="ts">
import RIcon from './RIcon.vue'
import type { TimelineItem } from '../types'

withDefaults(
  defineProps<{
    items: TimelineItem[]
    /** left: todo a la derecha de la línea · alternate: a ambos lados. */
    align?: 'left' | 'alternate'
    /** Fecha en una columna aparte a la izquierda. */
    dateColumn?: boolean
  }>(),
  { align: 'left', dateColumn: false }
)
</script>

<template>
  <ol class="rk-timeline" :class="[`rk-timeline--${align}`, { 'rk-timeline--dates': dateColumn }]">
    <li
      v-for="(it, i) in items"
      :key="i"
      class="rk-timeline__item"
      :class="[`rk-timeline__item--${it.tone || 'neutral'}`, { 'rk-timeline__item--pending': it.pending }]"
      :style="{ '--_i': i }"
    >
      <time v-if="dateColumn && it.date" class="rk-timeline__date-col">{{ it.date }}</time>
      <span class="rk-timeline__rail" aria-hidden="true">
        <span class="rk-timeline__dot">
          <RIcon v-if="it.icon" :name="it.icon" :size="13" :stroke-width="2.4" />
        </span>
      </span>
      <div class="rk-timeline__body">
        <slot name="item" :item="it" :index="i">
          <div class="rk-timeline__head">
            <strong class="rk-timeline__title">{{ it.title }}</strong>
            <time v-if="!dateColumn && it.date" class="rk-timeline__date">{{ it.date }}</time>
          </div>
          <p v-if="it.description" class="rk-timeline__desc">{{ it.description }}</p>
          <slot name="extra" :item="it" :index="i" />
        </slot>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.rk-timeline {
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: var(--rk-font-sans);
  color: var(--rk-fg);
}
.rk-timeline__item {
  position: relative;
  display: grid;
  grid-template-columns: 28px 1fr;
  gap: 14px;
  animation: rk-tl-in 420ms var(--rk-ease) both;
  animation-delay: calc(var(--_i) * 70ms);
}
.rk-timeline--dates .rk-timeline__item {
  grid-template-columns: 96px 28px 1fr;
}
.rk-timeline__date-col {
  padding-top: 4px;
  font-family: var(--rk-font-mono);
  font-size: 0.75rem;
  color: var(--rk-muted);
  text-align: right;
}
.rk-timeline__rail {
  position: relative;
  display: flex;
  justify-content: center;
}
.rk-timeline__rail::after {
  content: '';
  position: absolute;
  top: 30px;
  bottom: 2px;
  width: 2px;
  border-radius: 2px;
  background: var(--rk-rule);
}
.rk-timeline__item:last-child .rk-timeline__rail::after {
  display: none;
}
.rk-timeline__dot {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--rk-surface-2);
  color: var(--rk-muted);
}
.rk-timeline__dot:empty::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
}
.rk-timeline__item--accent .rk-timeline__dot {
  background: var(--rk-accent);
  color: var(--rk-on-accent);
}
.rk-timeline__item--success .rk-timeline__dot {
  background: color-mix(in srgb, var(--rk-success) 18%, var(--rk-surface));
  color: var(--rk-success);
}
.rk-timeline__item--warning .rk-timeline__dot {
  background: color-mix(in srgb, var(--rk-warning) 18%, var(--rk-surface));
  color: var(--rk-warning);
}
.rk-timeline__item--danger .rk-timeline__dot {
  background: color-mix(in srgb, var(--rk-danger) 18%, var(--rk-surface));
  color: var(--rk-danger);
}
.rk-timeline__item--info .rk-timeline__dot {
  background: color-mix(in srgb, var(--rk-info) 18%, var(--rk-surface));
  color: var(--rk-info);
}
.rk-timeline__item--pending .rk-timeline__dot {
  background: transparent;
  box-shadow: inset 0 0 0 2px var(--rk-rule);
}
.rk-timeline__item--pending .rk-timeline__rail::after {
  background: repeating-linear-gradient(to bottom, var(--rk-rule) 0 4px, transparent 4px 8px);
}
.rk-timeline__item--pending .rk-timeline__title {
  color: var(--rk-muted);
}
.rk-timeline__body {
  min-width: 0;
  padding: 2px 0 26px;
}
.rk-timeline__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 10px;
}
.rk-timeline__title {
  font-size: 0.95rem;
  font-weight: 600;
}
.rk-timeline__date {
  font-family: var(--rk-font-mono);
  font-size: 0.72rem;
  color: var(--rk-muted);
}
.rk-timeline__desc {
  margin: 4px 0 0;
  font-size: 0.875rem;
  line-height: 1.55;
  color: var(--rk-muted);
}

/* Alterna a ambos lados en pantallas anchas. */
@media (min-width: 640px) {
  .rk-timeline--alternate .rk-timeline__item {
    grid-template-columns: 1fr 28px 1fr;
  }
  .rk-timeline--alternate .rk-timeline__rail {
    grid-column: 2;
    grid-row: 1;
  }
  .rk-timeline--alternate .rk-timeline__item:nth-child(odd) .rk-timeline__body {
    grid-column: 1;
    grid-row: 1;
    text-align: right;
  }
  .rk-timeline--alternate .rk-timeline__item:nth-child(odd) .rk-timeline__head {
    justify-content: flex-end;
  }
  .rk-timeline--alternate .rk-timeline__item:nth-child(even) .rk-timeline__body {
    grid-column: 3;
  }
}
@keyframes rk-tl-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .rk-timeline__item {
    animation: none;
  }
}
</style>
