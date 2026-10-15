<script setup lang="ts">
import { RBadge } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const tones = ['neutral', 'accent', 'info', 'success', 'warning', 'danger'] as const
const code = {
  tones: `<RBadge>Neutro</RBadge>
<RBadge tone="accent">Nuevo</RBadge>
<RBadge tone="info">Info</RBadge>
<RBadge tone="success">Pagado</RBadge>
<RBadge tone="warning">Pendiente</RBadge>
<RBadge tone="danger">Vencido</RBadge>`,
  variants: `<RBadge tone="success" variant="soft">Suave</RBadge>
<RBadge tone="success" variant="solid">Relleno</RBadge>
<RBadge tone="success" variant="outline">Contorno</RBadge>`,
  dot: `<RBadge tone="success" dot pulse>En directo</RBadge>
<RBadge tone="warning" dot>Desplegando</RBadge>
<RBadge tone="info" icon="sparkles">Beta</RBadge>
<RBadge size="sm" tone="accent" variant="solid">v2.0</RBadge>`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Tonos" :code="code.tones">
      <RBadge v-for="t in tones" :key="t" :tone="t">{{ { neutral: 'Neutro', accent: 'Nuevo', info: 'Info', success: 'Pagado', warning: 'Pendiente', danger: 'Vencido' }[t] }}</RBadge>
    </DocExample>
    <DocExample title="Estilos" :code="code.variants">
      <div class="demo-col" style="width: auto">
        <div v-for="v in ['soft', 'solid', 'outline'] as const" :key="v" class="demo-row">
          <RBadge v-for="t in tones" :key="t" :tone="t" :variant="v">{{ v }}</RBadge>
        </div>
      </div>
    </DocExample>
    <DocExample title="Punto, icono y tamaño" description="dot con pulse para algo que está pasando ahora." :code="code.dot">
      <RBadge tone="success" dot pulse>En directo</RBadge>
      <RBadge tone="warning" dot>Desplegando</RBadge>
      <RBadge tone="info" icon="sparkles">Beta</RBadge>
      <RBadge size="sm" tone="accent" variant="solid">v2.0</RBadge>
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'tone', type: `'neutral' | 'accent' | 'info' | 'success' | 'warning' | 'danger'`, default: `'neutral'`, description: 'Color.' },
          { name: 'variant', type: `'soft' | 'solid' | 'outline'`, default: `'soft'`, description: 'Estilo.' },
          { name: 'size', type: `'sm' | 'md'`, default: `'md'`, description: 'Tamaño.' },
          { name: 'dot', type: 'boolean', default: 'false', description: 'Punto delante.' },
          { name: 'pulse', type: 'boolean', default: 'false', description: 'El punto late.' },
          { name: 'icon', type: 'IconName', description: 'Icono delante.' },
        ]"
      />
    </template>
  </DocPage>
</template>
