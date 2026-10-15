<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useId } from 'vue'
import RIcon from './RIcon.vue'
import { useScrollLock } from '../composables/useScrollLock'
import { useFocusTrap } from '../composables/useFocusTrap'

const props = withDefaults(
  defineProps<{
    modelValue: boolean
    title?: string
    description?: string
    side?: 'right' | 'left' | 'bottom'
    size?: 'sm' | 'md' | 'lg'
    dismissible?: boolean
  }>(),
  { side: 'right', size: 'md', dismissible: true }
)

const emit = defineEmits<{ 'update:modelValue': [value: boolean]; close: [] }>()

const id = useId()
const panelEl = ref<HTMLElement | null>(null)

function close() {
  emit('update:modelValue', false)
  emit('close')
}
function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.modelValue && props.dismissible) close()
}

useScrollLock(() => props.modelValue)
useFocusTrap(panelEl, () => props.modelValue)
onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition :name="`rk-drawer-${side}`">
      <div v-if="modelValue" class="rk-drawer-overlay" @mousedown.self="dismissible && close()">
        <aside
          ref="panelEl"
          class="rk-drawer"
          :class="[`rk-drawer--${side}`, `rk-drawer--${size}`]"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="title ? `${id}-title` : undefined"
          tabindex="-1"
        >
          <span v-if="side === 'bottom'" class="rk-drawer__grip" aria-hidden="true" />
          <header class="rk-drawer__header">
            <div class="rk-drawer__titles">
              <h2 v-if="title" :id="`${id}-title`" class="rk-drawer__title">{{ title }}</h2>
              <p v-if="description" class="rk-drawer__desc">{{ description }}</p>
            </div>
            <button type="button" class="rk-drawer__close" aria-label="Cerrar" @click="close">
              <RIcon name="x" :size="18" />
            </button>
          </header>
          <div class="rk-drawer__body"><slot :close="close" /></div>
          <footer v-if="$slots.footer" class="rk-drawer__footer"><slot name="footer" :close="close" /></footer>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.rk-drawer-overlay {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: var(--rk-overlay);
  backdrop-filter: blur(3px);
}
.rk-drawer {
  --_w: 420px;
  position: absolute;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  background: var(--rk-surface);
  color: var(--rk-fg);
  font-family: var(--rk-font-sans);
  box-shadow: var(--rk-shadow-pop);
  outline: none;
}
.rk-drawer--sm { --_w: 340px; }
.rk-drawer--lg { --_w: 620px; }
.rk-drawer--right,
.rk-drawer--left {
  top: 10px;
  bottom: 10px;
  width: min(var(--_w), calc(100vw - 20px));
  border: 1px solid var(--rk-rule);
  border-radius: 22px;
}
.rk-drawer--right { right: 10px; }
.rk-drawer--left { left: 10px; }
.rk-drawer--bottom {
  left: 0;
  right: 0;
  bottom: 0;
  max-height: 85dvh;
  border-top: 1px solid var(--rk-rule);
  border-radius: 24px 24px 0 0;
}
.rk-drawer__grip {
  width: 40px;
  height: 5px;
  margin: 10px auto 0;
  border-radius: 3px;
  background: var(--rk-surface-3);
}
.rk-drawer__header {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 22px 22px 14px;
}
.rk-drawer__titles {
  flex: 1;
}
.rk-drawer__title {
  margin: 0;
  font-family: var(--rk-font-display);
  font-weight: 900;
  font-size: 1.375rem;
  letter-spacing: -0.035em;
  line-height: 1.15;
}
.rk-drawer__desc {
  margin: 6px 0 0;
  font-size: 0.9rem;
  color: var(--rk-muted);
}
.rk-drawer__close {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--rk-surface-2);
  color: var(--rk-muted);
  cursor: pointer;
  transition: transform 200ms var(--rk-ease), color var(--rk-dur) var(--rk-ease);
}
.rk-drawer__close:hover {
  color: var(--rk-fg);
  transform: rotate(90deg);
}
.rk-drawer__close:focus-visible {
  outline: 2px solid var(--rk-focus);
}
.rk-drawer__body {
  flex: 1;
  overflow-y: auto;
  padding: 4px 22px 22px;
  font-size: 0.9375rem;
  line-height: 1.6;
}
.rk-drawer__footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 14px 22px;
  border-top: 1px solid var(--rk-rule);
}

[class*='rk-drawer-'][class*='-enter-active'],
[class*='rk-drawer-'][class*='-leave-active'] {
  transition: opacity 260ms var(--rk-ease);
}
[class*='-enter-active'] > .rk-drawer {
  transition: transform 420ms var(--rk-ease);
}
[class*='-leave-active'] > .rk-drawer {
  transition: transform 240ms var(--rk-ease);
}
[class*='rk-drawer-'][class*='-enter-from'],
[class*='rk-drawer-'][class*='-leave-to'] {
  opacity: 0;
}
.rk-drawer-right-enter-from > .rk-drawer,
.rk-drawer-right-leave-to > .rk-drawer {
  transform: translateX(calc(100% + 20px));
}
.rk-drawer-left-enter-from > .rk-drawer,
.rk-drawer-left-leave-to > .rk-drawer {
  transform: translateX(calc(-100% - 20px));
}
.rk-drawer-bottom-enter-from > .rk-drawer,
.rk-drawer-bottom-leave-to > .rk-drawer {
  transform: translateY(100%);
}
@media (prefers-reduced-motion: reduce) {
  [class*='-enter-active'] > .rk-drawer,
  [class*='-leave-active'] > .rk-drawer {
    transition: none;
  }
}
</style>
