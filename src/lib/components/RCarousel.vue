<script setup lang="ts" generic="T">
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import RIcon from './RIcon.vue'

const props = withDefaults(
  defineProps<{
    items: T[]
    /** Elementos visibles a la vez (se adapta en móvil a 1). */
    perView?: number
    gap?: number
    /** Avance automático en ms; 0 lo desactiva. Se para al pasar el ratón o con foco. */
    autoplay?: number
    loop?: boolean
    arrows?: boolean
    dots?: boolean
    label?: string
  }>(),
  { perView: 1, gap: 16, autoplay: 0, loop: true, arrows: true, dots: true, label: 'Carrusel' }
)

const index = defineModel<number>({ default: 0 })

const id = useId()
const trackEl = ref<HTMLElement | null>(null)
const narrow = ref(false)
const view = computed(() => (narrow.value ? 1 : Math.max(1, props.perView)))
const pages = computed(() => Math.max(1, props.items.length - view.value + 1))
const atStart = computed(() => index.value <= 0)
const atEnd = computed(() => index.value >= pages.value - 1)

function go(i: number) {
  const n = pages.value
  index.value = props.loop ? ((i % n) + n) % n : Math.max(0, Math.min(n - 1, i))
}
const next = () => go(index.value + 1)
const prev = () => go(index.value - 1)

watch(pages, (n) => index.value > n - 1 && (index.value = n - 1))

// ---- arrastre con el dedo o el ratón ----
const dragX = ref(0)
let startX = 0
let dragging = false
function onDown(e: PointerEvent) {
  if (e.button !== 0) return
  dragging = true
  startX = e.clientX
  ;(e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId)
}
function onMove(e: PointerEvent) {
  if (dragging) dragX.value = e.clientX - startX
}
function onUp() {
  if (!dragging) return
  dragging = false
  const w = trackEl.value?.clientWidth ?? 1
  const moved = dragX.value / (w / view.value)
  if (moved < -0.2) next()
  else if (moved > 0.2) prev()
  dragX.value = 0
}

// ---- autoplay ----
const paused = ref(false)
let timer: ReturnType<typeof setInterval> | undefined
function restart() {
  clearInterval(timer)
  if (props.autoplay > 0 && !paused.value) timer = setInterval(next, props.autoplay)
}
watch(() => [props.autoplay, paused.value], restart)
watch(index, restart)

let mq: MediaQueryList | undefined
const onMq = () => (narrow.value = !!mq?.matches)
onMounted(() => {
  mq = window.matchMedia?.('(max-width: 560px)')
  onMq()
  mq?.addEventListener?.('change', onMq)
  restart()
})
onBeforeUnmount(() => {
  clearInterval(timer)
  mq?.removeEventListener?.('change', onMq)
})

const offset = computed(() => `calc(${-index.value} * (100% + ${props.gap}px) / ${view.value} + ${dragX.value}px)`)
</script>

<template>
  <section
    class="rk-carousel"
    :class="{ 'rk-carousel--auto': autoplay > 0 }"
    :aria-roledescription="'carrusel'"
    :aria-label="label"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
    @focusin="paused = true"
    @focusout="paused = false"
    @keydown.left.prevent="prev"
    @keydown.right.prevent="next"
  >
    <div class="rk-carousel__viewport">
      <div
        :id="`${id}-track`"
        ref="trackEl"
        class="rk-carousel__track"
        :class="{ 'rk-carousel__track--drag': dragX !== 0 }"
        :style="{ gap: `${gap}px`, transform: `translateX(${offset})` }"
        aria-live="polite"
        @pointerdown="onDown"
        @pointermove="onMove"
        @pointerup="onUp"
        @pointercancel="onUp"
      >
        <div
          v-for="(it, i) in items"
          :key="i"
          class="rk-carousel__slide"
          role="group"
          aria-roledescription="diapositiva"
          :aria-label="`${i + 1} de ${items.length}`"
          :aria-hidden="i < index || i >= index + view"
          :style="{ flexBasis: `calc((100% - ${gap * (view - 1)}px) / ${view})` }"
        >
          <slot :item="it" :index="i" :active="i >= index && i < index + view" />
        </div>
      </div>
    </div>
    <div v-if="arrows || dots" class="rk-carousel__nav">
      <button
        v-if="arrows"
        type="button"
        class="rk-carousel__arrow"
        aria-label="Anterior"
        :aria-controls="`${id}-track`"
        :disabled="!loop && atStart"
        @click="prev"
      >
        <RIcon name="chevron-left" :size="18" />
      </button>
      <div v-if="dots && pages > 1" class="rk-carousel__dots">
        <button
          v-for="p in pages"
          :key="p"
          type="button"
          class="rk-carousel__dot"
          :class="{ 'rk-carousel__dot--on': p - 1 === index }"
          :aria-label="`Ir a ${p}`"
          :aria-current="p - 1 === index || undefined"
          @click="go(p - 1)"
        >
          <i v-if="p - 1 === index && autoplay && !paused" :style="{ animationDuration: `${autoplay}ms` }" />
        </button>
      </div>
      <button
        v-if="arrows"
        type="button"
        class="rk-carousel__arrow"
        aria-label="Siguiente"
        :aria-controls="`${id}-track`"
        :disabled="!loop && atEnd"
        @click="next"
      >
        <RIcon name="chevron-right" :size="18" />
      </button>
    </div>
  </section>
</template>

<style scoped>
.rk-carousel {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
  font-family: var(--rk-font-sans);
}
.rk-carousel__viewport {
  overflow: hidden;
  border-radius: var(--rk-radius-lg);
}
.rk-carousel__track {
  display: flex;
  touch-action: pan-y;
  cursor: grab;
  user-select: none;
  transition: transform 520ms var(--rk-ease);
}
.rk-carousel__track--drag {
  cursor: grabbing;
  transition: none;
}
.rk-carousel__slide {
  flex-shrink: 0;
  min-width: 0;
}
.rk-carousel__slide :deep(img) {
  pointer-events: none;
  -webkit-user-drag: none;
}
.rk-carousel__nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.rk-carousel__arrow {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border: 1px solid var(--rk-rule);
  border-radius: 50%;
  background: var(--rk-surface);
  color: var(--rk-fg);
  cursor: pointer;
  transition:
    background-color var(--rk-dur) var(--rk-ease),
    transform 120ms var(--rk-ease);
}
.rk-carousel__arrow:hover:not(:disabled) {
  background: var(--rk-surface-2);
}
.rk-carousel__arrow:active:not(:disabled) {
  transform: scale(0.92);
}
.rk-carousel__arrow:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}
.rk-carousel__arrow:focus-visible,
.rk-carousel__dot:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: 2px;
}
.rk-carousel__dots {
  display: flex;
  align-items: center;
  gap: 6px;
}
.rk-carousel__dot {
  position: relative;
  width: 8px;
  height: 8px;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: var(--rk-radius-pill);
  background: var(--rk-surface-3);
  cursor: pointer;
  transition:
    width 320ms var(--rk-ease),
    background-color var(--rk-dur) var(--rk-ease);
}
.rk-carousel__dot--on {
  width: 28px;
  background: var(--rk-accent);
}
.rk-carousel--auto .rk-carousel__dot--on {
  background: color-mix(in srgb, var(--rk-accent) 40%, var(--rk-surface-3));
}
.rk-carousel__dot i {
  position: absolute;
  inset: 0;
  background: var(--rk-accent);
  transform-origin: left;
  animation: rk-carousel-fill linear both;
}
@keyframes rk-carousel-fill {
  from {
    transform: scaleX(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .rk-carousel__track {
    transition-duration: 1ms;
  }
}
</style>
