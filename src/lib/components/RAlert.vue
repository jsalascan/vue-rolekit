<script setup lang="ts">
import { computed } from 'vue'
import RIcon from './RIcon.vue'
import type { IconName } from '../types'

const props = withDefaults(
  defineProps<{
    tone?: 'info' | 'success' | 'warning' | 'danger' | 'neutral'
    variant?: 'soft' | 'outline' | 'accent'
    title?: string
    /** Icono propio; `false` lo quita. */
    icon?: IconName | false
    closable?: boolean
  }>(),
  { tone: 'info', variant: 'soft', closable: false, icon: undefined }
)

const emit = defineEmits<{ close: [] }>()

const ICONS: Record<string, IconName> = {
  info: 'info',
  success: 'check-circle',
  warning: 'alert-triangle',
  danger: 'alert-circle',
  neutral: 'bell',
}
const iconName = computed(() => (props.icon === false ? null : (props.icon ?? ICONS[props.tone])))
</script>

<template>
  <div
    class="rk-alert"
    :class="[`rk-alert--${tone}`, `rk-alert--${variant}`]"
    :role="tone === 'danger' || tone === 'warning' ? 'alert' : 'status'"
  >
    <span v-if="iconName" class="rk-alert__icon"><RIcon :name="iconName" :size="18" /></span>
    <div class="rk-alert__content">
      <p v-if="title" class="rk-alert__title">{{ title }}</p>
      <div v-if="$slots.default" class="rk-alert__body"><slot /></div>
      <div v-if="$slots.actions" class="rk-alert__actions"><slot name="actions" /></div>
    </div>
    <button v-if="closable" type="button" class="rk-alert__close" aria-label="Cerrar aviso" @click="emit('close')">
      <RIcon name="x" :size="16" />
    </button>
  </div>
</template>

<style scoped>
/*
 * El tono vive en el chip del icono (relleno sólido, como los chips del portfolio),
 * no en fondos pastel: la superficie es la misma grafito de las tarjetas.
 */
.rk-alert {
  --_c: var(--rk-info);
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px 18px;
  border: 1px solid var(--rk-rule);
  border-radius: var(--rk-radius-lg);
  background: var(--rk-surface);
  font-family: var(--rk-font-sans);
  color: var(--rk-fg);
}
.rk-alert--success { --_c: var(--rk-success); }
.rk-alert--warning { --_c: var(--rk-warning); }
.rk-alert--danger { --_c: var(--rk-danger); }
.rk-alert--neutral { --_c: var(--rk-fg); }
.rk-alert--outline {
  background: transparent;
  border-style: dashed;
  border-color: color-mix(in srgb, var(--rk-fg) 22%, transparent);
}
.rk-alert--accent {
  border-color: var(--rk-accent);
  background: var(--rk-accent);
  color: var(--rk-on-accent);
}
.rk-alert__icon {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  border-radius: 10px;
  background: var(--_c);
  color: var(--rk-bg);
}
.rk-alert--neutral .rk-alert__icon {
  background: var(--rk-surface-3);
  color: var(--rk-fg);
}
.rk-alert--accent .rk-alert__icon {
  background: var(--rk-on-accent);
  color: var(--rk-accent);
}
.rk-alert__icon :deep(svg) {
  display: block;
}
.rk-alert__content {
  flex: 1;
  min-width: 0;
  /* Con título: la primera línea queda centrada con el chip de 32 px. */
  padding-top: 5px;
}
.rk-alert__title {
  margin: 0 0 3px;
  font-weight: 700;
  font-size: 0.9375rem;
  line-height: 22px;
  letter-spacing: -0.005em;
}
.rk-alert__body {
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--rk-muted);
}
.rk-alert__content:not(:has(.rk-alert__title)) .rk-alert__body {
  line-height: 22px;
}
.rk-alert--accent .rk-alert__body {
  color: color-mix(in srgb, var(--rk-on-accent) 72%, transparent);
}
.rk-alert__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}
.rk-alert__close {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  margin: 1px -6px 0 0;
  padding: 0;
  border: 0;
  border-radius: 9px;
  background: transparent;
  color: inherit;
  opacity: 0.6;
  cursor: pointer;
  transition: opacity var(--rk-dur) var(--rk-ease), background-color var(--rk-dur) var(--rk-ease);
}
.rk-alert__close:hover {
  opacity: 1;
  background: color-mix(in srgb, currentColor 10%, transparent);
}
.rk-alert__close:focus-visible {
  outline: 2px solid var(--rk-focus);
}
</style>
