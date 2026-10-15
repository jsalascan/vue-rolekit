<script setup lang="ts">
import { RMeterGroup } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const disk = [
  { label: 'Vídeos', value: 38, icon: 'play' as const },
  { label: 'Fotos', value: 21, icon: 'image' as const },
  { label: 'Apps', value: 9, icon: 'grid' as const },
  { label: 'Sistema', value: 4 },
]
const code = {
  basic: `<RMeterGroup label="Almacenamiento" summary="72 de 128 GB" :max="128" unit=" GB" legend="value"
  :items="[{ label: 'Vídeos', value: 38 }, { label: 'Fotos', value: 21 }, { label: 'Apps', value: 9 }, { label: 'Sistema', value: 4 }]" />`,
  budget: `<RMeterGroup label="Presupuesto Q4" size="lg" :items="[
  { label: 'Equipo', value: 52000 }, { label: 'Infraestructura', value: 14000 }, { label: 'Marketing', value: 9000 },
]" />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Almacenamiento" description="Con max, el hueco que sobra queda vacío; la leyenda muestra valores o porcentajes." :code="code.basic" narrow>
      <RMeterGroup label="Almacenamiento" summary="72 de 128 GB" :max="128" unit=" GB" legend="value" :items="disk" />
    </DocExample>
    <DocExample title="Reparto" :code="code.budget" narrow>
      <RMeterGroup
        label="Presupuesto Q4"
        size="lg"
        :items="[
          { label: 'Equipo', value: 52000 },
          { label: 'Infraestructura', value: 14000 },
          { label: 'Marketing', value: 9000 },
        ]"
      />
      <RMeterGroup size="sm" legend="none" :max="100" :items="[{ label: 'CPU', value: 64 }]" summary="64 %" label="CPU" />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'items', type: 'MeterItem[]', description: '{ label, value, color?, icon? }' },
          { name: 'max', type: 'number', description: 'Total. Por defecto, la suma.' },
          { name: 'label / summary', type: 'string', description: 'Título y texto del total.' },
          { name: 'legend', type: `'percent' | 'value' | 'none'`, default: `'percent'`, description: 'Qué muestra la leyenda.' },
          { name: 'unit', type: 'string', description: `Sufijo de los valores: ' GB'.` },
          { name: 'size', type: `'sm' | 'md' | 'lg'`, default: `'md'`, description: 'Grosor.' },
        ]"
      />
    </template>
  </DocPage>
</template>
