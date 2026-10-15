<script setup lang="ts">
import { ref } from 'vue'
import { RSegmented, type SegmentedOption } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const range = ref('week')
const view = ref('grid')
const ranges: SegmentedOption[] = [
  { value: 'day', label: 'Día' },
  { value: 'week', label: 'Semana' },
  { value: 'month', label: 'Mes' },
  { value: 'year', label: 'Año' },
]
const views: SegmentedOption[] = [
  { value: 'grid', icon: 'grid', label: 'Cuadrícula' },
  { value: 'list', icon: 'list', label: 'Lista' },
]
const iconOnly: SegmentedOption[] = [
  { value: 'grid', icon: 'grid' },
  { value: 'list', icon: 'list' },
]
const code = {
  basic: `<RSegmented v-model="range" :options="[
  { value: 'day', label: 'Día' },
  { value: 'week', label: 'Semana' },
  { value: 'month', label: 'Mes' },
  { value: 'year', label: 'Año' },
]" />`,
  icons: `<RSegmented v-model="view" :options="views" />
<RSegmented v-model="view" :options="iconOnly" size="sm" aria-label="Vista" />`,
  block: `<RSegmented v-model="range" :options="ranges" size="lg" block />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Básico" description="El fondo blanco se desliza a la opción elegida. Las flechas cambian de opción." :code="code.basic">
      <RSegmented v-model="range" :options="ranges" aria-label="Periodo" />
    </DocExample>
    <DocExample title="Con iconos" :code="code.icons">
      <RSegmented v-model="view" :options="views" aria-label="Vista" />
      <RSegmented v-model="view" :options="iconOnly" size="sm" aria-label="Vista" />
    </DocExample>
    <DocExample title="A todo el ancho" :code="code.block" narrow>
      <RSegmented v-model="range" :options="ranges" size="lg" block aria-label="Periodo" />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'string', description: 'Valor elegido (v-model).' },
          { name: 'options', type: 'SegmentedOption[]', description: '{ value, label?, icon?, disabled? }' },
          { name: 'size', type: `'sm' | 'md' | 'lg'`, default: `'md'`, description: 'Altura.' },
          { name: 'block', type: 'boolean', default: 'false', description: 'Ocupa todo el ancho.' },
          { name: 'ariaLabel', type: 'string', description: 'Nombre accesible del grupo.' },
        ]"
      />
    </template>
  </DocPage>
</template>
