<script setup lang="ts">
import RIcon from './RIcon.vue'
import type { IconName } from '../types'

withDefaults(
  defineProps<{
    title: string
    description?: string
    icon?: IconName
    size?: 'sm' | 'md'
  }>(),
  { icon: 'inbox', size: 'md' }
)
</script>

<template>
  <div class="rk-empty" :class="`rk-empty--${size}`">
    <span class="rk-empty__icon" aria-hidden="true">
      <RIcon :name="icon" :size="size === 'sm' ? 20 : 26" />
    </span>
    <h3 class="rk-empty__title">{{ title }}</h3>
    <p v-if="description" class="rk-empty__desc">{{ description }}</p>
    <div v-if="$slots.default" class="rk-empty__actions"><slot /></div>
  </div>
</template>

<style scoped>
.rk-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 24px;
  border: 1px dashed var(--rk-rule);
  border-radius: var(--rk-radius-lg);
  text-align: center;
  font-family: var(--rk-font-sans);
  color: var(--rk-fg);
}
.rk-empty--sm {
  padding: 24px 16px;
}
.rk-empty__icon {
  position: relative;
  display: grid;
  place-items: center;
  width: 60px;
  height: 60px;
  margin-bottom: 16px;
  border: 1px solid var(--rk-rule);
  border-radius: 18px;
  background: color-mix(in srgb, var(--rk-fg) 5%, transparent);
  color: var(--rk-muted);
}
/* Punto lima dentro de la esquina: se ve igual sobre cualquier fondo. */
.rk-empty__icon::after {
  content: '';
  position: absolute;
  top: 9px;
  right: 9px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--rk-accent);
  /* En claro el lima casi desaparece: un filo de tinta lo recorta. */
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--rk-accent-ink) 55%, transparent);
}
.rk-empty--sm .rk-empty__icon::after {
  top: 7px;
  right: 7px;
  width: 6px;
  height: 6px;
}
.rk-empty--sm .rk-empty__icon {
  width: 44px;
  height: 44px;
  border-radius: 13px;
  margin-bottom: 12px;
}
.rk-empty__title {
  margin: 0;
  font-family: var(--rk-font-display);
  font-weight: 900;
  font-size: 1.25rem;
  letter-spacing: -0.03em;
}
.rk-empty--sm .rk-empty__title {
  font-size: 1.0625rem;
}
.rk-empty__desc {
  max-width: 42ch;
  margin: 6px 0 0;
  font-size: 0.9rem;
  line-height: 1.55;
  color: var(--rk-muted);
}
.rk-empty__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 20px;
}
</style>
