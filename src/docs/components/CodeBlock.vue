<script setup lang="ts">
import { computed, ref } from 'vue'
import { RIcon } from '../../lib'
import { highlight } from '../highlight'

const props = withDefaults(defineProps<{ code: string; lang?: string; bare?: boolean }>(), { lang: 'vue', bare: false })

const html = computed(() => highlight(props.code.trim()))
const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

async function copy() {
  try {
    await navigator.clipboard.writeText(props.code.trim())
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => (copied.value = false), 1600)
  } catch {
    // Sin permiso de portapapeles: no pasa nada.
  }
}
</script>

<template>
  <div class="code" :class="{ 'code--bare': bare }">
    <span class="code__lang">{{ lang }}</span>
    <button type="button" class="code__copy" :aria-label="copied ? 'Copiado' : 'Copiar código'" @click="copy">
      <RIcon :name="copied ? 'check' : 'copy'" :size="15" />
    </button>
    <pre class="code__pre"><code v-html="html" /></pre>
  </div>
</template>

<style scoped>
.code {
  position: relative;
  border: 1px solid var(--rk-rule);
  border-radius: var(--rk-radius-lg);
  background: var(--code-bg);
  overflow: hidden;
}
.code--bare {
  border: 0;
  border-radius: 0;
}
.code__lang {
  position: absolute;
  top: 12px;
  right: 52px;
  font-family: var(--rk-font-mono);
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--rk-muted);
}
.code__copy {
  position: absolute;
  top: 7px;
  right: 8px;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 1px solid var(--rk-rule);
  border-radius: 9px;
  background: var(--rk-surface);
  color: var(--rk-muted);
  cursor: pointer;
  transition: color 160ms var(--rk-ease), background-color 160ms var(--rk-ease);
}
.code__copy:hover {
  color: var(--rk-fg);
  background: var(--rk-surface-2);
}
.code__copy:focus-visible {
  outline: 2px solid var(--rk-focus);
}
.code__pre {
  margin: 0;
  /* Hueco a la derecha para la etiqueta y el botón de copiar: el código nunca empieza debajo. */
  padding: 18px 96px 18px 20px;
  overflow-x: auto;
  font-family: var(--rk-font-mono);
  font-size: 0.8125rem;
  line-height: 1.7;
  color: var(--rk-fg);
  tab-size: 2;
}
@media (max-width: 640px) {
  .code__lang {
    display: none;
  }
  .code__pre {
    padding-right: 52px;
  }
}
</style>
