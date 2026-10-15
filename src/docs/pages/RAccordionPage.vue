<script setup lang="ts">
import { ref } from 'vue'
import { RAccordion, type AccordionItem } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const open = ref(['instalar'])
const single = ref<string[]>([])
const faq: AccordionItem[] = [
  { id: 'instalar', title: '¿Cómo lo instalo?', subtitle: 'pnpm, npm o yarn', icon: 'download' },
  { id: 'temas', title: '¿Puedo cambiar los colores?', subtitle: 'Variables CSS', icon: 'sparkles' },
  { id: 'ssr', title: '¿Funciona con Nuxt y SSR?', subtitle: 'Sí', icon: 'zap' },
]
const plain: AccordionItem[] = [
  { id: 'a', title: 'Envíos' },
  { id: 'b', title: 'Devoluciones' },
  { id: 'c', title: 'Garantía' },
]
const code = {
  basic: `<RAccordion v-model="open" :items="faq">
  <template #instalar>pnpm add vue-rolekit …</template>
  <template #temas>…</template>
  <template #ssr>…</template>
</RAccordion>`,
  flush: `<RAccordion v-model="open" :items="items" :multiple="false" variant="flush" />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Tarjetas" description="La altura se anima de verdad (sin max-height mágico). Flechas para saltar entre cabeceras." :code="code.basic" align="stretch">
      <RAccordion v-model="open" :items="faq">
        <template #instalar>Ejecuta <code>pnpm add vue-rolekit</code> e importa la hoja de estilos una vez en tu app.</template>
        <template #temas>Todos los colores son variables <code>--rk-*</code>. Sobrescríbelas en <code>:root</code> y listo, en claro y oscuro.</template>
        <template #ssr>Sí. Ningún componente toca <code>window</code> ni <code>document</code> al renderizar en servidor.</template>
      </RAccordion>
    </DocExample>
    <DocExample title="Uno a la vez y sin tarjeta" :code="code.flush" align="stretch">
      <RAccordion v-model="single" :items="plain" :multiple="false" variant="flush">
        <template #a>Gratis a partir de 40 €. Llega en 3–5 días.</template>
        <template #b>Tienes 30 días para devolverlo sin dar explicaciones.</template>
        <template #c>Dos años en todos los productos.</template>
      </RAccordion>
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'string[]', description: 'Ids abiertos (v-model).' },
          { name: 'items', type: 'AccordionItem[]', description: '{ id, title, subtitle?, icon?, disabled? }' },
          { name: 'multiple', type: 'boolean', default: 'true', description: 'Si es false, abrir uno cierra los demás.' },
          { name: 'variant', type: `'separated' | 'flush'`, default: `'separated'`, description: 'Tarjetas o líneas.' },
        ]"
      />
      <ApiTable title="Slots" kind="slots" :rows="[{ name: '<id>', description: 'Contenido de cada panel.' }]" />
    </template>
  </DocPage>
</template>
