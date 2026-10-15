<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import RIcon from './RIcon.vue'

const props = withDefaults(
  defineProps<{
    /** Texto a copiar. */
    text: string
    /** Etiqueta visible; sin ella es un botón solo de icono. */
    label?: string
    copiedLabel?: string
    variant?: 'ghost' | 'secondary' | 'outline'
    size?: 'sm' | 'md'
    /** Muestra el texto en monoespaciada antes del botón (comandos, claves). */
    showText?: boolean
  }>(),
  { copiedLabel: 'Copiado', variant: 'ghost', size: 'md', showText: false }
)

const emit = defineEmits<{ copy: [text: string]; error: [err: unknown] }>()

const copied = ref(false)
let t: ReturnType<typeof setTimeout> | undefined

async function copy() {
  try {
    if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(props.text)
    else {
      // Respaldo para contextos sin la API del portapapeles.
      const ta = document.createElement('textarea')
      ta.value = props.text
      ta.style.cssText = 'position:fixed;opacity:0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    copied.value = true
    emit('copy', props.text)
    clearTimeout(t)
    t = setTimeout(() => (copied.value = false), 1600)
  } catch (err) {
    emit('error', err)
  }
}
onBeforeUnmount(() => clearTimeout(t))
</script>

<template>
  <span class="rk-copy" :class="[`rk-copy--${size}`, { 'rk-copy--field': showText }]">
    <code v-if="showText" class="rk-copy__text">{{ text }}</code>
    <button
      type="button"
      class="rk-copy__btn"
      :class="[`rk-copy__btn--${variant}`, { 'rk-copy__btn--icon': !label, 'rk-copy__btn--done': copied }]"
      :aria-label="label ? undefined : copied ? copiedLabel : 'Copiar'"
      @click="copy"
    >
      <span class="rk-copy__icons" aria-hidden="true">
        <RIcon name="copy" :size="size === 'sm' ? 14 : 16" class="rk-copy__i rk-copy__i--copy" />
        <RIcon name="check" :size="size === 'sm' ? 14 : 16" :stroke-width="2.6" class="rk-copy__i rk-copy__i--check" />
      </span>
      <span v-if="label" class="rk-copy__label">{{ copied ? copiedLabel : label }}</span>
    </button>
    <span class="rk-sr-only" aria-live="polite">{{ copied ? copiedLabel : '' }}</span>
  </span>
</template>

<style scoped>
.rk-copy {
  --_h: 36px;
  display: inline-flex;
  align-items: center;
  font-family: var(--rk-font-sans);
}
.rk-copy--sm {
  --_h: 28px;
}
.rk-copy--field {
  gap: 4px;
  height: calc(var(--_h) + 8px);
  padding: 0 4px 0 14px;
  border: 1px solid var(--rk-rule);
  border-radius: var(--rk-radius-pill);
  background: var(--rk-surface);
}
.rk-copy__text {
  margin-right: 6px;
  font-family: var(--rk-font-mono);
  font-size: 0.85rem;
  color: var(--rk-fg);
  white-space: nowrap;
}
.rk-copy__btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: var(--_h);
  padding: 0 12px;
  border: 1px solid transparent;
  border-radius: var(--rk-radius-pill);
  background: transparent;
  color: var(--rk-fg);
  font: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background-color var(--rk-dur) var(--rk-ease),
    color var(--rk-dur) var(--rk-ease),
    transform 120ms var(--rk-ease);
}
.rk-copy__btn--icon {
  width: var(--_h);
  padding: 0;
  justify-content: center;
}
.rk-copy__btn--ghost:hover {
  background: var(--rk-surface-2);
}
.rk-copy__btn--secondary {
  background: var(--rk-surface-2);
}
.rk-copy__btn--secondary:hover {
  background: var(--rk-surface-3);
}
.rk-copy__btn--outline {
  border-color: var(--rk-rule);
}
.rk-copy__btn--outline:hover {
  background: var(--rk-surface-2);
}
.rk-copy__btn:active {
  transform: scale(0.94);
}
.rk-copy__btn:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: 2px;
}
.rk-copy__btn--done {
  color: var(--rk-success);
}
.rk-copy__icons {
  display: grid;
}
.rk-copy__i {
  grid-area: 1 / 1;
  transition:
    opacity 180ms var(--rk-ease),
    transform 260ms var(--rk-ease);
}
.rk-copy__i--check {
  opacity: 0;
  transform: scale(0.4) rotate(-30deg);
}
.rk-copy__btn--done .rk-copy__i--copy {
  opacity: 0;
  transform: scale(0.4);
}
.rk-copy__btn--done .rk-copy__i--check {
  opacity: 1;
  transform: none;
}
</style>
