<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, useId } from 'vue'
import RIcon from './RIcon.vue'
import RKbd from './RKbd.vue'
import type { MenuItem } from '../types'

/**
 * Menú contextual: envuelve una zona y abre un menú en el punto del clic derecho
 * (o con la tecla Menú / Mayús+F10 sobre la zona).
 */
const props = withDefaults(
  defineProps<{
    items: MenuItem[]
    width?: number
    disabled?: boolean
  }>(),
  { width: 232, disabled: false }
)

const emit = defineEmits<{ select: [item: MenuItem]; open: []; close: [] }>()

const id = useId()
const open = ref(false)
const active = ref(-1)
const pos = ref({ x: 0, y: 0 })
const zoneEl = ref<HTMLElement | null>(null)
const menuEl = ref<HTMLElement | null>(null)

const actionable = computed(() =>
  props.items.map((it, i) => ({ it, i })).filter(({ it }) => !it.separator && !it.heading && !it.disabled)
)

function place(x: number, y: number) {
  pos.value = { x, y }
  nextTick(() => {
    // Lo mete dentro de la ventana si se sale por la derecha o por abajo.
    const el = menuEl.value
    if (!el) return
    const r = el.getBoundingClientRect()
    pos.value = {
      x: Math.min(x, window.innerWidth - r.width - 8),
      y: y + r.height > window.innerHeight - 8 ? Math.max(8, y - r.height) : y,
    }
    el.focus()
  })
}

function show(x: number, y: number) {
  if (props.disabled) return
  open.value = true
  active.value = -1
  place(x, y)
  emit('open')
  document.addEventListener('pointerdown', onOutside, true)
  window.addEventListener('scroll', hide, true)
  window.addEventListener('resize', hide)
}

function hide() {
  if (!open.value) return
  open.value = false
  emit('close')
  document.removeEventListener('pointerdown', onOutside, true)
  window.removeEventListener('scroll', hide, true)
  window.removeEventListener('resize', hide)
}
onBeforeUnmount(hide)

function onOutside(e: PointerEvent) {
  if (!menuEl.value?.contains(e.target as Node)) hide()
}

function onContext(e: MouseEvent) {
  if (props.disabled) return
  e.preventDefault()
  show(e.clientX, e.clientY)
}
function onZoneKey(e: KeyboardEvent) {
  if (e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10')) {
    e.preventDefault()
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
    show(r.left + 16, r.top + 16)
    active.value = actionable.value[0]?.i ?? -1
  }
}

function choose(item: MenuItem) {
  if (item.disabled || item.separator || item.heading) return
  item.onSelect?.()
  emit('select', item)
  hide()
  zoneEl.value?.focus()
}

function move(dir: 1 | -1) {
  const list = actionable.value
  if (!list.length) return
  const p = list.findIndex((x) => x.i === active.value)
  active.value = list[(p + dir + list.length) % list.length].i
}

function onMenuKey(e: KeyboardEvent) {
  if (e.key === 'ArrowDown') move(1)
  else if (e.key === 'ArrowUp') move(-1)
  else if (e.key === 'Enter' || e.key === ' ') props.items[active.value] && choose(props.items[active.value])
  else if (e.key === 'Escape' || e.key === 'Tab') {
    hide()
    zoneEl.value?.focus()
  } else return
  e.preventDefault()
}

defineExpose({ show, hide })
</script>

<template>
  <div ref="zoneEl" class="rk-ctx" tabindex="0" aria-haspopup="menu" @contextmenu="onContext" @keydown="onZoneKey">
    <slot />
  </div>
  <Teleport to="body">
    <Transition name="rk-pop">
      <div
        v-if="open"
        :id="`${id}-menu`"
        ref="menuEl"
        class="rk-panel rk-ctx__menu"
        role="menu"
        tabindex="-1"
        :style="{ left: `${pos.x}px`, top: `${pos.y}px`, width: `${width}px` }"
        :aria-activedescendant="active >= 0 ? `${id}-item-${active}` : undefined"
        @keydown="onMenuKey"
        @contextmenu.prevent
      >
        <template v-for="(item, i) in items" :key="i">
          <div v-if="item.separator" class="rk-ctx__sep" role="separator" />
          <div v-else-if="item.heading" class="rk-ctx__heading" role="presentation">{{ item.heading }}</div>
          <div
            v-else
            :id="`${id}-item-${i}`"
            role="menuitem"
            class="rk-option rk-ctx__item"
            :class="{
              'rk-option--highlighted': i === active,
              'rk-option--disabled': item.disabled,
              'rk-ctx__item--danger': item.danger,
            }"
            :aria-disabled="item.disabled || undefined"
            @mousemove="!item.disabled && (active = i)"
            @mouseleave="active = -1"
            @click="choose(item)"
          >
            <span class="rk-option__icon"><RIcon v-if="item.icon" :name="item.icon" :size="16" /></span>
            <span class="rk-option__label">{{ item.label }}</span>
            <RKbd v-if="item.shortcut" :keys="item.shortcut" class="rk-ctx__kbd" />
          </div>
        </template>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.rk-ctx {
  outline: none;
}
.rk-ctx:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: 2px;
  border-radius: var(--rk-radius);
}
.rk-ctx__menu {
  position: fixed;
  z-index: 1000;
  outline: none;
  transform-origin: top left;
}
.rk-ctx__item {
  min-height: 34px;
  font-size: 0.9rem;
}
.rk-ctx__item--danger,
.rk-ctx__item--danger .rk-option__icon {
  color: var(--rk-danger);
}
.rk-ctx__item--danger.rk-option--highlighted {
  background: color-mix(in srgb, var(--rk-danger) 12%, transparent);
}
.rk-ctx__kbd {
  margin-left: auto;
  transform: scale(0.9);
  transform-origin: right;
}
.rk-ctx__sep {
  height: 1px;
  margin: 6px -6px;
  background: var(--rk-rule);
}
.rk-ctx__heading {
  padding: 8px 10px 4px;
  font-family: var(--rk-font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--rk-muted);
}
</style>
