<script setup lang="ts">
import { RTimeline, RBadge, type TimelineItem } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const order: TimelineItem[] = [
  { title: 'Pedido recibido', date: '12 dic · 09:14', icon: 'check', tone: 'success', description: 'Pago confirmado con tarjeta.' },
  { title: 'Preparado', date: '12 dic · 16:40', icon: 'package', tone: 'success' },
  { title: 'En reparto', date: '13 dic · 08:02', icon: 'map-pin', tone: 'accent', description: 'Llega hoy entre 10:00 y 14:00.' },
  { title: 'Entregado', icon: 'home', pending: true },
]
const releases: TimelineItem[] = [
  { title: 'v2.0.0', date: 'Dic 2026', icon: 'rocket', tone: 'accent', description: 'Rediseño completo y 20 componentes nuevos.' },
  { title: 'v1.3.0', date: 'Oct 2026', icon: 'sparkles', tone: 'info', description: 'Tooltips y toasts con promesas.' },
  { title: 'v1.2.1', date: 'Sep 2026', icon: 'alert-circle', tone: 'danger', description: 'Arreglo de foco en el modal.' },
  { title: 'v1.0.0', date: 'Jun 2026', icon: 'star', description: 'Primera versión estable.' },
]
const code = {
  basic: `<RTimeline :items="[
  { title: 'Pedido recibido', date: '12 dic · 09:14', icon: 'check', tone: 'success' },
  { title: 'En reparto', icon: 'map-pin', tone: 'accent', description: 'Llega hoy…' },
  { title: 'Entregado', icon: 'home', pending: true },
]" />`,
  alt: `<RTimeline :items="releases" align="alternate" />`,
  slot: `<RTimeline :items="releases" date-column>
  <template #extra="{ item }"><RBadge v-if="item.tone === 'accent'">Actual</RBadge></template>
</RTimeline>`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Seguimiento" description="Los pasos pendientes llevan punto hueco y línea discontinua." :code="code.basic" align="start">
      <RTimeline :items="order" />
    </DocExample>
    <DocExample title="A ambos lados" :code="code.alt" align="stretch">
      <RTimeline :items="releases" align="alternate" />
    </DocExample>
    <DocExample title="Fechas en columna y contenido extra" :code="code.slot" align="start">
      <RTimeline :items="releases" date-column>
        <template #extra="{ item }"><RBadge v-if="item.tone === 'accent'" tone="accent" size="sm" style="margin-top: 8px">Actual</RBadge></template>
      </RTimeline>
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'items', type: 'TimelineItem[]', description: '{ title, description?, date?, icon?, tone?, pending? }' },
          { name: 'align', type: `'left' | 'alternate'`, default: `'left'`, description: 'Alternar lados en pantallas anchas.' },
          { name: 'dateColumn', type: 'boolean', default: 'false', description: 'Fecha en columna a la izquierda.' },
        ]"
      />
      <ApiTable
        title="Slots"
        kind="slots"
        :rows="[
          { name: 'item', type: '{ item, index }', description: 'Sustituye el contenido de cada paso.' },
          { name: 'extra', type: '{ item, index }', description: 'Añade algo bajo la descripción.' },
        ]"
      />
    </template>
  </DocPage>
</template>
