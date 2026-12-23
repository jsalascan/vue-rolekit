<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { RIcon, RKbd } from '../lib'
import { version } from '../../package.json'
import ThemeToggle from './ThemeToggle.vue'

defineEmits<{ search: []; menu: [] }>()
</script>

<template>
  <header class="topbar">
    <div class="topbar__inner">
      <button type="button" class="dock-btn topbar__menu" aria-label="Abrir índice de componentes" @click="$emit('menu')">
        <RIcon name="menu" :size="20" />
      </button>

      <RouterLink to="/" class="brand" aria-label="vue-rolekit, inicio">
        <span class="brand__mark" aria-hidden="true">rk</span>
        <span class="brand__name">rolekit</span>
        <span class="brand__ver">v{{ version }}</span>
      </RouterLink>

      <button type="button" class="search" @click="$emit('search')">
        <RIcon name="search" :size="16" />
        <span class="search__text">Buscar componentes…</span>
        <RKbd keys="mod+k" class="search__kbd" />
      </button>

      <nav class="topbar__links" aria-label="Enlaces externos">
        <a href="https://github.com/jsalascan/vue-rolekit" target="_blank" rel="noopener" class="dock-btn" aria-label="GitHub">
          <RIcon name="github" :size="19" />
        </a>
        <a href="https://www.npmjs.com/package/vue-rolekit" target="_blank" rel="noopener" class="dock-btn dock-btn--text" aria-label="npm">
          npm
        </a>
        <ThemeToggle />
      </nav>
    </div>
  </header>
</template>

<style scoped>
.topbar {
  position: sticky;
  top: 0;
  z-index: 60;
  padding: 12px var(--lado) 0;
}
.topbar__inner {
  display: flex;
  align-items: center;
  gap: 8px;
  max-width: 1280px;
  margin: 0 auto;
  padding: 6px;
  border-radius: 18px;
  background: color-mix(in srgb, var(--rk-surface-2) 82%, transparent);
  -webkit-backdrop-filter: blur(16px) saturate(1.4);
  backdrop-filter: blur(16px) saturate(1.4);
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, var(--rk-fg) 6%, transparent),
    0 10px 30px rgb(0 0 0 / 0.18);
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 10px 0 4px;
  color: var(--rk-fg);
  text-decoration: none;
}
.brand__mark {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 11px;
  background: var(--rk-accent);
  color: var(--rk-on-accent);
  font-family: var(--rk-font-display);
  font-weight: 900;
  font-size: 1rem;
  letter-spacing: -0.05em;
}
.brand__name {
  font-family: var(--rk-font-display);
  font-weight: 900;
  font-size: 1.2rem;
  letter-spacing: -0.045em;
}
.brand__ver {
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--rk-surface-3);
  font-family: var(--rk-font-mono);
  font-size: 0.68rem;
  color: var(--rk-muted);
}
.search {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  max-width: 420px;
  height: 44px;
  margin-left: auto;
  padding: 0 8px 0 14px;
  border: 0;
  border-radius: 12px;
  background: color-mix(in srgb, var(--rk-bg) 55%, transparent);
  color: var(--rk-muted);
  font: inherit;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 180ms var(--rk-ease), color 180ms var(--rk-ease);
}
.search:hover {
  background: var(--rk-bg);
  color: var(--rk-fg);
}
.search:focus-visible {
  outline: 2px solid var(--rk-focus);
}
.search__text {
  flex: 1;
  text-align: left;
}
.topbar__links {
  display: flex;
  gap: 4px;
}
.topbar__menu {
  display: none;
}
@media (max-width: 1023px) {
  .topbar__menu {
    display: grid;
  }
}
@media (max-width: 640px) {
  /* En móvil la búsqueda es un botón de icono más, como GitHub y el tema. */
  .search {
    flex: none;
    width: 44px;
    padding: 0;
    justify-content: center;
    background: transparent;
    color: var(--rk-fg);
  }
  .search:hover {
    background: color-mix(in srgb, var(--rk-fg) 10%, transparent);
  }
  .search__text,
  .search__kbd,
  .brand__ver,
  .dock-btn--text {
    display: none !important;
  }
}
</style>
