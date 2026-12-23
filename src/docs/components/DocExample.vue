<script setup lang="ts">
import { ref } from 'vue'
import { RIcon } from '../../lib'
import CodeBlock from './CodeBlock.vue'
import { shareSection, slugify } from '../share'

const props = withDefaults(
  defineProps<{
    title: string
    description?: string
    code?: string
    /** Alineación de la vista previa. */
    align?: 'center' | 'start' | 'stretch'
    /** Altura mínima de la vista previa (desplegables, calendarios…). */
    minHeight?: string
    /** Columna estrecha centrada para formularios. */
    narrow?: boolean
  }>(),
  { align: 'center', narrow: false }
)

const showCode = ref(false)
const id = slugify(props.title)
</script>

<template>
  <section :id="id" class="example">
    <header class="example__head">
      <h3 class="example__title">
        <a :href="`#${id}`" class="example__anchor" :title="`Copiar enlace a «${title}»`" @click="shareSection($event, id, title)">
          {{ title }}<span class="anchor-chip" aria-hidden="true"><RIcon name="link" :size="13" /></span>
        </a>
      </h3>
      <p v-if="description" class="example__desc"><slot name="description">{{ description }}</slot></p>
    </header>
    <div class="example__frame">
      <div
        class="example__preview"
        :class="[`example__preview--${align}`, { 'example__preview--narrow': narrow }]"
        :style="minHeight ? { '--min-h': minHeight } : undefined"
      >
        <div class="example__stage"><slot /></div>
      </div>
      <div class="example__bar">
        <button v-if="code" type="button" class="example__toggle" :aria-expanded="showCode" @click="showCode = !showCode">
          <RIcon name="chevron-right" :size="14" class="example__chev" :class="{ 'example__chev--open': showCode }" />
          {{ showCode ? 'Ocultar código' : 'Ver código' }}
        </button>
      </div>
      <div v-if="code" class="example__code" :class="{ 'example__code--open': showCode }" :inert="!showCode || undefined">
        <div class="example__code-inner">
          <CodeBlock :code="code" bare />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.example {
  scroll-margin-top: 96px;
}
.example + .example {
  margin-top: 44px;
}
.example__head {
  margin-bottom: 14px;
}
.example__title {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}
.example__anchor {
  color: inherit;
  text-decoration: none;
}
.example {
  /* Al llegar por enlace, el título no queda debajo de la barra superior. */
  scroll-margin-top: 96px;
}
.example:target .example__frame {
  animation: rk-target 1.6s var(--rk-ease);
}
@keyframes rk-target {
  0%, 30% { box-shadow: 0 0 0 3px color-mix(in srgb, var(--rk-accent) 70%, transparent); }
  100% { box-shadow: 0 0 0 3px transparent; }
}

.example__desc {
  margin: 4px 0 0;
  max-width: 68ch;
  color: var(--rk-muted);
  font-size: 0.95rem;
  line-height: 1.6;
}
.example__desc :deep(code) {
  padding: 1px 6px;
  border-radius: 6px;
  background: var(--rk-surface-2);
  color: var(--rk-fg);
  font-size: 0.85em;
}
.example__frame {
  border: 1px solid var(--rk-rule);
  border-radius: 22px;
  background: var(--rk-surface);
  overflow: hidden;
}
.example__preview {
  position: relative;
  display: flex;
  padding: 44px 32px;
  background-image: radial-gradient(circle at 1px 1px, color-mix(in srgb, var(--rk-muted) 22%, transparent) 1px, transparent 0);
  background-size: 18px 18px;
  background-color: var(--rk-bg);
}
.example__preview {
  min-height: var(--min-h, 0px);
  transition: min-height 320ms var(--rk-ease);
}
/* Móvil: la altura reservada para desplegables solo se aplica cuando hay uno
   abierto; cerrado, el ejemplo no deja un hueco vacío. */
@media (max-width: 640px) {
  .example__preview {
    min-height: 0;
  }
  .example__preview:has([aria-expanded='true'], .rk-panel) {
    min-height: var(--min-h, 0px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .example__preview {
    transition: none;
  }
}
.example__preview--center {
  justify-content: center;
  align-items: center;
}
.example__preview--start {
  justify-content: center;
  align-items: flex-start;
}
.example__stage {
  /* Ancho completo: así los hijos con width en % (min(380px, 100%)) se resuelven bien. */
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
  min-width: 0;
}
.example__preview--stretch .example__stage {
  width: 100%;
  flex-direction: column;
  align-items: stretch;
}
.example__preview--narrow .example__stage {
  width: 100%;
  max-width: 380px;
  flex-direction: column;
  align-items: stretch;
}
.example__bar {
  display: flex;
  align-items: center;
  padding: 6px 10px;
  border-top: 1px solid var(--rk-rule);
}
.example__toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 10px;
  border: 0;
  border-radius: var(--rk-radius-pill);
  background: transparent;
  color: var(--rk-muted);
  font: inherit;
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
}
.example__toggle:hover {
  color: var(--rk-fg);
  background: var(--rk-surface-2);
}
.example__toggle:focus-visible {
  outline: 2px solid var(--rk-focus);
}
.example__chev {
  transition: transform 260ms var(--rk-ease);
}
.example__chev--open {
  transform: rotate(90deg);
}
.example__code {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 360ms var(--rk-ease);
}
.example__code--open {
  grid-template-rows: 1fr;
  border-top: 1px solid var(--rk-rule);
}
.example__code-inner {
  min-height: 0;
  overflow: hidden;
}
@media (max-width: 600px) {
  .example__preview {
    padding: 32px 18px;
  }
}
</style>
