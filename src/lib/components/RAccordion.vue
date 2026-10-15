<script setup lang="ts">
import { useId } from 'vue'
import RIcon from './RIcon.vue'
import type { AccordionItem } from '../types'

const props = withDefaults(
  defineProps<{
    modelValue: string[]
    items: AccordionItem[]
    /** Si es false, abrir uno cierra los demás. */
    multiple?: boolean
    /** separated: cada panel es una tarjeta · flush: solo líneas */
    variant?: 'separated' | 'flush'
  }>(),
  { multiple: true, variant: 'separated' }
)

const emit = defineEmits<{ 'update:modelValue': [value: string[]] }>()

const id = useId()

function toggle(item: AccordionItem) {
  if (item.disabled) return
  const isOpen = props.modelValue.includes(item.id)
  if (isOpen) emit('update:modelValue', props.modelValue.filter((i) => i !== item.id))
  else emit('update:modelValue', props.multiple ? [...props.modelValue, item.id] : [item.id])
}

function onKeydown(e: KeyboardEvent) {
  if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return
  const triggers = [...(e.currentTarget as HTMLElement).querySelectorAll<HTMLElement>('.rk-accordion__trigger:not(:disabled)')]
  const i = triggers.indexOf(document.activeElement as HTMLElement)
  if (i < 0) return
  e.preventDefault()
  const next =
    e.key === 'Home' ? 0 : e.key === 'End' ? triggers.length - 1 : (i + (e.key === 'ArrowDown' ? 1 : -1) + triggers.length) % triggers.length
  triggers[next]?.focus()
}
</script>

<template>
  <div class="rk-accordion" :class="`rk-accordion--${variant}`" @keydown="onKeydown">
    <div
      v-for="item in items"
      :key="item.id"
      class="rk-accordion__item"
      :class="{ 'rk-accordion__item--open': modelValue.includes(item.id) }"
    >
      <h3 class="rk-accordion__heading">
        <button
          :id="`${id}-${item.id}-trigger`"
          type="button"
          class="rk-accordion__trigger"
          :aria-expanded="modelValue.includes(item.id)"
          :aria-controls="`${id}-${item.id}-panel`"
          :disabled="item.disabled"
          @click="toggle(item)"
        >
          <span v-if="item.icon" class="rk-accordion__icon"><RIcon :name="item.icon" :size="17" /></span>
          <span class="rk-accordion__titles">
            <span class="rk-accordion__title">{{ item.title }}</span>
            <span v-if="item.subtitle" class="rk-accordion__subtitle">{{ item.subtitle }}</span>
          </span>
          <span class="rk-accordion__chevron"><RIcon name="plus" :size="16" :stroke-width="2.2" /></span>
        </button>
      </h3>
      <div
        :id="`${id}-${item.id}-panel`"
        class="rk-accordion__panel"
        role="region"
        :aria-labelledby="`${id}-${item.id}-trigger`"
        :inert="!modelValue.includes(item.id) || undefined"
      >
        <div class="rk-accordion__inner">
          <div class="rk-accordion__body">
            <slot :name="item.id" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.rk-accordion {
  display: flex;
  flex-direction: column;
  width: 100%;
  font-family: var(--rk-font-sans);
}
.rk-accordion--separated {
  gap: 8px;
}
.rk-accordion--separated .rk-accordion__item {
  border: 1px solid var(--rk-rule);
  border-radius: var(--rk-radius-lg);
  background: var(--rk-surface);
  box-shadow: var(--rk-shadow-sm);
  transition: border-color var(--rk-dur) var(--rk-ease);
}
.rk-accordion--separated .rk-accordion__item--open {
  border-color: color-mix(in srgb, var(--rk-muted) 45%, var(--rk-rule));
}
.rk-accordion--flush .rk-accordion__item {
  border-bottom: 1px solid var(--rk-rule);
}
.rk-accordion__heading {
  margin: 0;
  font: inherit;
}
.rk-accordion__trigger {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 16px 18px;
  border: 0;
  border-radius: inherit;
  background: none;
  color: var(--rk-fg);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.rk-accordion--flush .rk-accordion__trigger {
  padding-inline: 2px;
}
.rk-accordion__trigger:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.rk-accordion__trigger:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: -2px;
  border-radius: var(--rk-radius-lg);
}
.rk-accordion__icon {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  border-radius: 10px;
  background: var(--rk-surface-2);
}
.rk-accordion__titles {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.rk-accordion__title {
  font-size: 0.975rem;
  font-weight: 600;
}
.rk-accordion__subtitle {
  font-size: 0.8125rem;
  color: var(--rk-muted);
}
.rk-accordion__chevron {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--rk-surface-2);
  color: var(--rk-muted);
  transition:
    transform var(--rk-dur-slow) var(--rk-ease),
    background-color var(--rk-dur) var(--rk-ease),
    color var(--rk-dur) var(--rk-ease);
}
.rk-accordion__item--open .rk-accordion__chevron {
  transform: rotate(45deg);
  background: var(--rk-accent);
  color: var(--rk-on-accent);
}
/* Altura animada sin medir: la fila de la rejilla pasa de 0fr a 1fr. */
.rk-accordion__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--rk-dur-slow) var(--rk-ease);
}
.rk-accordion__item--open .rk-accordion__panel {
  grid-template-rows: 1fr;
}
.rk-accordion__inner {
  overflow: hidden;
  min-height: 0;
}
.rk-accordion__body {
  padding: 0 18px 18px;
  color: var(--rk-muted);
  font-size: 0.9375rem;
  line-height: 1.6;
  opacity: 0;
  transform: translateY(-4px);
  transition:
    opacity var(--rk-dur) var(--rk-ease),
    transform var(--rk-dur-slow) var(--rk-ease);
}
.rk-accordion__item:has(.rk-accordion__icon) .rk-accordion__body {
  padding-left: 64px;
}
.rk-accordion--flush .rk-accordion__body {
  padding-inline: 2px;
}
.rk-accordion__item--open .rk-accordion__body {
  opacity: 1;
  transform: none;
}
@media (prefers-reduced-motion: reduce) {
  .rk-accordion__panel,
  .rk-accordion__body,
  .rk-accordion__chevron {
    transition: none;
  }
}
</style>
