<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { RIcon } from '../../lib'
import { categoryOf, findNavItemForRoute } from '../nav-data'
import { usePageHead } from '../seo'
import CodeBlock from './CodeBlock.vue'
import DocVideo from './DocVideo.vue'
import { copyLink, shareSection } from '../share'

const route = useRoute()
const item = computed(() => findNavItemForRoute(route.name, route.path))
const category = computed(() => (item.value ? categoryOf(item.value) : undefined))

usePageHead(() => ({
  title: `${item.value?.label ?? ''} · vue-rolekit`,
  description: item.value?.description ?? '',
  path: item.value?.path ?? route.path,
}))

const importLine = computed(() => `import { ${item.value?.label} } from 'vue-rolekit'`)

// Índice «En esta página»: se lee del DOM (ejemplos y tablas de la API) y
// marca la sección visible mientras se baja.
interface TocItem { id: string; label: string; level: 1 | 2 }
const root = ref<HTMLElement | null>(null)
const toc = ref<TocItem[]>([])
const active = ref('')

function buildToc() {
  const el = root.value
  if (!el) return
  const items: TocItem[] = [{ id: 'ejemplos', label: 'Ejemplos', level: 1 }]
  el.querySelectorAll<HTMLElement>('.example').forEach((ex) => {
    items.push({ id: ex.id, label: ex.querySelector('.example__anchor')?.firstChild?.textContent?.trim() ?? ex.id, level: 2 })
  })
  const apis = el.querySelectorAll<HTMLElement>('.api')
  if (apis.length) {
    items.push({ id: 'api', label: 'API', level: 1 })
    apis.forEach((a) => {
      const t = a.querySelector('.api__title')?.textContent?.trim()
      if (t) items.push({ id: a.id, label: t, level: 2 })
    })
  }
  toc.value = items
  spy()
}
// Activa la última sección cuyo inicio ya pasó bajo la barra superior.
function spy() {
  let cur = toc.value[0]?.id ?? ''
  for (const t of toc.value) {
    const el = document.getElementById(t.id)
    if (el && el.getBoundingClientRect().top <= 140) cur = t.id
  }
  // Al final de la página, la última sección aunque no llegue arriba.
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = toc.value[toc.value.length - 1]?.id ?? cur
  active.value = cur
}
let raf = 0
const onScroll = () => {
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(spy)
}
onMounted(() => {
  nextTick(buildToc)
  window.addEventListener('scroll', onScroll, { passive: true })
})
watch(() => route.path, () => nextTick(buildToc))
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <div v-if="item" ref="root" class="doc-wrap">
    <article class="doc">
      <header class="doc__header">
        <p class="doc__kicker">
          <span class="doc__kicker-icon"><RIcon :name="category?.icon ?? 'grid'" :size="14" /></span>
          {{ category?.name }}
        </p>
        <h1 class="doc__title">
          <a :href="route.path" class="doc__title-link" :title="`Copiar enlace a ${item.label}`" @click.prevent="copyLink(undefined, item.label)">
            {{ item.label }}<span class="anchor-chip anchor-chip--lg" aria-hidden="true"><RIcon name="link" :size="16" /></span>
          </a>
          <span v-if="item.isNew" class="doc__new">Nuevo en 2.0</span>
        </h1>
        <p class="doc__desc">{{ item.description }}</p>
        <div class="doc__tools">
          <CodeBlock :code="importLine" lang="ts" class="doc__import" />
          <button type="button" class="doc__share" @click="copyLink(undefined, item.label)">
            <RIcon name="link" :size="15" /> Copiar enlace
          </button>
        </div>
      </header>

      <DocVideo v-if="item.video" :id="item.id" :label="item.label" class="doc__video" />

      <section class="doc__section" aria-labelledby="ejemplos">
        <h2 id="ejemplos" class="doc__h2"><a href="#ejemplos" class="doc__h2-link" title="Copiar enlace a «Ejemplos»" @click="shareSection($event, 'ejemplos', 'Ejemplos')">Ejemplos<span class="anchor-chip" aria-hidden="true"><RIcon name="link" :size="14" /></span></a></h2>
        <slot />
      </section>

      <section v-if="$slots.api" class="doc__section" aria-labelledby="api">
        <h2 id="api" class="doc__h2"><a href="#api" class="doc__h2-link" title="Copiar enlace a «API»" @click="shareSection($event, 'api', 'API')">API<span class="anchor-chip" aria-hidden="true"><RIcon name="link" :size="14" /></span></a></h2>
        <slot name="api" />
      </section>
    </article>

    <nav v-if="toc.length" class="toc" aria-label="En esta página">
      <p class="toc__title">En esta página</p>
      <ol class="toc__list">
        <li v-for="t in toc" :key="t.id" :class="`toc__item--l${t.level}`">
          <a
            :href="`#${t.id}`"
            class="toc__link"
            :class="[`toc__link--l${t.level}`, { 'toc__link--active': active === t.id }]"
            :aria-current="active === t.id ? 'location' : undefined"
          >
            <span v-if="t.level === 1" class="toc__num">{{ String(toc.filter((x) => x.level === 1).indexOf(t) + 1).padStart(2, '0') }}</span>
            {{ t.label }}
          </a>
        </li>
      </ol>
      <button type="button" class="toc__share" @click="copyLink(active || undefined, toc.find((t) => t.id === active)?.label)">
        <RIcon name="link" :size="13" /> Copiar enlace a la sección
      </button>
    </nav>
  </div>
</template>

<style scoped>
.doc__header {
  margin-bottom: 40px;
}
.doc__kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 14px;
  font-family: var(--rk-font-mono);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--rk-muted);
}
.doc__kicker-icon {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: var(--rk-surface-2);
  color: var(--rk-fg);
}
.doc__title {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin: 0;
  font-family: var(--rk-font-display);
  font-weight: 900;
  font-size: clamp(2.5rem, 1.6rem + 3vw, 3.75rem);
  line-height: 0.95;
  letter-spacing: -0.045em;
}
.doc__desc {
  max-width: 60ch;
  margin: 16px 0 0;
  font-size: 1.125rem;
  line-height: 1.55;
  color: var(--rk-muted);
}
.doc__tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 22px;
}
.doc__import {
  flex: 0 1 520px;
  min-width: 0;
}
.doc__share {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 40px;
  padding: 0 14px;
  border: 1px solid var(--rk-rule);
  border-radius: var(--rk-radius-pill);
  background: var(--rk-surface);
  color: var(--rk-fg);
  font: inherit;
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 160ms var(--rk-ease), background-color 160ms var(--rk-ease);
}
.doc__share:hover {
  border-color: color-mix(in srgb, var(--rk-fg) 30%, var(--rk-rule));
}
.doc__share:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: 2px;
}
.doc__h2 {
  scroll-margin-top: 96px;
}
.doc__h2-link {
  color: inherit;
  text-decoration: none;
}
.doc__title-link {
  color: inherit;
  text-decoration: none;
}
.doc__new {
  align-self: center;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 28px;
  padding: 0 12px;
  border: 1px solid color-mix(in srgb, var(--rk-accent-ink) 45%, transparent);
  border-radius: var(--rk-radius-pill);
  font-family: var(--rk-font-mono);
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  line-height: 1;
  text-transform: uppercase;
  color: var(--rk-accent-ink);
}
.doc__new::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--rk-accent);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--rk-accent-ink) 55%, transparent);
}

/* Índice lateral: solo en pantallas anchas, pegado al hacer scroll. */
.toc {
  display: none;
}
@media (min-width: 1360px) {
  .doc-wrap {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 200px;
    gap: 48px;
  }
  .toc {
    position: sticky;
    top: 92px;
    align-self: start;
    display: block;
    max-height: calc(100vh - 120px);
    overflow-y: auto;
    scrollbar-width: thin;
  }
}
.toc__title {
  margin: 0 0 14px;
  font-family: var(--rk-font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--rk-muted);
}
.toc__list {
  margin: 0;
  padding: 0;
  list-style: none;
}
.toc__item--l1:not(:first-child) {
  margin-top: 14px;
}
.toc__link {
  display: flex;
  align-items: baseline;
  gap: 10px;
  color: var(--rk-muted);
  font-size: 0.8125rem;
  line-height: 1.35;
  text-decoration: none;
  transition: color 160ms var(--rk-ease), border-color 160ms var(--rk-ease);
}
.toc__link--l1 {
  padding: 4px 0;
  color: var(--rk-fg);
  font-weight: 700;
}
.toc__num {
  width: 18px;
  font-family: var(--rk-font-mono);
  font-size: 0.7rem;
  font-weight: 400;
  color: var(--rk-muted);
}
/* Subsecciones colgando de un filete alineado con el número. */
.toc__link--l2 {
  margin-left: 6px;
  padding: 5px 0 5px 21px;
  border-left: 1px solid var(--rk-rule);
}
.toc__link:hover {
  color: var(--rk-fg);
}
.toc__link--l2.toc__link--active {
  margin-left: 5px;
  padding-left: 21px;
  border-left: 3px solid var(--rk-accent);
  color: var(--rk-fg);
  font-weight: 600;
}
.toc__link--l1.toc__link--active .toc__num {
  color: var(--rk-accent-ink);
}
.toc__share {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: 20px;
  padding: 14px 0 0;
  width: 100%;
  border: 0;
  border-top: 1px solid var(--rk-rule);
  background: none;
  color: var(--rk-muted);
  font: inherit;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
}
.toc__share:hover {
  color: var(--rk-fg);
}
.toc__share:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: 3px;
  border-radius: 4px;
}
.doc__video {
  margin-bottom: 56px;
}
.doc__section + .doc__section {
  margin-top: 64px;
}
.doc__h2 {
  margin: 0 0 24px;
  font-family: var(--rk-font-display);
  font-weight: 900;
  font-size: 1.875rem;
  letter-spacing: -0.04em;
  line-height: 1;
}
</style>
