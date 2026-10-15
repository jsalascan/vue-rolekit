<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { RIcon } from '../lib'
import { findNavItemForRoute, navItems } from './nav-data'

const route = useRoute()

const currentIndex = computed(() => {
  const item = findNavItemForRoute(route.name, route.path)
  return item ? navItems.indexOf(item) : -1
})
const prev = computed(() => (currentIndex.value > 0 ? navItems[currentIndex.value - 1] : null))
const next = computed(() =>
  currentIndex.value !== -1 && currentIndex.value < navItems.length - 1 ? navItems[currentIndex.value + 1] : null
)
</script>

<template>
  <nav v-if="currentIndex !== -1" class="pager" aria-label="Componente anterior y siguiente">
    <RouterLink v-if="prev" :to="prev.path" class="pager__link">
      <span class="pager__hint"><RIcon name="arrow-right" :size="13" class="pager__back" /> Anterior</span>
      <span class="pager__label">{{ prev.label }}</span>
    </RouterLink>
    <span v-else />
    <RouterLink v-if="next" :to="next.path" class="pager__link pager__link--next">
      <span class="pager__hint">Siguiente <RIcon name="arrow-right" :size="13" /></span>
      <span class="pager__label">{{ next.label }}</span>
    </RouterLink>
  </nav>
</template>

<style scoped>
.pager {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 72px;
}
.pager__link {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  padding: 18px 20px;
  border: 1px solid var(--rk-rule);
  border-radius: 18px;
  background: var(--rk-surface);
  color: var(--rk-fg);
  text-decoration: none;
  transition: transform 220ms var(--rk-ease), border-color 220ms var(--rk-ease);
}
.pager__link:hover {
  transform: translateY(-3px);
  border-color: var(--rk-accent-ink);
}
.pager__link--next {
  text-align: right;
  align-items: flex-end;
}
.pager__hint {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--rk-font-mono);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--rk-muted);
}
.pager__back {
  transform: rotate(180deg);
}
.pager__label {
  font-family: var(--rk-font-display);
  font-weight: 900;
  font-size: 1.25rem;
  letter-spacing: -0.04em;
}
</style>
