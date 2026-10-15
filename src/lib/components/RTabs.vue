<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import RIcon from './RIcon.vue'
import type { TabItem } from '../types'

const props = withDefaults(
  defineProps<{
    modelValue: string
    tabs: TabItem[]
    /** line: subrayado · pill: píldora deslizante · enclosed: pestañas sobre fondo */
    variant?: 'line' | 'pill' | 'enclosed'
    size?: 'sm' | 'md'
    block?: boolean
  }>(),
  { variant: 'line', size: 'md', block: false }
)

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const id = useId()
const listEl = ref<HTMLElement | null>(null)
const indicator = ref({ x: 0, w: 0, ready: false })

function measure() {
  const el = listEl.value?.querySelector<HTMLElement>('[aria-selected="true"]')
  if (!el) return
  indicator.value = { x: el.offsetLeft, w: el.offsetWidth, ready: true }
}

function select(tab: TabItem) {
  if (!tab.disabled) emit('update:modelValue', tab.value)
}

function onKeydown(event: KeyboardEvent) {
  const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End']
  if (!keys.includes(event.key)) return
  event.preventDefault()
  const enabled = props.tabs.filter((t) => !t.disabled)
  const idx = enabled.findIndex((t) => t.value === props.modelValue)
  const next =
    event.key === 'Home'
      ? enabled[0]
      : event.key === 'End'
        ? enabled[enabled.length - 1]
        : enabled[(idx + (event.key === 'ArrowRight' ? 1 : -1) + enabled.length) % enabled.length]
  if (!next) return
  emit('update:modelValue', next.value)
  nextTick(() => listEl.value?.querySelector<HTMLElement>('[aria-selected="true"]')?.focus())
}

let ro: ResizeObserver | undefined
onMounted(() => {
  measure()
  if (typeof ResizeObserver !== 'undefined') {
    ro = new ResizeObserver(measure)
    if (listEl.value) ro.observe(listEl.value)
  }
  document.fonts?.ready.then(measure)
})
onBeforeUnmount(() => ro?.disconnect())
watch(
  () => [props.modelValue, props.tabs.length],
  () => nextTick(measure)
)
</script>

<template>
  <div class="rk-tabs" :class="[`rk-tabs--${variant}`, `rk-tabs--${size}`, { 'rk-tabs--block': block }]">
    <div ref="listEl" class="rk-tabs__list" role="tablist" @keydown="onKeydown">
      <span
        class="rk-tabs__indicator"
        :class="{ 'rk-tabs__indicator--ready': indicator.ready }"
        :style="{ transform: `translateX(${indicator.x}px)`, width: `${indicator.w}px` }"
        aria-hidden="true"
      />
      <button
        v-for="tab in tabs"
        :id="`${id}-tab-${tab.value}`"
        :key="tab.value"
        type="button"
        role="tab"
        class="rk-tabs__tab"
        :class="{ 'rk-tabs__tab--active': tab.value === modelValue }"
        :aria-selected="tab.value === modelValue"
        :aria-controls="`${id}-panel`"
        :tabindex="tab.value === modelValue ? 0 : -1"
        :disabled="tab.disabled"
        @click="select(tab)"
      >
        <RIcon v-if="tab.icon" :name="tab.icon" :size="16" />
        {{ tab.label }}
        <span v-if="tab.badge !== undefined" class="rk-tabs__badge">{{ tab.badge }}</span>
      </button>
    </div>
    <div
      :id="`${id}-panel`"
      class="rk-tabs__panel"
      role="tabpanel"
      :aria-labelledby="`${id}-tab-${modelValue}`"
      tabindex="0"
    >
      <Transition name="rk-tabs-fade" mode="out-in">
        <div :key="modelValue">
          <slot :name="modelValue" />
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.rk-tabs {
  display: flex;
  flex-direction: column;
  gap: 18px;
  width: 100%;
  min-width: 0;
  font-family: var(--rk-font-sans);
}
.rk-tabs__list {
  position: relative;
  display: flex;
  gap: 4px;
  overflow-x: auto;
  scrollbar-width: none;
  isolation: isolate;
}
.rk-tabs__list::-webkit-scrollbar {
  display: none;
}
.rk-tabs--block .rk-tabs__tab {
  flex: 1;
  justify-content: center;
}
.rk-tabs__tab {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 14px;
  border: 0;
  background: none;
  color: var(--rk-muted);
  font: inherit;
  font-size: 0.9375rem;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: color var(--rk-dur) var(--rk-ease);
}
.rk-tabs--sm .rk-tabs__tab {
  height: 32px;
  padding: 0 10px;
  font-size: 0.8125rem;
}
.rk-tabs__tab:hover:not(:disabled) {
  color: var(--rk-fg);
}
.rk-tabs__tab--active {
  color: var(--rk-fg);
}
.rk-tabs__tab:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.rk-tabs__tab:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: -2px;
  border-radius: 8px;
}
.rk-tabs__badge {
  display: inline-grid;
  place-items: center;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  box-sizing: border-box;
  border-radius: var(--rk-radius-pill);
  background: var(--rk-surface-2);
  color: var(--rk-muted);
  font-size: 0.7rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.rk-tabs__tab--active .rk-tabs__badge {
  background: var(--rk-accent);
  color: var(--rk-on-accent);
}
.rk-tabs__indicator {
  position: absolute;
  left: 0;
  z-index: -1;
  pointer-events: none;
}
.rk-tabs__indicator--ready {
  transition:
    transform var(--rk-dur-slow) var(--rk-ease),
    width var(--rk-dur-slow) var(--rk-ease);
}

/* line */
.rk-tabs--line .rk-tabs__list {
  box-shadow: inset 0 -1px 0 var(--rk-rule);
}
.rk-tabs--line .rk-tabs__indicator {
  bottom: 0;
  height: 2px;
  border-radius: 2px;
  background: var(--rk-fg);
  z-index: 1;
}

/* pill */
.rk-tabs--pill .rk-tabs__list {
  align-self: flex-start;
  padding: 4px;
  border-radius: var(--rk-radius);
  background: var(--rk-surface-2);
}
.rk-tabs--pill.rk-tabs--block .rk-tabs__list {
  align-self: stretch;
}
.rk-tabs--pill .rk-tabs__tab {
  height: 34px;
}
.rk-tabs--pill .rk-tabs__indicator {
  top: 4px;
  bottom: 4px;
  border-radius: 9px;
  background: var(--rk-surface);
  box-shadow: 0 1px 3px rgb(14 15 19 / 0.14);
}

/* enclosed */
.rk-tabs--enclosed .rk-tabs__list {
  box-shadow: inset 0 -1px 0 var(--rk-rule);
  gap: 2px;
}
.rk-tabs--enclosed .rk-tabs__indicator {
  top: 0;
  bottom: 0;
  border: 1px solid var(--rk-rule);
  border-bottom-color: var(--rk-surface);
  border-radius: 12px 12px 0 0;
  background: var(--rk-surface);
}

.rk-tabs__panel {
  color: var(--rk-fg);
  outline: none;
}
.rk-tabs__panel:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: 4px;
  border-radius: 8px;
}
.rk-tabs-fade-enter-active,
.rk-tabs-fade-leave-active {
  transition:
    opacity 160ms var(--rk-ease),
    transform 220ms var(--rk-ease);
}
.rk-tabs-fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}
.rk-tabs-fade-leave-to {
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .rk-tabs__indicator--ready,
  .rk-tabs-fade-enter-active,
  .rk-tabs-fade-leave-active {
    transition: none;
  }
}
</style>
