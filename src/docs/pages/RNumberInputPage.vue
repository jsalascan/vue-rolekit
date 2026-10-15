<script setup lang="ts">
import { ref } from 'vue'
import { RNumberInput } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const qty = ref<number | null>(2)
const price = ref<number | null>(1249.5)
const pct = ref<number | null>(0.15)
const weight = ref<number | null>(72.4)
const code = {
  basic: `<RNumberInput v-model="qty" label="Cantidad" :min="1" :max="10" hint="Mantén pulsado + para ir rápido" />`,
  format: `<RNumberInput v-model="price" label="Precio" :step="0.5" :format="{ style: 'currency', currency: 'EUR' }" />
<RNumberInput v-model="pct" label="Descuento" :step="0.01" :min="0" :max="1" :format="{ style: 'percent' }" />`,
  stacked: `<RNumberInput v-model="weight" label="Peso" :step="0.1" buttons="stacked">
  <template #suffix>kg</template>
</RNumberInput>`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Básico" description="Flechas ↑ ↓ suben y bajan; Re Pág / Av Pág de diez en diez; Inicio y Fin van a los límites." :code="code.basic" narrow>
      <RNumberInput v-model="qty" label="Cantidad" :min="1" :max="10" hint="Mantén pulsado + para ir rápido" />
    </DocExample>
    <DocExample title="Moneda y porcentaje" description="Sin foco se muestra con Intl.NumberFormat; al editar, el número limpio." :code="code.format" narrow>
      <RNumberInput v-model="price" label="Precio" :step="0.5" :format="{ style: 'currency', currency: 'EUR' }" />
      <RNumberInput v-model="pct" label="Descuento" :step="0.01" :min="0" :max="1" :format="{ style: 'percent' }" />
    </DocExample>
    <DocExample title="Botones apilados con unidad" :code="code.stacked" narrow>
      <RNumberInput v-model="weight" label="Peso" :step="0.1" buttons="stacked">
        <template #suffix>kg</template>
      </RNumberInput>
      <RNumberInput :model-value="3" label="Sin botones" buttons="none" size="sm" />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'number | null', description: 'Valor (v-model).' },
          { name: 'min / max', type: 'number', description: 'Límites. Los botones se desactivan al llegar.' },
          { name: 'step', type: 'number', default: '1', description: 'Incremento. Sus decimales fijan la precisión.' },
          { name: 'precision', type: 'number', description: 'Decimales fijos al mostrar y redondear.' },
          { name: 'format', type: 'Intl.NumberFormatOptions', description: 'Formato sin foco: moneda, porcentaje, unidades…' },
          { name: 'locale', type: 'string', default: `'es-ES'`, description: 'Idioma del formato.' },
          { name: 'buttons', type: `'split' | 'stacked' | 'none'`, default: `'split'`, description: 'Posición de los botones.' },
          { name: 'label / hint / error', type: 'string', description: 'Textos del campo.' },
          { name: 'size', type: `'sm' | 'md' | 'lg'`, default: `'md'`, description: 'Altura.' },
        ]"
      />
      <ApiTable title="Eventos" kind="events" :rows="[{ name: 'change', type: '(value: number | null)', description: 'Al confirmar un valor nuevo.' }]" />
    </template>
  </DocPage>
</template>
