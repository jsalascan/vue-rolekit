<script setup lang="ts">
import { computed } from 'vue'
import RIcon from './RIcon.vue'
import type { SegmentedOption } from '../types'

const props = withDefaults(
  defineProps<{
    modelValue: string
    options: SegmentedOption[]
    size?: 'sm' | 'md' | 'lg'
    block?: boolean
    ariaLabel?: string
  }>(),
  { size: 'md', block: false }
)

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const index = computed(() => Math.max(0, props.options.findIndex((o) => o.value === props.modelValue)))

function onKeydown(e: KeyboardEvent) {
  if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return
  e.preventDefault()
  const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1
  const n = props.options.length
  for (let step = 1; step <= n; step++) {
    const next = props.options[(index.value + dir * step + n) % n]
    if (!next.disabled) {
      emit('update:modelValue', next.value)
      const root = (e.currentTarget as HTMLElement)
      requestAnimationFrame(() => root.querySelector<HTMLElement>('[aria-checked="true"]')?.focus())
      return
    }
  }
}
</script>

<template>
  <div
    class="rk-segmented"
    :class="[`rk-segmented--${size}`, { 'rk-segmented--block': block }]"
    role="radiogroup"
    :aria-label="ariaLabel"
    :style="{ '--_n': options.length, '--_i': index }"
    @keydown="onKeydown"
  >
    <span class="rk-segmented__indicator" aria-hidden="true" />
    <button
      v-for="opt in options"
      :key="opt.value"
      type="button"
      role="radio"
      class="rk-segmented__item"
      :class="{ 'rk-segmented__item--active': opt.value === modelValue }"
      :aria-checked="opt.value === modelValue"
      :aria-label="!opt.label ? opt.value : undefined"
      :tabindex="opt.value === modelValue ? 0 : -1"
      :disabled="opt.disabled"
      @click="emit('update:modelValue', opt.value)"
    >
      <RIcon v-if="opt.icon" :name="opt.icon" :size="size === 'sm' ? 14 : 16" />
      <span v-if="opt.label">{{ opt.label }}</span>
    </button>
  </div>
</template>

<style scoped>
.rk-segmented {
  --_h: var(--rk-h-md);
  --_pad: 4px;
  position: relative;
  box-sizing: border-box;
  display: inline-grid;
  grid-template-columns: repeat(var(--_n), minmax(0, 1fr));
  height: var(--_h);
  padding: var(--_pad);
  border-radius: var(--rk-radius);
  background: var(--rk-surface-2);
  font-family: var(--rk-font-sans);
  isolation: isolate;
}
.rk-segmented--sm {
  --_h: var(--rk-h-sm);
  --_pad: 3px;
  border-radius: var(--rk-radius-sm);
}
.rk-segmented--lg {
  --_h: var(--rk-h-lg);
  --_pad: 5px;
}
.rk-segmented--block {
  display: grid;
  width: 100%;
}
.rk-segmented__indicator {
  position: absolute;
  top: var(--_pad);
  bottom: var(--_pad);
  left: var(--_pad);
  z-index: -1;
  width: calc((100% - var(--_pad) * 2) / var(--_n));
  border-radius: calc(var(--rk-radius) - 4px);
  background: var(--rk-surface);
  box-shadow:
    0 1px 3px rgb(14 15 19 / 0.14),
    0 0 0 1px rgb(14 15 19 / 0.04);
  transform: translateX(calc(var(--_i) * 100%));
  transition: transform var(--rk-dur-slow) var(--rk-ease);
}
.rk-segmented--sm .rk-segmented__indicator {
  border-radius: 6px;
}
.rk-segmented__item {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-width: 0;
  padding: 0 14px;
  border: 0;
  border-radius: calc(var(--rk-radius) - 4px);
  background: transparent;
  color: var(--rk-muted);
  font: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: color var(--rk-dur) var(--rk-ease);
}
.rk-segmented--sm .rk-segmented__item {
  padding: 0 10px;
  font-size: 0.8125rem;
}
.rk-segmented__item:hover:not(:disabled) {
  color: var(--rk-fg);
}
.rk-segmented__item--active {
  color: var(--rk-fg);
}
.rk-segmented__item:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: 1px;
}
.rk-segmented__item:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
@media (prefers-reduced-motion: reduce) {
  .rk-segmented__indicator {
    transition: none;
  }
}
</style>
