<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import RIcon from './RIcon.vue'
import RKbd from './RKbd.vue'
import { useScrollLock } from '../composables/useScrollLock'
import type { CommandItem } from '../types'

const props = withDefaults(
  defineProps<{
    modelValue: boolean
    items: CommandItem[]
    placeholder?: string
    emptyText?: string
    /** Atajo global para abrirla (⌘K / Ctrl+K). Pon false para desactivarlo. */
    hotkey?: string | false
  }>(),
  { placeholder: 'Escribe un comando o busca…', emptyText: 'Nada coincide con tu búsqueda', hotkey: 'k' }
)

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  select: [item: CommandItem]
}>()

const id = useId()
const query = ref('')
const active = ref(0)
const inputEl = ref<HTMLInputElement | null>(null)
const listEl = ref<HTMLElement | null>(null)

// Puntuación sencilla: prefijo > palabra que empieza > contiene > letras en orden.
function score(item: CommandItem, q: string) {
  if (!q) return 1
  const hay = [item.label, item.description ?? '', ...(item.keywords ?? [])].join(' ').toLowerCase()
  const label = item.label.toLowerCase()
  if (label.startsWith(q)) return 4
  if (label.split(/\s+/).some((w) => w.startsWith(q))) return 3
  if (hay.includes(q)) return 2
  // Letras en orden, solo en la etiqueta: «nvp» → «Nuevo proyecto».
  let pos = 0
  for (const ch of q.replace(/\s+/g, '')) {
    pos = label.indexOf(ch, pos)
    if (pos < 0) return 0
    pos++
  }
  return 1
}

const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  return props.items
    .map((item, order) => ({ item, s: score(item, q), order }))
    .filter((r) => r.s > 0)
    .sort((a, b) => (q ? b.s - a.s : 0) || a.order - b.order)
    .map((r) => r.item)
})

const groups = computed(() => {
  const map = new Map<string, { item: CommandItem; index: number }[]>()
  results.value.forEach((item, index) => {
    const g = item.group ?? ''
    if (!map.has(g)) map.set(g, [])
    map.get(g)!.push({ item, index })
  })
  return [...map.entries()]
})

function close() {
  emit('update:modelValue', false)
}
function run(item: CommandItem) {
  item.onSelect?.()
  emit('select', item)
  close()
}

function onKeydown(e: KeyboardEvent) {
  const n = results.value.length
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    if (!n) return
    active.value = (active.value + (e.key === 'ArrowDown' ? 1 : -1) + n) % n
    nextTick(() => document.getElementById(`${id}-opt-${active.value}`)?.scrollIntoView?.({ block: 'nearest' }))
  } else if (e.key === 'Enter') {
    e.preventDefault()
    const item = results.value[active.value]
    if (item) run(item)
  } else if (e.key === 'Escape') {
    e.preventDefault()
    close()
  }
}

function onGlobalKey(e: KeyboardEvent) {
  if (!props.hotkey) return
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === props.hotkey) {
    e.preventDefault()
    emit('update:modelValue', !props.modelValue)
  }
}

watch(query, () => (active.value = 0))
watch(
  () => props.modelValue,
  (v) => {
    if (v) {
      query.value = ''
      active.value = 0
      nextTick(() => inputEl.value?.focus())
    }
  }
)

useScrollLock(() => props.modelValue)
onMounted(() => document.addEventListener('keydown', onGlobalKey))
onBeforeUnmount(() => document.removeEventListener('keydown', onGlobalKey))
</script>

<template>
  <Teleport to="body">
    <Transition name="rk-cmd">
      <div v-if="modelValue" class="rk-cmd-overlay" @mousedown.self="close">
        <div class="rk-cmd" role="dialog" aria-modal="true" aria-label="Paleta de comandos">
          <div class="rk-cmd__search">
            <RIcon name="search" :size="18" />
            <input
              ref="inputEl"
              v-model="query"
              class="rk-cmd__input"
              type="text"
              role="combobox"
              aria-expanded="true"
              :aria-controls="`${id}-list`"
              :aria-activedescendant="results.length ? `${id}-opt-${active}` : undefined"
              aria-autocomplete="list"
              :placeholder="placeholder"
              spellcheck="false"
              autocomplete="off"
              @keydown="onKeydown"
            />
            <RKbd class="rk-cmd__esc">Esc</RKbd>
          </div>
          <div :id="`${id}-list`" ref="listEl" class="rk-cmd__list" role="listbox">
            <div v-for="[group, entries] in groups" :key="group" class="rk-cmd__group" role="group" :aria-label="group || undefined">
              <div v-if="group" class="rk-cmd__group-name" aria-hidden="true">{{ group }}</div>
              <div
                v-for="{ item, index } in entries"
                :id="`${id}-opt-${index}`"
                :key="item.id"
                role="option"
                :aria-selected="index === active"
                class="rk-cmd__item"
                :class="{ 'rk-cmd__item--active': index === active }"
                @mousemove="active = index"
                @click="run(item)"
              >
                <span class="rk-cmd__icon"><RIcon :name="item.icon ?? 'arrow-right'" :size="16" /></span>
                <span class="rk-cmd__text">
                  <span class="rk-cmd__label">{{ item.label }}</span>
                  <span v-if="item.description" class="rk-cmd__desc">{{ item.description }}</span>
                </span>
                <RKbd v-if="item.shortcut" :keys="item.shortcut" />
                <RIcon v-else-if="index === active" name="arrow-right" :size="15" class="rk-cmd__enter" />
              </div>
            </div>
            <div v-if="!results.length" class="rk-cmd__empty">
              <RIcon name="search" :size="22" />
              {{ emptyText }}
            </div>
          </div>
          <div class="rk-cmd__foot" aria-hidden="true">
            <span><RKbd keys="up" /><RKbd keys="down" /> navegar</span>
            <span><RKbd keys="enter" /> abrir</span>
            <span><RKbd keys="esc" /> cerrar</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.rk-cmd-overlay {
  position: fixed;
  inset: 0;
  z-index: 300;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: min(14vh, 120px) 16px 16px;
  background: var(--rk-overlay);
  backdrop-filter: blur(6px);
}
.rk-cmd {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 600px;
  max-height: min(520px, 76vh);
  overflow: hidden;
  border: 1px solid var(--rk-rule);
  border-radius: var(--rk-radius-lg);
  background: var(--rk-surface);
  color: var(--rk-fg);
  font-family: var(--rk-font-sans);
  box-shadow: var(--rk-shadow-pop);
}
.rk-cmd__search {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 16px;
  height: 58px;
  border-bottom: 1px solid var(--rk-rule);
  color: var(--rk-muted);
}
.rk-cmd__input {
  outline: none !important;
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--rk-fg);
  font: inherit;
  font-size: 1.0625rem;
}
.rk-cmd__input::placeholder {
  color: var(--rk-muted);
}
/* Placeholder largo en pantallas estrechas: puntos suspensivos, no un corte seco. */
.rk-cmd__input {
  text-overflow: ellipsis;
}
.rk-cmd__list {
  flex: 1;
  overflow-y: auto;
  padding: 8px;
  overscroll-behavior: contain;
}
.rk-cmd__group + .rk-cmd__group {
  margin-top: 6px;
}
.rk-cmd__group-name {
  padding: 8px 10px 6px;
  font-family: var(--rk-font-mono);
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--rk-muted);
}
.rk-cmd__item {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 46px;
  /* Con descripción, la fila respira: no se pega a la de arriba ni a la de abajo. */
  padding: 8px 10px;
  border-radius: var(--rk-radius);
  cursor: pointer;
}
.rk-cmd__item + .rk-cmd__item {
  margin-top: 2px;
}
.rk-cmd__item--active {
  background: var(--rk-surface-2);
}
.rk-cmd__icon {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  border-radius: 9px;
  background: var(--rk-surface-2);
  color: var(--rk-muted);
  transition: background-color 120ms var(--rk-ease), color 120ms var(--rk-ease);
}
.rk-cmd__item--active .rk-cmd__icon {
  background: var(--rk-accent);
  color: var(--rk-on-accent);
}
.rk-cmd__text {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.rk-cmd__label {
  font-size: 0.9375rem;
  font-weight: 500;
}
.rk-cmd__desc {
  font-size: 0.8rem;
  color: var(--rk-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.rk-cmd__enter {
  color: var(--rk-muted);
}
.rk-cmd__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 40px 16px;
  color: var(--rk-muted);
  font-size: 0.9rem;
}
.rk-cmd__foot {
  flex-shrink: 0;
  display: flex;
  gap: 18px;
  padding: 10px 16px;
  border-top: 1px solid var(--rk-rule);
  background: var(--rk-surface-2);
  font-size: 0.75rem;
  color: var(--rk-muted);
}
.rk-cmd__foot span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.rk-cmd-enter-active,
.rk-cmd-leave-active {
  transition: opacity 180ms var(--rk-ease);
}
.rk-cmd-enter-active .rk-cmd,
.rk-cmd-leave-active .rk-cmd {
  transition: transform 260ms var(--rk-ease), opacity 180ms var(--rk-ease);
}
.rk-cmd-enter-from,
.rk-cmd-leave-to {
  opacity: 0;
}
.rk-cmd-enter-from .rk-cmd,
.rk-cmd-leave-to .rk-cmd {
  opacity: 0;
  transform: translateY(-10px) scale(0.98);
}
/* Móvil: panel con márgenes, campo de 16 px (iOS no hace zoom) y sin pistas de teclado. */
@media (max-width: 640px) {
  /* Panel flotante, no pantalla completa: se ve la página debajo (tocar fuera
     cierra) y queda arriba, lejos del teclado del móvil. */
  .rk-cmd-overlay {
    padding: 64px 12px 12px;
  }
  .rk-cmd {
    max-height: min(560px, 65dvh);
    border-radius: 20px;
  }
  .rk-cmd__search {
    height: 56px;
    padding: 0 18px;
  }
  .rk-cmd__input {
    font-size: 16px;
  }
  .rk-cmd__list {
    padding: 8px 8px 10px;
  }
  .rk-cmd__item {
    padding: 10px 10px;
  }
}
@media (hover: none) and (pointer: coarse) {
  .rk-cmd__esc,
  .rk-cmd__foot,
  .rk-cmd__enter {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .rk-cmd-enter-from .rk-cmd,
  .rk-cmd-leave-to .rk-cmd {
    transform: none;
  }
}
</style>
