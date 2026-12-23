<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import { RCommandPalette, RConfirmDialog, RDrawer, RToast, type CommandItem } from './lib'
import DocsTopbar from './docs/DocsTopbar.vue'
import DocsSidebar from './docs/DocsSidebar.vue'
import DocsPager from './docs/DocsPager.vue'
import DocsFooter from './docs/DocsFooter.vue'
import { applyTheme, currentTheme, nextTheme } from './docs/theme'
import { categories } from './docs/nav-data'
import { viewTransitionActive } from './docs/view-transition'

const route = useRoute()
const router = useRouter()
const searchOpen = ref(false)
const menuOpen = ref(false)
const isHome = computed(() => route.path === '/')

watch(
  () => route.path,
  () => (menuOpen.value = false)
)

const commands = computed<CommandItem[]>(() => [
  ...categories.flatMap((cat) =>
    cat.items.map((item) => ({
      id: item.id,
      label: item.label,
      description: item.description,
      group: cat.name,
      icon: item.icon,
      keywords: [item.id],
      onSelect: () => router.push(item.path),
    }))
  ),
  { id: 'home', label: 'Ir a la portada', group: 'General', icon: 'home', onSelect: () => router.push('/') },
  {
    id: 'theme',
    label: 'Cambiar tema claro / oscuro',
    group: 'General',
    icon: 'moon',
    keywords: ['dark', 'light', 'modo'],
    onSelect: () => applyTheme(nextTheme(currentTheme())),
  },
  {
    id: 'github',
    label: 'Abrir el repositorio en GitHub',
    group: 'General',
    icon: 'github',
    onSelect: () => window.open('https://github.com/jsalascan/vue-rolekit', '_blank', 'noopener'),
  },
])
</script>

<template>
  <a href="#contenido" class="skip">Saltar al contenido</a>
  <DocsTopbar @search="searchOpen = true" @menu="menuOpen = true" />

  <div class="layout" :class="{ 'layout--home': isHome }">
    <aside v-if="!isHome" class="layout__aside">
      <DocsSidebar />
    </aside>
    <div class="layout__main">
      <main id="contenido">
        <RouterView v-slot="{ Component }">
          <Transition name="page" :css="!viewTransitionActive">
            <component :is="Component" :key="route.path" />
          </Transition>
        </RouterView>
        <DocsPager />
      </main>
      <DocsFooter />
    </div>
  </div>

  <RDrawer v-model="menuOpen" side="left" size="sm" title="Componentes">
    <DocsSidebar />
  </RDrawer>
  <RCommandPalette v-model="searchOpen" :items="commands" placeholder="Buscar componentes…" />
  <RToast />
  <RConfirmDialog />
</template>

<style>
.skip {
  position: absolute;
  left: 12px;
  top: -60px;
  z-index: 100;
  padding: 10px 14px;
  border-radius: 10px;
  background: var(--rk-accent);
  color: var(--rk-on-accent);
  font-weight: 700;
}
.skip:focus {
  top: 12px;
}
.layout {
  max-width: 1280px;
  margin: 0 auto;
  padding: 48px var(--lado) 0;
}
.layout__main {
  min-width: 0;
}
.layout--home {
  padding-top: 0;
}
@media (min-width: 1024px) {
  .layout:not(.layout--home) {
    display: grid;
    grid-template-columns: 220px minmax(0, 1fr);
    gap: 64px;
  }
  .layout__aside {
    position: sticky;
    top: 92px;
    align-self: start;
    max-height: calc(100vh - 110px);
    overflow-y: auto;
    padding: 0 4px 40px 0;
    scrollbar-width: thin;
  }
  .layout:not(.layout--home) .layout__main {
    max-width: 920px;
  }
}
@media (min-width: 1360px) {
  .layout:not(.layout--home) {
    max-width: 1480px;
  }
  .layout:not(.layout--home) .layout__main {
    max-width: 1170px;
  }
}
@media (max-width: 1023px) {
  .layout__aside {
    display: none;
  }
}

/* Cambio de página: la nueva entra con un fundido corto; la anterior se va sin
   animar para que el salto de scroll no se vea. */
.page-enter-active {
  transition: opacity 320ms cubic-bezier(0.22, 1, 0.36, 1), transform 380ms cubic-bezier(0.22, 1, 0.36, 1);
}
.page-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.page-leave-active {
  display: none;
}
@media (prefers-reduced-motion: reduce) {
  .page-enter-active {
    transition: opacity 160ms linear;
  }
  .page-enter-from {
    transform: none;
  }
}

/* Portada <-> componentes: sale lo anterior, entra lo nuevo; la barra superior no
   se mueve y el índice entra y sale por su lado. Ver docs/view-transition.ts. */
.topbar {
  view-transition-name: docs-topbar;
}
.layout__aside {
  view-transition-name: docs-aside;
}
::view-transition {
  pointer-events: none;
}
::view-transition-group(docs-topbar) {
  z-index: 1;
}
::view-transition-old(docs-topbar) {
  display: none;
}
::view-transition-new(docs-topbar) {
  animation: none;
}
::view-transition-old(root) {
  animation: vt-out 120ms var(--rk-ease) both;
}
::view-transition-new(root) {
  animation: vt-in 260ms var(--rk-ease) 60ms both;
}
::view-transition-old(docs-aside) {
  animation: vt-out 140ms var(--rk-ease) both, vt-aside 140ms var(--rk-ease) reverse both;
}
::view-transition-new(docs-aside) {
  animation: vt-in 260ms var(--rk-ease) 60ms both, vt-aside 260ms var(--rk-ease) 60ms both;
}
@keyframes vt-out {
  to { opacity: 0; }
}
@keyframes vt-in {
  from { opacity: 0; }
}
@keyframes vt-aside {
  from { transform: translateX(-16px); }
}
@media (prefers-reduced-motion: reduce) {
  ::view-transition-old(docs-aside) {
    animation: vt-out 140ms linear both;
  }
  ::view-transition-new(docs-aside) {
    animation: vt-in 200ms linear both;
  }
}
</style>
