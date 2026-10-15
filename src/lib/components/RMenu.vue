<script setup lang="ts">
import { computed, nextTick, ref, useId } from 'vue'
import RIcon from './RIcon.vue'
import { useClickOutside } from '../composables/useClickOutside'
import type { MenuItem } from '../types'

const props = withDefaults(
  defineProps<{
    items: MenuItem[]
    placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'
    width?: string
  }>(),
  { placement: 'bottom-start', width: '232px' }
)

const emit = defineEmits<{ select: [item: MenuItem] }>()

defineSlots<{
  trigger(props: {
    open: boolean
    toggle: () => void
    props: Record<string, unknown>
  }): unknown
}>()

const id = useId()
const open = ref(false)
const active = ref(-1)
const rootEl = ref<HTMLElement | null>(null)
const menuEl = ref<HTMLElement | null>(null)

const actionable = computed(() =>
  props.items.map((it, i) => ({ it, i })).filter(({ it }) => !it.separator && !it.heading && !it.disabled)
)

function show(focusFirst = true) {
  open.value = true
  active.value = focusFirst ? (actionable.value[0]?.i ?? -1) : -1
  nextTick(() => menuEl.value?.focus())
}
function hide(refocus = true) {
  if (!open.value) return
  open.value = false
  if (refocus) rootEl.value?.querySelector<HTMLElement>('[aria-haspopup="menu"]')?.focus()
}
function toggle() {
  if (open.value) hide()
  else show(false)
}
function choose(item: MenuItem) {
  if (item.disabled || item.separator || item.heading) return
  item.onSelect?.()
  emit('select', item)
  hide()
}
function move(dir: 1 | -1) {
  const list = actionable.value
  if (!list.length) return
  const pos = list.findIndex((x) => x.i === active.value)
  active.value = list[(pos + dir + list.length) % list.length].i
}

let typed = ''
let typedTimer: ReturnType<typeof setTimeout> | undefined
function onMenuKeydown(e: KeyboardEvent) {
  switch (e.key) {
    case 'ArrowDown':
      e.preventDefault()
      return move(1)
    case 'ArrowUp':
      e.preventDefault()
      return move(-1)
    case 'Home':
      e.preventDefault()
      active.value = actionable.value[0]?.i ?? -1
      return
    case 'End':
      e.preventDefault()
      active.value = actionable.value.at(-1)?.i ?? -1
      return
    case 'Enter':
    case ' ':
      e.preventDefault()
      if (props.items[active.value]) choose(props.items[active.value])
      return
    case 'Escape':
      e.preventDefault()
      return hide()
    case 'Tab':
      return hide(false)
  }
  if (e.key.length === 1) {
    typed += e.key.toLowerCase()
    clearTimeout(typedTimer)
    typedTimer = setTimeout(() => (typed = ''), 500)
    const hit = actionable.value.find(({ it }) => it.label?.toLowerCase().startsWith(typed))
    if (hit) active.value = hit.i
  }
}
function onTriggerKeydown(e: KeyboardEvent) {
  if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    show(true)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    show(false)
    active.value = actionable.value.at(-1)?.i ?? -1
  }
}

const triggerProps = computed(() => ({
  'aria-haspopup': 'menu',
  'aria-expanded': open.value,
  'aria-controls': `${id}-menu`,
  onKeydown: onTriggerKeydown,
}))

useClickOutside([rootEl], () => hide(false))
</script>

<template>
  <div ref="rootEl" class="rk-menu" :class="`rk-menu--${placement}`">
    <slot name="trigger" :open="open" :toggle="toggle" :props="triggerProps" />
    <Transition name="rk-pop">
      <div
        v-if="open"
        :id="`${id}-menu`"
        ref="menuEl"
        class="rk-panel rk-menu__panel"
        role="menu"
        tabindex="-1"
        :style="{ width }"
        :aria-activedescendant="active >= 0 ? `${id}-item-${active}` : undefined"
        @keydown="onMenuKeydown"
      >
        <template v-for="(item, i) in items" :key="i">
          <div v-if="item.separator" class="rk-menu__sep" role="separator" />
          <div v-else-if="item.heading" class="rk-menu__heading" role="presentation">{{ item.heading }}</div>
          <div
            v-else
            :id="`${id}-item-${i}`"
            role="menuitem"
            class="rk-option rk-menu__item"
            :class="{
              'rk-option--highlighted': i === active,
              'rk-option--disabled': item.disabled,
              'rk-menu__item--danger': item.danger,
            }"
            :aria-disabled="item.disabled || undefined"
            @mousemove="!item.disabled && (active = i)"
            @mouseleave="active = -1"
            @click="choose(item)"
          >
            <span v-if="item.icon" class="rk-option__icon"><RIcon :name="item.icon" :size="16" /></span>
            <span class="rk-option__label">{{ item.label }}</span>
            <span v-if="item.shortcut" class="rk-menu__shortcut">{{ item.shortcut }}</span>
          </div>
        </template>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.rk-menu {
  position: relative;
  display: inline-block;
}
.rk-menu__panel {
  position: absolute;
  z-index: 50;
  outline: none;
}
.rk-menu--bottom-start .rk-menu__panel { top: calc(100% + 6px); left: 0; transform-origin: top left; }
.rk-menu--bottom-end .rk-menu__panel { top: calc(100% + 6px); right: 0; transform-origin: top right; }
.rk-menu--top-start .rk-menu__panel { bottom: calc(100% + 6px); left: 0; transform-origin: bottom left; }
.rk-menu--top-end .rk-menu__panel { bottom: calc(100% + 6px); right: 0; transform-origin: bottom right; }
.rk-menu__item {
  font-size: 0.9rem;
  min-height: 34px;
}
.rk-menu__item--danger,
.rk-menu__item--danger .rk-option__icon {
  color: var(--rk-danger);
}
.rk-menu__item--danger.rk-option--highlighted {
  background: color-mix(in srgb, var(--rk-danger) 12%, transparent);
}
.rk-menu__shortcut {
  font-family: var(--rk-font-mono);
  font-size: 0.72rem;
  color: var(--rk-muted);
  letter-spacing: 0.04em;
}
.rk-menu__sep {
  height: 1px;
  margin: 6px -6px;
  background: var(--rk-rule);
}
.rk-menu__heading {
  padding: 8px 10px 4px;
  font-family: var(--rk-font-mono);
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--rk-muted);
}
</style>
