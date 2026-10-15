<script setup lang="ts">
import { computed } from 'vue'
import RAvatar from './RAvatar.vue'

const props = withDefaults(
  defineProps<{
    people: { name: string; src?: string }[]
    /** Cuántos se muestran antes del contador +N. */
    max?: number
    size?: 'xs' | 'sm' | 'md' | 'lg'
  }>(),
  { max: 4, size: 'md' }
)

const visible = computed(() => props.people.slice(0, props.max))
const rest = computed(() => props.people.length - visible.value.length)
</script>

<template>
  <span class="rk-avatar-group" :class="`rk-avatar-group--${size}`" role="group" :aria-label="`${people.length} personas`">
    <RAvatar v-for="p in visible" :key="p.name" :name="p.name" :src="p.src" :size="size" class="rk-avatar-group__item" />
    <span v-if="rest > 0" class="rk-avatar-group__item rk-avatar-group__rest" :title="people.slice(max).map((p) => p.name).join(', ')">
      +{{ rest }}
    </span>
  </span>
</template>

<style scoped>
.rk-avatar-group {
  --_s: 40px;
  display: inline-flex;
  align-items: center;
}
.rk-avatar-group--xs { --_s: 24px; --_o: -0.08; }
.rk-avatar-group--sm { --_s: 32px; --_o: -0.1; }
.rk-avatar-group--lg { --_s: 52px; }
.rk-avatar-group__item {
  /* Solape por tamaño: en pequeño las iniciales ocupan más proporción del círculo. */
  margin-left: calc(var(--_s) * var(--_o, -0.16));
  box-shadow: 0 0 0 2px var(--rk-surface);
  transition: transform 200ms var(--rk-ease);
}
.rk-avatar-group__item:first-child {
  margin-left: 0;
}
.rk-avatar-group__item:hover {
  transform: translateY(-3px);
  z-index: 1;
}
.rk-avatar-group__rest {
  display: inline-grid;
  place-items: center;
  width: var(--_s);
  height: var(--_s);
  border-radius: 50%;
  background: var(--rk-surface-3);
  color: var(--rk-fg);
  font-family: var(--rk-font-sans);
  font-size: calc(var(--_s) * 0.32);
  font-weight: 700;
}
</style>
