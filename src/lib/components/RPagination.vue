<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import RIcon from './RIcon.vue'

const props = withDefaults(
  defineProps<{
    modelValue: number
    pageCount: number
    /** Páginas visibles a cada lado de la actual. */
    siblings?: number
    size?: 'sm' | 'md'
    /** Muestra solo «Página X de Y» con flechas. */
    simple?: boolean
  }>(),
  { siblings: 1, size: 'md', simple: false }
)

const emit = defineEmits<{ 'update:modelValue': [value: number] }>()

/*
 * Siempre el mismo número de huecos (2·siblings + 5): la barra no cambia de ancho
 * y cada hueco conserva su botón, solo cambia el número. Así el indicador puede
 * deslizarse en vez de saltar.
 */
const pages = computed<(number | null)[]>(() => {
  const total = props.pageCount
  const cur = props.modelValue
  const s = props.siblings
  const slots = 2 * s + 5
  if (total <= slots) return Array.from({ length: total }, (_, i) => i + 1)
  const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
  if (cur <= s + 3) return [...range(1, 2 * s + 3), null, total]
  if (cur >= total - s - 2) return [1, null, ...range(total - 2 * s - 2, total)]
  return [1, null, ...range(cur - s, cur + s), null, total]
})

function go(page: number) {
  if (page < 1 || page > props.pageCount || page === props.modelValue) return
  emit('update:modelValue', page)
}

const listEl = ref<HTMLElement | null>(null)
const ind = ref<{ x: number; w: number } | null>(null)
const animate = ref(false)

function place() {
  const el = listEl.value?.querySelector<HTMLElement>('[aria-current="page"]')
  ind.value = el ? { x: el.offsetLeft, w: el.offsetWidth } : null
}
onMounted(() => {
  place()
  // Sin animación en la primera colocación.
  requestAnimationFrame(() => (animate.value = true))
})
watch(() => [props.modelValue, props.pageCount, props.siblings, props.size], () => nextTick(place))
</script>

<template>
  <nav class="rk-pagination" :class="`rk-pagination--${size}`" aria-label="Paginación">
    <button type="button" class="rk-pagination__btn rk-pagination__arrow" :disabled="modelValue <= 1" aria-label="Página anterior" @click="go(modelValue - 1)">
      <RIcon name="chevron-left" :size="16" />
    </button>
    <span v-if="simple" class="rk-pagination__simple">
      Página <strong>{{ modelValue }}</strong> de {{ pageCount }}
    </span>
    <span v-else ref="listEl" class="rk-pagination__list">
      <span
        v-if="ind"
        class="rk-pagination__indicator"
        :class="{ 'rk-pagination__indicator--anim': animate }"
        :style="{ transform: `translateX(${ind.x}px)`, width: `${ind.w}px` }"
        aria-hidden="true"
      />
      <template v-for="(page, i) in pages" :key="i">
        <span v-if="page === null" class="rk-pagination__gap" aria-hidden="true">···</span>
        <button
          v-else
          type="button"
          class="rk-pagination__btn"
          :class="{ 'rk-pagination__btn--active': page === modelValue }"
          :aria-current="page === modelValue ? 'page' : undefined"
          :aria-label="`Página ${page}`"
          @click="go(page)"
        >
          {{ page }}
        </button>
      </template>
    </span>
    <button type="button" class="rk-pagination__btn rk-pagination__arrow" :disabled="modelValue >= pageCount" aria-label="Página siguiente" @click="go(modelValue + 1)">
      <RIcon name="chevron-right" :size="16" />
    </button>
  </nav>
</template>

<style scoped>
.rk-pagination {
  --_s: 36px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-family: var(--rk-font-sans);
}
.rk-pagination--sm {
  --_s: 30px;
}
.rk-pagination__btn {
  display: inline-grid;
  place-items: center;
  min-width: var(--_s);
  height: var(--_s);
  padding: 0 6px;
  border: 1px solid transparent;
  border-radius: 10px;
  background: transparent;
  color: var(--rk-fg);
  font: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition:
    background-color var(--rk-dur) var(--rk-ease),
    color var(--rk-dur) var(--rk-ease),
    transform 120ms var(--rk-ease);
}
.rk-pagination__btn:hover:not(:disabled):not(.rk-pagination__btn--active) {
  background: var(--rk-surface-2);
}
.rk-pagination__btn:active:not(:disabled) {
  transform: scale(0.94);
}
.rk-pagination__btn:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: 1px;
}
.rk-pagination__arrow {
  border-color: var(--rk-rule);
  background: var(--rk-surface);
}
.rk-pagination__btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.rk-pagination__list {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.rk-pagination__list .rk-pagination__btn {
  position: relative;
  z-index: 1;
}
.rk-pagination__indicator {
  position: absolute;
  top: 0;
  left: 0;
  height: var(--_s);
  border-radius: 10px;
  background: var(--rk-fg);
}
.rk-pagination__indicator--anim {
  transition:
    transform 320ms cubic-bezier(0.22, 1, 0.36, 1),
    width 320ms cubic-bezier(0.22, 1, 0.36, 1);
}
.rk-pagination__btn--active {
  color: var(--rk-bg);
  transition-delay: 60ms;
}
/* Antes de montar (SSR) aún no hay indicador: la página activa lleva su propio fondo. */
.rk-pagination__list:not(:has(.rk-pagination__indicator)) .rk-pagination__btn--active {
  background: var(--rk-fg);
}
.rk-pagination__gap {
  display: inline-grid;
  place-items: center;
  width: var(--_s);
  text-align: center;
  color: var(--rk-muted);
  letter-spacing: 0.05em;
}
.rk-pagination__simple {
  padding: 0 10px;
  font-size: 0.875rem;
  color: var(--rk-muted);
  font-variant-numeric: tabular-nums;
}
.rk-pagination__simple strong {
  color: var(--rk-fg);
}
@media (prefers-reduced-motion: reduce) {
  .rk-pagination__indicator--anim {
    transition: none;
  }
}
</style>
