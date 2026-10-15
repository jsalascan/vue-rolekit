<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import RIcon from './RIcon.vue'
import { useScrollLock } from '../composables/useScrollLock'
import { useFocusTrap } from '../composables/useFocusTrap'

const props = withDefaults(
  defineProps<{
    src: string
    alt: string
    /** Proporción, p. ej. '16/9' o '1'. Reserva el hueco antes de cargar. */
    ratio?: string
    fit?: 'cover' | 'contain'
    rounded?: boolean
    /** Pulsar abre la imagen a pantalla completa con zoom. */
    preview?: boolean
    /** Imagen grande para la vista previa, si es distinta. */
    previewSrc?: string
    caption?: string
    lazy?: boolean
  }>(),
  { fit: 'cover', rounded: true, preview: false, lazy: true }
)

const loaded = ref(false)
const failed = ref(false)
const open = ref(false)
const zoom = ref(1)
const dialogEl = ref<HTMLElement | null>(null)

watch(
  () => props.src,
  () => {
    loaded.value = false
    failed.value = false
  }
)

useScrollLock(() => open.value)
useFocusTrap(dialogEl, () => open.value)

function show() {
  if (!props.preview || failed.value) return
  zoom.value = 1
  open.value = true
}
const close = () => (open.value = false)
const zoomBy = (d: number) => (zoom.value = Math.max(0.5, Math.min(4, Math.round((zoom.value + d) * 100) / 100)))

function onKey(e: KeyboardEvent) {
  if (!open.value) return
  if (e.key === 'Escape') close()
  else if (e.key === '+' || e.key === '=') zoomBy(0.25)
  else if (e.key === '-') zoomBy(-0.25)
  else if (e.key === '0') zoom.value = 1
}
watch(open, (v) => (v ? document.addEventListener('keydown', onKey) : document.removeEventListener('keydown', onKey)))
onBeforeUnmount(() => typeof document !== 'undefined' && document.removeEventListener('keydown', onKey))

function onWheel(e: WheelEvent) {
  e.preventDefault()
  zoomBy(e.deltaY < 0 ? 0.15 : -0.15)
}
const zoomLabel = computed(() => `${Math.round(zoom.value * 100)} %`)
</script>

<template>
  <figure class="rk-image" :class="{ 'rk-image--rounded': rounded }">
    <component
      :is="preview ? 'button' : 'div'"
      :type="preview ? 'button' : undefined"
      class="rk-image__frame"
      :class="{ 'rk-image__frame--loaded': loaded, 'rk-image__frame--preview': preview && !failed }"
      :style="{ aspectRatio: ratio }"
      :aria-label="preview ? `Ampliar: ${alt}` : undefined"
      @click="show"
    >
      <img
        v-if="!failed"
        class="rk-image__img"
        :src="src"
        :alt="alt"
        :loading="lazy ? 'lazy' : undefined"
        decoding="async"
        :style="{ objectFit: fit }"
        @load="loaded = true"
        @error="failed = true"
      />
      <span v-if="failed" class="rk-image__fallback">
        <RIcon name="image" :size="26" />
        <small>No se pudo cargar</small>
      </span>
      <span v-if="preview && !failed" class="rk-image__zoom-hint" aria-hidden="true"><RIcon name="maximize" :size="16" /></span>
    </component>
    <figcaption v-if="caption" class="rk-image__caption">{{ caption }}</figcaption>

    <Teleport to="body">
      <Transition name="rk-lightbox">
        <div v-if="open" class="rk-lightbox" @click.self="close">
          <div ref="dialogEl" class="rk-lightbox__dialog" role="dialog" aria-modal="true" :aria-label="alt" tabindex="-1" @click.self="close">
            <div class="rk-lightbox__stage" @click.self="close" @wheel="onWheel">
              <img :src="previewSrc || src" :alt="alt" class="rk-lightbox__img" :style="{ transform: `scale(${zoom})` }" @dblclick="zoom = zoom === 1 ? 2 : 1" />
            </div>
            <div class="rk-lightbox__bar">
              <span class="rk-lightbox__title">{{ caption || alt }}</span>
              <button type="button" aria-label="Alejar" :disabled="zoom <= 0.5" @click="zoomBy(-0.25)"><RIcon name="zoom-out" :size="17" /></button>
              <button type="button" class="rk-lightbox__pct" aria-label="Tamaño real" @click="zoom = 1">{{ zoomLabel }}</button>
              <button type="button" aria-label="Acercar" :disabled="zoom >= 4" @click="zoomBy(0.25)"><RIcon name="zoom-in" :size="17" /></button>
              <span class="rk-lightbox__sep" />
              <button type="button" aria-label="Cerrar" autofocus @click="close"><RIcon name="x" :size="17" /></button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </figure>
</template>

<style scoped>
.rk-image {
  /* Ancho definido: sin él, en un contenedor flex el alto por aspect-ratio da 0 si no hay imagen. */
  width: 100%;
  margin: 0;
  min-width: 0;
  font-family: var(--rk-font-sans);
}
.rk-image__frame {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  overflow: hidden;
  border: 0;
  background: linear-gradient(90deg, var(--rk-surface-2) 25%, var(--rk-surface-3) 50%, var(--rk-surface-2) 75%);
  background-size: 200% 100%;
  animation: rk-shimmer 1.4s ease-in-out infinite;
}
.rk-image__frame--loaded {
  background: var(--rk-surface-2);
  animation: none;
}
.rk-image--rounded .rk-image__frame {
  border-radius: var(--rk-radius-lg);
}
.rk-image__img {
  display: block;
  width: 100%;
  height: 100%;
  opacity: 0;
  filter: blur(8px);
  transform: scale(1.03);
  transition:
    opacity 400ms var(--rk-ease),
    filter 500ms var(--rk-ease),
    transform 700ms var(--rk-ease);
}
.rk-image__frame--loaded .rk-image__img {
  opacity: 1;
  filter: none;
  transform: none;
}
.rk-image__frame--preview {
  cursor: zoom-in;
}
.rk-image__frame--preview:hover .rk-image__img {
  transform: scale(1.03);
}
.rk-image__frame:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: 2px;
}
.rk-image__zoom-hint {
  position: absolute;
  top: 10px;
  right: 10px;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: rgb(14 15 19 / 0.6);
  color: #fff;
  opacity: 0;
  backdrop-filter: blur(8px);
  transition: opacity var(--rk-dur) var(--rk-ease);
}
.rk-image__frame--preview:hover .rk-image__zoom-hint,
.rk-image__frame--preview:focus-visible .rk-image__zoom-hint {
  opacity: 1;
}
.rk-image__fallback {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 120px;
  color: var(--rk-muted);
  font-size: 0.8rem;
}
.rk-image__caption {
  margin-top: 8px;
  font-size: 0.82rem;
  color: var(--rk-muted);
}

.rk-lightbox {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  background: rgb(8 9 12 / 0.88);
  backdrop-filter: blur(10px);
}
.rk-lightbox__dialog {
  display: grid;
  grid-template-rows: 1fr auto;
  min-height: 0;
  outline: none;
}
.rk-lightbox__stage {
  display: grid;
  place-items: center;
  min-height: 0;
  overflow: hidden;
  padding: 32px;
}
.rk-lightbox__img {
  max-width: 100%;
  max-height: calc(100vh - 140px);
  border-radius: var(--rk-radius);
  box-shadow: 0 30px 80px rgb(0 0 0 / 0.5);
  cursor: zoom-in;
  transition: transform 260ms var(--rk-ease);
}
.rk-lightbox__bar {
  display: flex;
  align-items: center;
  gap: 4px;
  justify-self: center;
  margin-bottom: 24px;
  padding: 6px 6px 6px 16px;
  border: 1px solid rgb(255 255 255 / 0.08);
  border-radius: var(--rk-radius-pill);
  background: rgb(22 23 29 / 0.9);
  color: #eceef4;
  font-family: var(--rk-font-sans);
}
.rk-lightbox__title {
  max-width: 40vw;
  margin-right: 10px;
  overflow: hidden;
  font-size: 0.875rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.rk-lightbox__bar button {
  display: grid;
  place-items: center;
  min-width: 36px;
  height: 36px;
  border: 0;
  border-radius: var(--rk-radius-pill);
  background: transparent;
  color: inherit;
  cursor: pointer;
}
.rk-lightbox__bar button:hover:not(:disabled) {
  background: rgb(255 255 255 / 0.08);
}
.rk-lightbox__bar button:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}
.rk-lightbox__bar button:focus-visible {
  outline: 2px solid #c6f432;
}
.rk-lightbox__pct {
  padding: 0 8px;
  font-family: var(--rk-font-mono);
  font-size: 0.75rem;
}
.rk-lightbox__sep {
  width: 1px;
  height: 20px;
  margin: 0 4px;
  background: rgb(255 255 255 / 0.12);
}
.rk-lightbox-enter-active,
.rk-lightbox-leave-active {
  transition: opacity 220ms var(--rk-ease);
}
.rk-lightbox-enter-active .rk-lightbox__img {
  transition: transform 320ms var(--rk-ease);
}
.rk-lightbox-enter-from,
.rk-lightbox-leave-to {
  opacity: 0;
}
.rk-lightbox-enter-from .rk-lightbox__img {
  transform: scale(0.92) !important;
}
</style>
