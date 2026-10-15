<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RIcon } from '../../lib'

const props = defineProps<{ id: string; label: string }>()

const base = import.meta.env.BASE_URL
const videoEl = ref<HTMLVideoElement | null>(null)
const playing = ref(false)
const failed = ref(false)

let io: IntersectionObserver | undefined
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Solo se reproduce mientras se ve, y nunca solo si se ha pedido menos movimiento.
onMounted(() => {
  io = new IntersectionObserver(([entry]) => {
    const v = videoEl.value
    if (!v) return
    if (entry.isIntersecting && !reduced()) v.play().catch(() => {})
    else v.pause()
  }, { threshold: 0.35 })
  if (videoEl.value) io.observe(videoEl.value)
})
onBeforeUnmount(() => io?.disconnect())

function toggle() {
  const v = videoEl.value
  if (!v) return
  if (v.paused) v.play().catch(() => {})
  else v.pause()
}
</script>

<template>
  <figure v-if="!failed" class="vid">
    <div class="vid__chrome" aria-hidden="true">
      <span class="vid__dots"><i /><i /><i /></span>
      <span class="vid__url">rolekit.dev/{{ props.id }}</span>
    </div>
    <video
      ref="videoEl"
      class="vid__video"
      :src="`${base}videos/${props.id}.mp4`"
      :poster="`${base}videos/${props.id}.jpg`"
      muted
      loop
      playsinline
      preload="metadata"
      :aria-label="`Vídeo de ${label} en acción`"
      @play="playing = true"
      @pause="playing = false"
      @error="failed = true"
    />
    <button type="button" class="vid__btn" :aria-label="playing ? 'Pausar vídeo' : 'Reproducir vídeo'" @click="toggle">
      <RIcon :name="playing ? 'minus' : 'arrow-right'" :size="16" :stroke-width="2.4" />
      {{ playing ? 'Pausa' : 'Reproducir' }}
    </button>
    <figcaption class="rk-sr-only">{{ label }} en acción</figcaption>
  </figure>
</template>

<style scoped>
.vid {
  position: relative;
  margin: 0;
  overflow: hidden;
  border: 1px solid var(--rk-rule);
  border-radius: 22px;
  background: #0e0f13;
  box-shadow: 0 30px 80px -40px rgb(0 0 0 / 0.6);
}
.vid__chrome {
  display: flex;
  align-items: center;
  gap: 14px;
  height: 38px;
  padding: 0 14px;
  background: #16171d;
  border-bottom: 1px solid #262833;
}
.vid__dots {
  display: flex;
  gap: 6px;
}
.vid__dots i {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #272a34;
}
.vid__dots i:first-child {
  background: #c6f432;
}
.vid__url {
  flex: 1;
  max-width: 280px;
  margin: 0 auto;
  padding: 3px 12px;
  border-radius: 999px;
  background: #1e2028;
  color: #9197a9;
  font-family: var(--rk-font-mono);
  font-size: 0.7rem;
  text-align: center;
}
.vid__video {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}
.vid__btn {
  position: absolute;
  right: 14px;
  bottom: 14px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 12px;
  border: 0;
  border-radius: 999px;
  background: rgb(30 32 40 / 0.82);
  backdrop-filter: blur(12px);
  color: #eceef4;
  font: inherit;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  opacity: 0;
  transition: opacity 200ms var(--rk-ease);
}
.vid:hover .vid__btn,
.vid__btn:focus-visible {
  opacity: 1;
}
.vid__btn:focus-visible {
  outline: 2px solid #c6f432;
}
</style>
