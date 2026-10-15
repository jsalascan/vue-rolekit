<script setup lang="ts">
import RIcon from './RIcon.vue'
import type { BreadcrumbItem } from '../types'

withDefaults(
  defineProps<{
    items: BreadcrumbItem[]
    separator?: 'chevron' | 'slash'
  }>(),
  { separator: 'chevron' }
)
</script>

<template>
  <nav class="rk-breadcrumb" aria-label="Ruta de navegación">
    <ol class="rk-breadcrumb__list">
      <li v-for="(item, i) in items" :key="i" class="rk-breadcrumb__item">
        <a v-if="item.to && i !== items.length - 1" :href="item.to" class="rk-breadcrumb__link">
          <RIcon v-if="item.icon" :name="item.icon" :size="15" />{{ item.label }}
        </a>
        <span v-else class="rk-breadcrumb__current" :aria-current="i === items.length - 1 ? 'page' : undefined">
          <RIcon v-if="item.icon" :name="item.icon" :size="15" />{{ item.label }}
        </span>
        <RIcon v-if="i !== items.length - 1 && separator === 'chevron'" name="chevron-right" :size="14" class="rk-breadcrumb__sep" />
        <span v-else-if="i !== items.length - 1" class="rk-breadcrumb__sep" aria-hidden="true">/</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.rk-breadcrumb__list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: var(--rk-font-sans);
  font-size: 0.875rem;
}
.rk-breadcrumb__item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.rk-breadcrumb__link,
.rk-breadcrumb__current {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 6px;
  border-radius: 7px;
}
.rk-breadcrumb__link {
  color: var(--rk-muted);
  text-decoration: none;
  transition: color var(--rk-dur) var(--rk-ease), background-color var(--rk-dur) var(--rk-ease);
}
.rk-breadcrumb__link:hover {
  color: var(--rk-fg);
  background: var(--rk-surface-2);
}
.rk-breadcrumb__link:focus-visible {
  outline: 2px solid var(--rk-focus);
}
.rk-breadcrumb__current {
  color: var(--rk-fg);
  font-weight: 600;
}
.rk-breadcrumb__sep {
  color: color-mix(in srgb, var(--rk-muted) 60%, transparent);
}
</style>
