<script setup lang="ts">
import { ref } from 'vue'
import { RStepper, RButton, RInput, RRadioGroup, type StepItem } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const step = ref(1)
const steps: StepItem[] = [
  { title: 'Cuenta', description: 'Correo y contraseña' },
  { title: 'Plan', description: 'Elige uno' },
  { title: 'Pago', description: 'Tarjeta' },
  { title: 'Listo' },
]
const plan = ref('pro')
const vstep = ref(2)
const vsteps: StepItem[] = [
  { title: 'Repositorio conectado', icon: 'github' },
  { title: 'Build', description: 'pnpm build · 41 s' },
  { title: 'Tests', description: '3 fallos en RTable.spec', error: true },
  { title: 'Despliegue', icon: 'rocket' },
]
const code = {
  basic: `<RStepper v-model="step" :steps="steps">
  <template #default="{ index }">…contenido del paso…</template>
</RStepper>`,
  vertical: `<RStepper v-model="vstep" :steps="vsteps" orientation="vertical" :clickable="false" />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Asistente" description="Los pasos hechos se pueden volver a pulsar; la línea se rellena al avanzar." :code="code.basic" align="stretch">
      <RStepper v-model="step" :steps="steps">
        <template #default="{ index }">
          <div class="pane">
            <template v-if="index === 0">
              <RInput label="Correo" model-value="ana@equipo.dev" />
            </template>
            <template v-else-if="index === 1">
              <RRadioGroup
                v-model="plan"
                variant="card"
                orientation="horizontal"
                :options="[
                  { value: 'free', label: 'Gratis', description: '1 proyecto' },
                  { value: 'pro', label: 'Pro', description: '12 €/mes' },
                ]"
              />
            </template>
            <template v-else-if="index === 2"><RInput model-value="" label="Tarjeta" icon="credit-card" placeholder="4242 4242 4242 4242" /></template>
            <template v-else><p class="done">Todo listo. Ya puedes empezar.</p></template>
            <div class="nav">
              <RButton variant="ghost" :disabled="step === 0" icon="arrow-left" @click="step--">Atrás</RButton>
              <RButton v-if="step < steps.length - 1" icon-right="arrow-right" @click="step++">Siguiente</RButton>
              <RButton v-else variant="secondary" icon="refresh" @click="step = 0">Empezar de nuevo</RButton>
            </div>
          </div>
        </template>
      </RStepper>
    </DocExample>
    <DocExample title="Vertical con error" :code="code.vertical" align="start">
      <RStepper v-model="vstep" :steps="vsteps" orientation="vertical" :clickable="false" />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'number', description: 'Paso actual, desde 0 (v-model).' },
          { name: 'steps', type: 'StepItem[]', description: '{ title, description?, icon?, disabled?, error? }' },
          { name: 'orientation', type: `'horizontal' | 'vertical'`, default: `'horizontal'`, description: 'Dirección.' },
          { name: 'clickable', type: 'boolean', default: 'true', description: 'Pulsar un paso lleva a él.' },
          { name: 'linear', type: 'boolean', default: 'true', description: 'Solo a pasos ya visitados.' },
        ]"
      />
      <ApiTable title="Slots" kind="slots" :rows="[{ name: 'default', type: '{ step, index }', description: 'Contenido del paso actual, con transición.' }]" />
    </template>
  </DocPage>
</template>

<style scoped>
.pane {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 460px;
}
.nav {
  display: flex;
  justify-content: space-between;
}
.done {
  margin: 0;
  font-size: 1rem;
}
</style>
