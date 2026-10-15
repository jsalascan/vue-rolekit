<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { RIcon } from '../lib'
import { categories } from './nav-data'
</script>

<template>
  <nav class="sidebar" aria-label="Componentes">
    <RouterLink to="/" class="sidebar__link sidebar__link--home">
      <RIcon name="home" :size="16" /> Introducción
    </RouterLink>
    <div v-for="cat in categories" :key="cat.name" class="sidebar__group">
      <p class="sidebar__category">{{ cat.name }}</p>
      <ul class="sidebar__list">
        <li v-for="item in cat.items" :key="item.id">
          <RouterLink :to="item.path" class="sidebar__link">
            {{ item.label.slice(1) }}
            <span v-if="item.isNew" class="sidebar__new">nuevo</span>
          </RouterLink>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  gap: 22px;
  font-size: 0.9375rem;
}
.sidebar__category {
  margin: 0 0 8px;
  padding-left: 12px;
  font-family: var(--rk-font-mono);
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--rk-muted);
}
.sidebar__list {
  display: flex;
  flex-direction: column;
  gap: 1px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.sidebar__link {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 12px;
  border-radius: 10px;
  color: var(--rk-muted);
  text-decoration: none;
  font-weight: 500;
  transition: background-color 160ms var(--rk-ease), color 160ms var(--rk-ease), transform 160ms var(--rk-ease);
}
.sidebar__link:hover {
  color: var(--rk-fg);
  background: var(--rk-surface-2);
}
.sidebar__link.router-link-exact-active {
  background: var(--rk-accent);
  color: var(--rk-on-accent);
  font-weight: 700;
}
.sidebar__link:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: -2px;
}
.sidebar__link--home {
  font-weight: 600;
}
.sidebar__new {
  margin-left: auto;
  padding: 1px 6px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--rk-accent) 22%, transparent);
  color: var(--rk-accent-ink);
  font-family: var(--rk-font-mono);
  font-size: 0.62rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.router-link-exact-active .sidebar__new {
  background: rgb(14 15 19 / 0.12);
  color: var(--rk-on-accent);
}
</style>
