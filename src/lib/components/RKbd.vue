<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  /** Teclas a mostrar: 'mod+k', ['⌘', 'K']… `mod` es ⌘ en Mac y Ctrl en el resto. */
  keys?: string | string[]
}>()

const MAP: Record<string, string> = {
  cmd: '⌘', meta: '⌘', shift: '⇧', alt: '⌥', option: '⌥', ctrl: 'Ctrl', enter: '↵', esc: 'Esc',
  up: '↑', down: '↓', left: '←', right: '→', tab: 'Tab', backspace: '⌫', space: 'Espacio',
}

const list = computed(() => {
  if (!props.keys) return []
  const raw = Array.isArray(props.keys) ? props.keys : props.keys.split('+')
  return raw.map((k) => {
    const key = k.trim().toLowerCase()
    if (key === 'mod') return '⌘'
    return MAP[key] ?? (k.length === 1 ? k.toUpperCase() : k)
  })
})
</script>

<template>
  <span v-if="list.length" class="rk-kbd-group">
    <kbd v-for="(k, i) in list" :key="i" class="rk-kbd">{{ k }}</kbd>
  </span>
  <kbd v-else class="rk-kbd"><slot /></kbd>
</template>

<style scoped>
.rk-kbd-group {
  display: inline-flex;
  gap: 3px;
  vertical-align: middle;
}
.rk-kbd {
  box-sizing: border-box;
  display: inline-grid;
  place-items: center;
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  border: 1px solid var(--rk-rule);
  border-bottom-width: 2px;
  border-radius: 6px;
  background: var(--rk-surface);
  color: var(--rk-muted);
  font-family: var(--rk-font-mono);
  font-size: 0.72rem;
  line-height: 1;
  white-space: nowrap;
}
</style>
