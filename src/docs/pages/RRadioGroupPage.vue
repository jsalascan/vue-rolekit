<script setup lang="ts">
import { ref } from 'vue'
import { RRadioGroup, type OptionValue, type SelectOption } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const ship = ref<OptionValue | null>('std')
const plan = ref<OptionValue | null>('pro')
const shipping: SelectOption[] = [
  { value: 'std', label: 'Estándar', description: '3–5 días · gratis' },
  { value: 'exp', label: 'Exprés', description: '24 h · 4,90 €' },
  { value: 'pick', label: 'Recogida en tienda', description: 'Hoy mismo', disabled: true },
]
const plans: SelectOption[] = [
  { value: 'free', label: 'Gratis', description: '1 proyecto · comunidad', icon: 'user' },
  { value: 'pro', label: 'Pro', description: 'Ilimitado · 12 €/mes', icon: 'zap' },
  { value: 'team', label: 'Equipo', description: 'Hasta 20 personas', icon: 'users' },
]
const code = {
  basic: `<RRadioGroup v-model="ship" label="Envío" :options="shipping" />`,
  cards: `<RRadioGroup v-model="plan" :options="plans" variant="card" orientation="horizontal" />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Básico" :code="code.basic" align="start">
      <RRadioGroup v-model="ship" label="Envío" :options="shipping" />
    </DocExample>
    <DocExample title="Tarjetas" description="variant='card' para elegir plan, método de pago o tema." :code="code.cards" align="stretch">
      <RRadioGroup v-model="plan" :options="plans" variant="card" orientation="horizontal" />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'OptionValue | null', description: 'Opción elegida (v-model).' },
          { name: 'options', type: 'SelectOption[]', description: 'Las mismas opciones que RSelect.' },
          { name: 'label', type: 'string', description: 'Leyenda del grupo.' },
          { name: 'variant', type: `'default' | 'card'`, default: `'default'`, description: 'Lista o tarjetas.' },
          { name: 'orientation', type: `'vertical' | 'horizontal'`, default: `'vertical'`, description: 'Dirección.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Desactiva todo el grupo.' },
        ]"
      />
    </template>
  </DocPage>
</template>
