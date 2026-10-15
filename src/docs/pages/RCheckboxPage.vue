<script setup lang="ts">
import { computed, ref } from 'vue'
import { RCheckbox } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const terms = ref(true)
const news = ref(false)
const perms = ref({ leer: true, escribir: true, borrar: false })
const all = computed(() => Object.values(perms.value).every(Boolean))
const some = computed(() => !all.value && Object.values(perms.value).some(Boolean))
function setAll(v: boolean) {
  for (const k of Object.keys(perms.value) as (keyof typeof perms.value)[]) perms.value[k] = v
}

const code = {
  basic: `<RCheckbox v-model="terms" label="Acepto los términos" />
<RCheckbox v-model="news" label="Recibir novedades" description="Un correo al mes, sin spam." />`,
  mixed: `<RCheckbox :model-value="all" :indeterminate="some" label="Todos los permisos" @update:model-value="setAll" />
<RCheckbox v-model="perms.leer" label="Leer" />
<RCheckbox v-model="perms.escribir" label="Escribir" />
<RCheckbox v-model="perms.borrar" label="Borrar" />`,
  states: `<RCheckbox :model-value="true" label="Desactivada" disabled />
<RCheckbox v-model="news" size="sm" label="Pequeña" />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Básico" description="La marca se dibuja al marcar. Pulsa varias veces." :code="code.basic" align="start">
      <div class="demo-col">
        <RCheckbox v-model="terms" label="Acepto los términos" />
        <RCheckbox v-model="news" label="Recibir novedades" description="Un correo al mes, sin spam." />
      </div>
    </DocExample>
    <DocExample title="Estado mixto" description="indeterminate para «seleccionar todo» cuando solo hay parte marcada." :code="code.mixed" align="start">
      <div class="demo-col">
        <RCheckbox :model-value="all" :indeterminate="some" label="Todos los permisos" @update:model-value="setAll" />
        <div class="demo-col" style="padding-left: 30px; gap: 12px">
          <RCheckbox v-model="perms.leer" label="Leer" />
          <RCheckbox v-model="perms.escribir" label="Escribir" />
          <RCheckbox v-model="perms.borrar" label="Borrar" />
        </div>
      </div>
    </DocExample>
    <DocExample title="Desactivada y pequeña" :code="code.states">
      <RCheckbox :model-value="true" label="Desactivada" disabled />
      <RCheckbox v-model="news" size="sm" label="Pequeña" />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'boolean', description: 'Marcada (v-model).' },
          { name: 'label', type: 'string', description: 'Texto (o slot por defecto).' },
          { name: 'description', type: 'string', description: 'Texto secundario debajo.' },
          { name: 'indeterminate', type: 'boolean', default: 'false', description: 'Estado mixto (aria-checked=mixed).' },
          { name: 'size', type: `'sm' | 'md'`, default: `'md'`, description: 'Tamaño de la casilla.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Desactiva la casilla.' },
        ]"
      />
    </template>
  </DocPage>
</template>
