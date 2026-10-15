<script setup lang="ts">
import { ref } from 'vue'
import { RDatePicker } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const date = ref('2026-12-17')
const trip = ref('')
const en = ref('2026-07-04')
const code = {
  basic: `<RDatePicker v-model="date" label="Fecha de entrega" />`,
  limits: `<RDatePicker
  v-model="trip"
  label="Salida"
  min="2026-12-10"
  max="2027-01-20"
  clearable
  hint="Solo fechas de temporada."
/>`,
  locale: `<RDatePicker v-model="date" label="Date" locale="en-GB" />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Básico" description="Flechas para moverte por días, RePág/AvPág por meses. El punto marca hoy." :code="code.basic" narrow min-height="480px" align="start">
      <RDatePicker v-model="date" label="Fecha de entrega" />
    </DocExample>
    <DocExample title="Límites y borrar" description="Fuera de min y max los días salen tachados." :code="code.limits" narrow min-height="500px" align="start">
      <RDatePicker v-model="trip" label="Salida" min="2026-12-10" max="2027-01-20" clearable hint="Solo fechas de temporada." />
    </DocExample>
    <DocExample title="Otro idioma" description="Los nombres salen de Intl con el locale que pases." :code="code.locale" narrow min-height="480px" align="start">
      <RDatePicker v-model="en" label="Date" locale="en-GB" placeholder="Pick a date" />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'string', description: 'Fecha ISO YYYY-MM-DD o cadena vacía.' },
          { name: 'label / placeholder / hint / error', type: 'string', description: 'Textos del campo.' },
          { name: 'min / max', type: 'string', description: 'Límites ISO.' },
          { name: 'clearable', type: 'boolean', default: 'false', description: 'Botón para borrar.' },
          { name: 'locale', type: 'string', default: `'es-ES'`, description: 'Idioma de meses y días.' },
          { name: 'size', type: `'sm' | 'md' | 'lg'`, default: `'md'`, description: 'Altura.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Desactiva el campo.' },
        ]"
      />
    </template>
  </DocPage>
</template>
