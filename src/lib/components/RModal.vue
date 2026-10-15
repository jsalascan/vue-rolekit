<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useId } from 'vue'
import RIcon from './RIcon.vue'
import { useScrollLock } from '../composables/useScrollLock'
import { useFocusTrap } from '../composables/useFocusTrap'
import type { IconName } from '../types'

const props = withDefaults(
  defineProps<{
    modelValue: boolean
    title?: string
    description?: string
    icon?: IconName
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
    /** Cerrar al pulsar fuera. */
    dismissible?: boolean
    hideClose?: boolean
  }>(),
  { size: 'md', dismissible: true, hideClose: false }
)

const emit = defineEmits<{ 'update:modelValue': [value: boolean]; close: [] }>()

const id = useId()
const dialogEl = ref<HTMLElement | null>(null)
const shake = ref(false)

function close() {
  emit('update:modelValue', false)
  emit('close')
}
function onOverlay() {
  if (props.dismissible) return close()
  // Si no se puede cerrar desde fuera, un pequeño rebote lo indica.
  shake.value = false
  requestAnimationFrame(() => (shake.value = true))
}
function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && props.modelValue) onOverlay()
}

useScrollLock(() => props.modelValue)
useFocusTrap(dialogEl, () => props.modelValue)
onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition name="rk-modal">
      <div v-if="modelValue" class="rk-modal-overlay" @mousedown.self="onOverlay">
        <div
          ref="dialogEl"
          class="rk-modal"
          :class="[`rk-modal--${size}`, { 'rk-modal--shake': shake }]"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="title ? `${id}-title` : undefined"
          :aria-describedby="description ? `${id}-desc` : undefined"
          tabindex="-1"
          @animationend="shake = false"
        >
          <header v-if="title || icon || !hideClose" class="rk-modal__header">
            <span v-if="icon" class="rk-modal__icon"><RIcon :name="icon" :size="20" /></span>
            <div class="rk-modal__titles">
              <h2 v-if="title" :id="`${id}-title`" class="rk-modal__title">{{ title }}</h2>
              <p v-if="description" :id="`${id}-desc`" class="rk-modal__desc">{{ description }}</p>
            </div>
            <button v-if="!hideClose" type="button" class="rk-modal__close" aria-label="Cerrar" @click="close">
              <RIcon name="x" :size="18" />
            </button>
          </header>
          <div v-if="$slots.default" class="rk-modal__body">
            <slot :close="close" />
          </div>
          <footer v-if="$slots.footer" class="rk-modal__footer">
            <slot name="footer" :close="close" />
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.rk-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: var(--rk-overlay);
  backdrop-filter: blur(4px);
}
.rk-modal {
  --_w: 520px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: var(--_w);
  max-height: calc(100dvh - 48px);
  overflow: hidden;
  border: 1px solid var(--rk-rule);
  border-radius: 22px;
  background: var(--rk-surface);
  color: var(--rk-fg);
  font-family: var(--rk-font-sans);
  box-shadow: var(--rk-shadow-pop);
  outline: none;
}
.rk-modal--sm { --_w: 400px; }
.rk-modal--lg { --_w: 720px; }
.rk-modal--xl { --_w: 960px; }
.rk-modal--full { --_w: 100%; height: 100%; }
.rk-modal__header {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 22px 22px 0;
}
.rk-modal__icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  border-radius: 12px;
  background: var(--rk-accent);
  color: var(--rk-on-accent);
}
.rk-modal__titles {
  flex: 1;
  min-width: 0;
  padding-top: 2px;
}
.rk-modal__title {
  margin: 0;
  font-family: var(--rk-font-display);
  font-size: 1.375rem;
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.035em;
}
.rk-modal__desc {
  margin: 6px 0 0;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--rk-muted);
}
.rk-modal__close {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  margin: -4px -6px 0 0;
  flex-shrink: 0;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--rk-surface-2);
  color: var(--rk-muted);
  cursor: pointer;
  transition: color var(--rk-dur) var(--rk-ease), background-color var(--rk-dur) var(--rk-ease), transform 200ms var(--rk-ease);
}
.rk-modal__close:hover {
  color: var(--rk-fg);
  background: var(--rk-surface-3);
  transform: rotate(90deg);
}
.rk-modal__close:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: 2px;
}
.rk-modal__body {
  flex: 1;
  overflow-y: auto;
  padding: 18px 22px 22px;
  font-size: 0.9375rem;
  line-height: 1.6;
}
.rk-modal__footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 14px 22px;
  border-top: 1px solid var(--rk-rule);
  background: color-mix(in srgb, var(--rk-surface-2) 50%, var(--rk-surface));
}
.rk-modal--shake {
  animation: rk-modal-shake 360ms var(--rk-ease);
}
@keyframes rk-modal-shake {
  30% { transform: scale(1.02); }
  60% { transform: scale(0.99); }
}

.rk-modal-enter-active,
.rk-modal-leave-active {
  transition: opacity 220ms var(--rk-ease), backdrop-filter 220ms var(--rk-ease);
}
.rk-modal-enter-active .rk-modal {
  transition: transform 360ms cubic-bezier(0.34, 1.3, 0.64, 1), opacity 220ms var(--rk-ease);
}
.rk-modal-leave-active .rk-modal {
  transition: transform 180ms var(--rk-ease), opacity 160ms var(--rk-ease);
}
.rk-modal-enter-from,
.rk-modal-leave-to {
  opacity: 0;
  backdrop-filter: blur(0);
}
.rk-modal-enter-from .rk-modal,
.rk-modal-leave-to .rk-modal {
  opacity: 0;
  transform: translateY(14px) scale(0.96);
}
@media (max-width: 560px) {
  .rk-modal-overlay {
    align-items: flex-end;
    padding: 0;
  }
  .rk-modal {
    max-width: none;
    border-radius: 22px 22px 0 0;
  }
  .rk-modal-enter-from .rk-modal,
  .rk-modal-leave-to .rk-modal {
    transform: translateY(100%);
  }
}
@media (prefers-reduced-motion: reduce) {
  .rk-modal-enter-active .rk-modal,
  .rk-modal-leave-active .rk-modal {
    transition: opacity 150ms linear;
  }
  .rk-modal-enter-from .rk-modal,
  .rk-modal-leave-to .rk-modal,
  .rk-modal--shake {
    transform: none;
    animation: none;
  }
}
</style>
