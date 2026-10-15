<script setup lang="ts">
import { ref } from 'vue'
import { RColorPicker } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const brand = ref('#c6f432')
const bg = ref('#4d8bff')
const code = {
  popover: `<RColorPicker v-model="brand" label="Color de marca" />`,
  inline: `<RColorPicker v-model="bg" mode="inline" :swatches="['#4d8bff', '#a66bff', '#ff5d5d', '#ffb02e']" />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Desplegable" description="Arrastra en el área o usa las flechas (Mayús para pasos largos)." :code="code.popover" align="start" min-height="380px">
      <div class="demo-row" style="align-items: flex-start">
        <RColorPicker v-model="brand" label="Color de marca" />
        <div class="color-demo" :style="{ background: brand }">Aa</div>
      </div>
    </DocExample>
    <DocExample title="En línea" :code="code.inline">
      <RColorPicker v-model="bg" mode="inline" :swatches="['#4d8bff', '#a66bff', '#ff5d5d', '#ffb02e', '#3ddc97', '#0e0f13', '#ffffff', '#c6f432']" />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'string', description: 'Color #rrggbb (v-model).' },
          { name: 'mode', type: `'popover' | 'inline'`, default: `'popover'`, description: 'Panel desplegable o siempre visible.' },
          { name: 'swatches', type: 'string[]', description: 'Colores rápidos.' },
          { name: 'label', type: 'string', description: 'Etiqueta.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Desactiva.' },
        ]"
      />
    </template>
  </DocPage>
</template>

<style scoped>
.color-demo {
  display: grid;
  place-items: center;
  width: 120px;
  height: 64px;
  margin-top: 26px;
  border-radius: var(--rk-radius);
  font-family: var(--rk-font-display);
  font-weight: 900;
  font-size: 1.6rem;
  color: #0e0f13;
  transition: background-color 200ms;
}
</style>
