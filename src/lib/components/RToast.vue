<script setup lang="ts">
import RIcon from './RIcon.vue'
import { useToast } from '../composables/useToast'
import type { IconName, ToastItem } from '../types'

withDefaults(
  defineProps<{
    position?: 'top-right' | 'top-center' | 'bottom-right' | 'bottom-center' | 'bottom-left' | 'top-left'
  }>(),
  { position: 'bottom-right' }
)

const { toasts, dismiss, pause, resume } = useToast()

const ICONS: Record<string, IconName> = {
  info: 'info',
  success: 'check-circle',
  warning: 'alert-triangle',
  danger: 'alert-circle',
}

function act(t: ToastItem) {
  t.action?.onClick()
  dismiss(t.id)
}
</script>

<template>
  <Teleport to="body">
    <section class="rk-toaster" :class="`rk-toaster--${position}`" aria-label="Notificaciones">
      <TransitionGroup name="rk-toast" tag="ol" class="rk-toaster__list">
        <li
          v-for="t in toasts"
          :key="t.id"
          class="rk-toast"
          :class="`rk-toast--${t.variant}`"
          :role="t.variant === 'danger' ? 'alert' : 'status'"
          @mouseenter="pause(t.id)"
          @mouseleave="resume(t.id)"
          @focusin="pause(t.id)"
          @focusout="resume(t.id)"
        >
          <span class="rk-toast__icon" aria-hidden="true">
            <span v-if="t.variant === 'loading'" class="rk-toast__spinner" />
            <RIcon v-else :name="ICONS[t.variant]" :size="17" />
          </span>
          <div class="rk-toast__body">
            <p v-if="t.title" class="rk-toast__title">{{ t.title }}</p>
            <p class="rk-toast__message">{{ t.message }}</p>
          </div>
          <button v-if="t.action" type="button" class="rk-toast__action" @click="act(t)">{{ t.action.label }}</button>
          <button type="button" class="rk-toast__close" aria-label="Cerrar notificación" @click="dismiss(t.id)">
            <RIcon name="x" :size="14" />
          </button>
          <span
            v-if="t.duration > 0"
            :key="t.createdAt"
            class="rk-toast__timer"
            :style="{ animationDuration: `${t.duration}ms` }"
            aria-hidden="true"
          />
        </li>
      </TransitionGroup>
    </section>
  </Teleport>
</template>

<style scoped>
.rk-toaster {
  position: fixed;
  z-index: 400;
  width: 380px;
  max-width: calc(100vw - 32px);
  pointer-events: none;
}
.rk-toaster--top-right { top: 20px; right: 20px; }
.rk-toaster--top-left { top: 20px; left: 20px; }
.rk-toaster--top-center { top: 20px; left: 50%; transform: translateX(-50%); }
.rk-toaster--bottom-right { bottom: 20px; right: 20px; }
.rk-toaster--bottom-left { bottom: 20px; left: 20px; }
.rk-toaster--bottom-center { bottom: 20px; left: 50%; transform: translateX(-50%); }
.rk-toaster__list {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.rk-toaster--bottom-right .rk-toaster__list,
.rk-toaster--bottom-left .rk-toaster__list,
.rk-toaster--bottom-center .rk-toaster__list {
  flex-direction: column-reverse;
}
.rk-toast {
  --_c: var(--rk-info);
  position: relative;
  box-sizing: border-box;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
  padding: 14px 14px 14px 14px;
  overflow: hidden;
  border: 1px solid var(--rk-rule);
  border-radius: var(--rk-radius-lg);
  background: var(--rk-surface);
  color: var(--rk-fg);
  font-family: var(--rk-font-sans);
  box-shadow: var(--rk-shadow-pop);
  pointer-events: auto;
}
.rk-toast--success { --_c: var(--rk-success); }
.rk-toast--warning { --_c: var(--rk-warning); }
.rk-toast--danger { --_c: var(--rk-danger); }
.rk-toast--loading { --_c: var(--rk-accent-ink); }
.rk-toast__icon {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  border-radius: 9px;
  background: color-mix(in srgb, var(--_c) 14%, transparent);
  color: var(--_c);
}
.rk-toast__spinner {
  width: 15px;
  height: 15px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: rk-spin 0.7s linear infinite;
}
.rk-toast__body {
  flex: 1;
  min-width: 0;
  padding-top: 5px;
}
.rk-toast__title {
  margin: 0 0 2px;
  font-size: 0.9rem;
  font-weight: 700;
}
.rk-toast__message {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.45;
  color: var(--rk-muted);
}
.rk-toast__title + .rk-toast__message {
  font-size: 0.85rem;
}
.rk-toast:not(:has(.rk-toast__title)) .rk-toast__message {
  color: var(--rk-fg);
}
.rk-toast__action {
  align-self: center;
  height: 30px;
  padding: 0 12px;
  border: 0;
  border-radius: var(--rk-radius-pill);
  background: var(--rk-fg);
  color: var(--rk-bg);
  font: inherit;
  font-size: 0.8125rem;
  font-weight: 700;
  cursor: pointer;
}
.rk-toast__action:hover {
  background: color-mix(in srgb, var(--rk-fg) 85%, var(--rk-bg));
}
.rk-toast__close {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--rk-muted);
  cursor: pointer;
}
.rk-toast__close:hover {
  background: var(--rk-surface-2);
  color: var(--rk-fg);
}
.rk-toast__action:focus-visible,
.rk-toast__close:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: 1px;
}
.rk-toast__timer {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 2px;
  width: 100%;
  background: var(--_c);
  opacity: 0.6;
  transform-origin: left;
  animation: rk-toast-timer linear forwards;
}
.rk-toast:hover .rk-toast__timer,
.rk-toast:focus-within .rk-toast__timer {
  animation-play-state: paused;
}
@keyframes rk-toast-timer {
  from { transform: scaleX(1); }
  to { transform: scaleX(0); }
}

.rk-toast-enter-active {
  transition:
    opacity 260ms var(--rk-ease),
    transform 420ms cubic-bezier(0.34, 1.4, 0.64, 1);
}
.rk-toast-leave-active {
  transition:
    opacity 180ms var(--rk-ease),
    transform 220ms var(--rk-ease);
}
.rk-toast-enter-from {
  opacity: 0;
  transform: translateY(16px) scale(0.94);
}
.rk-toaster--top-right .rk-toast-enter-from,
.rk-toaster--top-left .rk-toast-enter-from,
.rk-toaster--top-center .rk-toast-enter-from {
  transform: translateY(-16px) scale(0.94);
}
.rk-toast-leave-to {
  opacity: 0;
  transform: translateX(24px) scale(0.96);
}
.rk-toast-move {
  transition: transform 320ms var(--rk-ease);
}
.rk-toast-leave-active {
  position: absolute;
  width: 100%;
}
@media (prefers-reduced-motion: reduce) {
  .rk-toast-enter-active,
  .rk-toast-leave-active,
  .rk-toast-move {
    transition: opacity 150ms linear;
  }
  .rk-toast-enter-from,
  .rk-toast-leave-to {
    transform: none !important;
  }
}
</style>
