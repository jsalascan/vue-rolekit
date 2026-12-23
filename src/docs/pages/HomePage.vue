<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import {
  RBadge,
  RButton,
  RIcon,
  useToast,
} from '../../lib'
import { categories, componentCount, navItems } from '../nav-data'
import { usePageHead } from '../seo'
import { version } from '../../../package.json'
import CodeBlock from '../components/CodeBlock.vue'

usePageHead(() => ({
  title: 'vue-rolekit · componentes Vue 3 que se notan',
  description: `${componentCount} componentes Vue 3 accesibles, tipados y con tema claro y oscuro: formularios, tablas, menús, paleta de comandos, toasts y más.`,
  ogDescription: 'Componentes Vue 3 accesibles, tipados y con estilo propio.',
  path: '/',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: 'vue-rolekit',
    description: `${componentCount} componentes Vue 3 accesibles y tipados, con tema claro y oscuro.`,
    url: 'https://jsalascan.github.io/vue-rolekit/',
    codeRepository: 'https://github.com/jsalascan/vue-rolekit',
    programmingLanguage: ['TypeScript', 'Vue'],
    runtimePlatform: 'Vue 3',
    license: 'https://opensource.org/licenses/MIT',
    version,
    image: 'https://jsalascan.github.io/vue-rolekit/og-image.png',
  },
}))

const toast = useToast()
const copied = ref(false)
async function copyInstall() {
  try {
    await navigator.clipboard.writeText('pnpm add vue-rolekit')
    copied.value = true
    setTimeout(() => (copied.value = false), 1600)
  } catch {
    /* sin portapapeles */
  }
}

// Reel del hero: arranca solo si no se pidió menos movimiento.
const base = import.meta.env.BASE_URL
const reelEl = ref<HTMLVideoElement | null>(null)
const playing = ref(false)
// Hay una versión del reel por tema; al cambiar de tema sigue por el mismo segundo.
const theme = ref<'dark' | 'light'>('dark')
const reelName = computed(() => (theme.value === 'light' ? 'hero-reel-light' : 'hero-reel'))
let themeObserver: MutationObserver | null = null
watch(theme, async () => {
  const v = reelEl.value
  if (!v) return
  const t = v.currentTime
  const wasPlaying = !v.paused
  await nextTick()
  v.addEventListener(
    'loadedmetadata',
    () => {
      v.currentTime = t
      if (wasPlaying) v.play().catch(() => {})
    },
    { once: true }
  )
})
onMounted(() => {
  const root = document.documentElement
  const read = () => (theme.value = root.dataset.theme === 'light' ? 'light' : 'dark')
  read()
  themeObserver = new MutationObserver(read)
  themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
  const v = reelEl.value
  if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  v.play().then(() => (playing.value = true)).catch(() => {})
})
onBeforeUnmount(() => themeObserver?.disconnect())
function toggleReel() {
  const v = reelEl.value
  if (!v) return
  if (v.paused) v.play().then(() => (playing.value = true)).catch(() => {})
  else {
    v.pause()
    playing.value = false
  }
}

const features = [
  { icon: 'command', title: 'Teclado de verdad', text: 'Flechas, Inicio/Fin, escribir para saltar, Esc y foco atrapado en diálogos. Probado a mano.' },
  { icon: 'sparkles', title: 'Tema por variables', text: 'Cambia --rk-accent en :root y toda la librería cambia, en claro y en oscuro.' },
  { icon: 'zap', title: 'Ligera', text: 'Sin dependencias más allá de Vue. Iconos incluidos, CSS sin frameworks.' },
  { icon: 'file', title: 'Tipada', text: 'TypeScript estricto. RTable es genérica: los slots conocen el tipo de tus filas.' },
  { icon: 'grid', title: 'SSR y Nuxt', text: 'Nada toca window ni document al renderizar en servidor.' },
  { icon: 'heart', title: 'Movimiento con cuidado', text: 'Curvas suaves, sin rebotes gratuitos y respeto a prefers-reduced-motion.' },
] as const

const themeCode = `:root {
  --rk-accent: #c6f432;   /* tu color de marca */
  --rk-radius: 12px;
  --rk-font-sans: 'Inter', system-ui;
}`
</script>

<template>
  <div class="home">
    <!-- Hero -->
    <section class="hero" aria-labelledby="hero-titulo">
      <div class="hero__copy">
        <RouterLink to="/r-command-palette" class="hero__pill">
          <RBadge tone="accent" variant="solid" size="sm">2.0</RBadge>
          {{ navItems.filter((i) => i.isNew).length }} componentes nuevos y todo rediseñado
          <RIcon name="arrow-right" :size="14" />
        </RouterLink>
        <h1 id="hero-titulo" class="hero__title">
          <span class="hero__line">Componentes Vue</span>
          <span class="hero__line">que <span class="caja">se notan.</span></span>
        </h1>
        <p class="hero__lead">
          {{ componentCount }} componentes para Vue 3: accesibles, tipados y con un estilo propio en grafito y lima. Instala, importa y
          a trabajar.
        </p>
        <div class="hero__cta">
          <button type="button" class="install" @click="copyInstall">
            <span class="install__prompt">$</span>
            pnpm add vue-rolekit
            <RIcon :name="copied ? 'check' : 'copy'" :size="16" class="install__icon" />
          </button>
          <RButton size="lg" icon-right="arrow-right" href="#componentes">Ver componentes</RButton>
        </div>
        <ul class="hero__facts">
          <li><strong>{{ componentCount }}</strong> componentes</li>
          <li><strong>0</strong> dependencias</li>
          <li><strong>60+</strong> iconos</li>
          <li><strong>AA</strong> contraste</li>
        </ul>
      </div>

      <!-- Reel: seis componentes reales en bucle, grabados con HyperFrames -->
      <figure class="reel">
        <video
          ref="reelEl"
          class="reel__video"
          :src="`${base}videos/${reelName}.mp4`"
          :poster="`${base}videos/${reelName}.jpg`"
          muted
          loop
          playsinline
          preload="metadata"
          aria-label="Vídeo: RSelect, RCommandPalette, RDatePicker, RToast, RColorPicker y RSlider en uso"
        />
        <button type="button" class="reel__toggle" :aria-label="playing ? 'Pausar vídeo' : 'Reproducir vídeo'" @click="toggleReel">
          <RIcon :name="playing ? 'pause' : 'play'" :size="14" />
        </button>
      </figure>
    </section>

    <!-- Componentes -->
    <section id="componentes" class="section" aria-labelledby="comp-titulo">
      <h2 id="comp-titulo" class="section__title">
        <span class="chip"><RIcon name="grid" :size="22" /></span> Componentes
      </h2>
      <p class="comp-legend"><span class="comp-legend__dot" aria-hidden="true" /> nuevo en 2.0</p>
      <div class="cats">
        <div v-for="cat in categories" :key="cat.name" class="cat" :class="{ 'cat--wide': cat.items.length <= 4 }">
          <div class="cat__head">
            <span class="chip chip--sm"><RIcon :name="cat.icon" :size="18" /></span>
            <h3 class="cat__name">{{ cat.name }}</h3>
            <span class="cat__count">{{ cat.items.length }}</span>
          </div>
          <ul class="cat__list">
            <li v-for="item in cat.items" :key="item.id">
              <RouterLink :to="item.path" class="cat__link">
                <span class="cat__label">{{ item.label }}</span>
                <span v-if="item.isNew" class="new-tag cat__new">Nuevo</span>
                <span class="cat__desc">{{ item.description }}</span>
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Por qué -->
    <section class="section" aria-labelledby="why-titulo">
      <h2 id="why-titulo" class="section__title">
        <span class="chip"><RIcon name="star" :size="22" /></span> Hecha con cuidado
      </h2>
      <div class="features">
        <div v-for="f in features" :key="f.title" class="feature">
          <span class="chip chip--sm"><RIcon :name="f.icon" :size="18" /></span>
          <h3 class="feature__title">{{ f.title }}</h3>
          <p class="feature__text">{{ f.text }}</p>
        </div>
      </div>
      <div class="theming">
        <div>
          <h3 class="theming__title">Tu marca en cuatro líneas</h3>
          <p class="section__lead" style="margin: 0">
            Todos los colores, radios y fuentes son variables <code>--rk-*</code> con especificidad cero: las sobrescribes en
            <code>:root</code> sin pelear con selectores.
          </p>
        </div>
        <CodeBlock :code="themeCode" lang="css" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.home {
  --seccion: clamp(4.5rem, 8vw, 7rem);
}

/* Hero */
.hero {
  display: grid;
  gap: 48px;
  align-items: center;
  /* Abajo no suma su propio hueco: la sección siguiente ya trae el suyo. */
  padding: clamp(3rem, 7vw, 6rem) 0 clamp(0.5rem, 2vw, 1.5rem);
}
@media (min-width: 1060px) {
  .hero {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
    gap: 56px;
  }
}
.hero__pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 28px;
  padding: 5px 14px 5px 6px;
  border-radius: 999px;
  background: var(--rk-surface-2);
  color: var(--rk-fg);
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 180ms var(--rk-ease);
}
.hero__pill:hover {
  background: var(--rk-surface-3);
}
.hero__copy {
  container-type: inline-size;
}
/* Dos líneas siempre: el tamaño sale del ancho de la columna para que
   «Componentes Vue» quepa entero y «Vue» no se quede suelto. */
.hero__title {
  margin: 0;
  font-family: var(--rk-font-display);
  font-weight: 900;
  font-size: clamp(2.25rem, 12cqi, 6rem);
  line-height: 0.92;
  letter-spacing: -0.05em;
}
.hero__line {
  display: block;
  white-space: nowrap;
}
.hero__lead {
  max-width: 34ch;
  margin: 28px 0 0;
  font-size: clamp(1.15rem, 1.05rem + 0.5vw, 1.45rem);
  line-height: 1.45;
  color: var(--rk-muted);
}
.hero__cta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 36px;
}
.install {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: var(--rk-h-lg);
  padding: 0 18px;
  border: 1px solid var(--rk-rule);
  border-radius: 999px;
  background: var(--rk-surface);
  color: var(--rk-fg);
  font-family: var(--rk-font-mono);
  font-size: 0.9rem;
  cursor: pointer;
  transition: border-color 180ms var(--rk-ease), transform 160ms var(--rk-ease);
}
.install:hover {
  border-color: var(--rk-accent-ink);
}
.install:active {
  transform: scale(0.97);
}
.install__prompt {
  color: var(--rk-accent-ink);
}
.install__icon {
  color: var(--rk-muted);
}
.hero__facts {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 36px 0 0;
  padding: 0;
  list-style: none;
}
.hero__facts li {
  padding: 6px 14px;
  border-radius: 999px;
  background: var(--rk-surface-2);
  font-size: 0.875rem;
  color: var(--rk-muted);
}
.hero__facts strong {
  color: var(--rk-fg);
}

/* Entrada de la portada: el texto sube escalonado y el reel aparece a la vez.
   Animación CSS para que funcione ya en el HTML pre-renderizado, sin esperar a Vue. */
.hero__copy > *,
.reel {
  animation: hero-in 560ms var(--rk-ease) backwards;
}
.hero__copy > :nth-child(2) { animation-delay: 60ms; }
.hero__copy > :nth-child(3) { animation-delay: 120ms; }
.hero__copy > :nth-child(4) { animation-delay: 180ms; }
.hero__copy > :nth-child(5) { animation-delay: 240ms; }
.reel {
  animation-name: hero-reel-in;
  animation-duration: 700ms;
  animation-delay: 120ms;
}
@keyframes hero-in {
  from { opacity: 0; transform: translateY(16px); }
}
@keyframes hero-reel-in {
  from { opacity: 0; transform: scale(0.97); }
}
@keyframes hero-fade {
  from { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .hero__copy > *,
  .reel {
    animation: hero-fade 200ms linear backwards;
  }
}

/* Reel */
.reel {
  position: relative;
  margin: 0;
  border: 1px solid var(--rk-rule);
  border-radius: 24px;
  background: var(--rk-bg);
  overflow: hidden;
  box-shadow: 0 40px 90px -50px rgb(0 0 0 / 0.7);
}
.reel__video {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
}
/* Pausa discreta: aparece al pasar por el vídeo o con el teclado. */
.reel__toggle {
  position: absolute;
  /* Arriba a la derecha, sobre la tarjeta: abajo taparía el rótulo. */
  right: 4.5%;
  top: 14%;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--rk-rule);
  border-radius: 50%;
  background: color-mix(in srgb, var(--rk-surface) 88%, transparent);
  color: var(--rk-fg);
  cursor: pointer;
  opacity: 0;
  transition: opacity 200ms var(--rk-ease), background-color 160ms var(--rk-ease);
}
.reel:hover .reel__toggle,
.reel__toggle:focus-visible {
  opacity: 1;
}
.reel__toggle:hover {
  background: var(--rk-surface-2);
}
@media (hover: none) {
  .reel__toggle {
    opacity: 1;
  }
}
.reel__toggle:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: 2px;
}
@media (min-width: 1060px) {
  .reel {
    max-width: 560px;
    justify-self: end;
    width: 100%;
  }
}

/* Secciones */
.section {
  padding-top: var(--seccion);
}
.section__title {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem;
  margin: 0 0 clamp(1.25rem, 2vw, 1.75rem);
  font-family: var(--rk-font-display);
  font-weight: 900;
  font-size: clamp(2rem, 1.4rem + 2.2vw, 3.25rem);
  line-height: 1;
  letter-spacing: -0.04em;
}
.section__lead {
  max-width: 60ch;
  margin: 0 0 32px;
  font-size: 1.125rem;
  color: var(--rk-muted);
}
.section__lead code {
  padding: 1px 6px;
  border-radius: 6px;
  background: var(--rk-surface-2);
  color: var(--rk-fg);
}
.chip {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: var(--rk-accent);
  color: var(--rk-on-accent);
}
.chip--sm {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: var(--rk-surface-2);
  color: var(--rk-fg);
}

/* Categorías */
.comp-legend {
  display: none;
  align-items: center;
  gap: 8px;
  margin: -12px 0 18px;
  font-family: var(--rk-font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--rk-muted);
}
.comp-legend__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--rk-accent);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--rk-accent-ink) 55%, transparent);
}
/* Rejilla: cada categoría ocupa media fila y reparte sus componentes en dos
   columnas, así las filas quedan parejas. Las categorías cortas ocupan la fila entera. */
.cats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.cat--wide {
  grid-column: 1 / -1;
}
.cat {
  padding: 20px;
  border: 1px solid color-mix(in srgb, var(--rk-fg) 6%, transparent);
  border-radius: 18px;
  background: var(--rk-surface);
}
.cat__head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}
.cat__name {
  flex: 1;
  margin: 0;
  font-family: var(--rk-font-display);
  font-weight: 900;
  font-size: 1.5rem;
  letter-spacing: -0.04em;
}
.cat__count {
  font-family: var(--rk-font-mono);
  font-size: 0.8rem;
  color: var(--rk-muted);
}
.cat__list {
  columns: 2;
  column-gap: 24px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.cat__list > li {
  break-inside: avoid;
}
.cat--wide .cat__list {
  columns: 3;
}
@media (max-width: 860px) {
  .cats {
    grid-template-columns: minmax(0, 1fr);
  }
}
/* Móvil: lista compacta de nombres a dos columnas; la descripción está en cada página. */
@media (max-width: 560px) {
  .cat {
    padding: 16px;
  }
  .cat__list,
  .cat--wide .cat__list {
    columns: 2;
    column-gap: 12px;
  }
  .cat__desc {
    display: none;
  }
  .cat__link {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 10px;
  }
  .cat__label {
    font-size: 0.875rem;
    white-space: nowrap;
  }
  /* En móvil la etiqueta «nuevo» se reduce a un punto lima (leyenda en el título). */
  .cat__new {
    flex: none;
    width: 7px;
    height: 7px;
    padding: 0;
    border-radius: 50%;
    font-size: 0;
    box-shadow: 0 0 0 1px color-mix(in srgb, var(--rk-accent-ink) 55%, transparent);
  }
  .comp-legend {
    display: inline-flex;
  }
}
.cat__link {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2px 8px;
  margin: 0 -10px;
  padding: 10px;
  border-radius: 12px;
  color: var(--rk-fg);
  text-decoration: none;
  transition: background-color 160ms var(--rk-ease);
}
.cat__link:hover {
  background: var(--rk-surface-2);
}
.cat__label {
  font-weight: 700;
}
.cat__new {
  align-self: center;
}
.cat__desc {
  grid-column: 1 / -1;
  font-size: 0.85rem;
  line-height: 1.45;
  color: var(--rk-muted);
}

/* Características */
.features {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
@media (max-width: 900px) {
  .features { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 560px) {
  .features { grid-template-columns: 1fr; }
}
.feature {
  padding: 22px;
  border-radius: 18px;
  background: var(--rk-surface);
  border: 1px solid color-mix(in srgb, var(--rk-fg) 6%, transparent);
}
.feature__title {
  margin: 16px 0 6px;
  font-size: 1.0625rem;
  font-weight: 700;
}
.feature__text {
  margin: 0;
  font-size: 0.925rem;
  line-height: 1.55;
  color: var(--rk-muted);
}
.theming {
  display: grid;
  gap: 24px;
  align-items: center;
  margin-top: 16px;
  padding: 28px;
  border-radius: 22px;
  background: var(--rk-surface);
  border: 1px solid color-mix(in srgb, var(--rk-fg) 6%, transparent);
}
@media (min-width: 860px) {
  .theming {
    grid-template-columns: 1fr 1fr;
  }
}
.theming__title {
  margin: 0 0 10px;
  font-family: var(--rk-font-display);
  font-weight: 900;
  font-size: 1.75rem;
  letter-spacing: -0.04em;
}
</style>
