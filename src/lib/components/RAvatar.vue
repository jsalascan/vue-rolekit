<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = withDefaults(
  defineProps<{
    name: string
    src?: string
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number
    shape?: 'circle' | 'square'
    status?: 'online' | 'away' | 'busy' | 'offline'
  }>(),
  { size: 'md', shape: 'circle' }
)

const SIZES = { xs: 24, sm: 32, md: 40, lg: 52, xl: 72 }
const px = computed(() => (typeof props.size === 'number' ? props.size : SIZES[props.size]))
const failed = ref(false)
watch(
  () => props.src,
  () => (failed.value = false)
)

const initials = computed(() =>
  props.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')
)

// Tono estable a partir del nombre: la misma persona siempre tiene el mismo color.
const HUES = [72, 150, 200, 260, 320, 25]
const hue = computed(() => {
  let h = 0
  for (const ch of props.name) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return HUES[h % HUES.length]
})

const STATUS_LABEL = { online: 'Conectado', away: 'Ausente', busy: 'Ocupado', offline: 'Desconectado' }
</script>

<template>
  <span
    class="rk-avatar"
    :class="[`rk-avatar--${shape}`]"
    :style="{ '--_s': `${px}px`, '--_h': hue }"
    role="img"
    :aria-label="status ? `${name} · ${STATUS_LABEL[status]}` : name"
  >
    <img v-if="src && !failed" :src="src" alt="" class="rk-avatar__img" @error="failed = true" />
    <span v-else class="rk-avatar__initials" aria-hidden="true">{{ initials }}</span>
    <span v-if="status" class="rk-avatar__status" :class="`rk-avatar__status--${status}`" aria-hidden="true" />
  </span>
</template>

<style scoped>
.rk-avatar {
  position: relative;
  display: inline-grid;
  place-items: center;
  flex-shrink: 0;
  width: var(--_s);
  height: var(--_s);
  border-radius: 50%;
  background: hsl(var(--_h) 70% 86%);
  color: hsl(var(--_h) 55% 22%);
  font-family: var(--rk-font-sans);
  font-size: calc(var(--_s) * 0.36);
  font-weight: 700;
  letter-spacing: -0.02em;
  user-select: none;
  vertical-align: middle;
}
.rk-avatar--square {
  border-radius: calc(var(--_s) * 0.28);
}
.rk-avatar__initials {
  line-height: 1;
}
.rk-avatar__img {
  width: 100%;
  height: 100%;
  border-radius: inherit;
  object-fit: cover;
}
.rk-avatar__status {
  position: absolute;
  right: 0;
  bottom: 0;
  width: max(8px, calc(var(--_s) * 0.26));
  height: max(8px, calc(var(--_s) * 0.26));
  border: 2px solid var(--rk-surface);
  border-radius: 50%;
  box-sizing: border-box;
}
.rk-avatar--square .rk-avatar__status {
  right: -2px;
  bottom: -2px;
}
.rk-avatar__status--online { background: #3ccf75; }
.rk-avatar__status--away { background: #f5b83d; }
.rk-avatar__status--busy { background: #ef5a4f; }
.rk-avatar__status--offline { background: var(--rk-muted); }
</style>
