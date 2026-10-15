<script setup lang="ts">
import { ref } from 'vue'
import { RListbox, type OptionValue, type SelectOption } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const region = ref<OptionValue | OptionValue[] | null>('eu')
const regions: SelectOption[] = [
  { value: 'eu', label: 'Europa (Fráncfort)', icon: 'globe', description: 'eu-central-1 · 12 ms' },
  { value: 'us', label: 'EE. UU. (Virginia)', icon: 'globe', description: 'us-east-1 · 96 ms' },
  { value: 'sa', label: 'Sudamérica (São Paulo)', icon: 'globe', description: 'sa-east-1 · 180 ms' },
  { value: 'ap', label: 'Asia (Tokio)', icon: 'globe', description: 'Mantenimiento', disabled: true },
]
const perms = ref<OptionValue | OptionValue[] | null>(['read', 'comment'])
const permissions: SelectOption[] = [
  { value: 'read', label: 'Leer', icon: 'eye' },
  { value: 'comment', label: 'Comentar', icon: 'mail' },
  { value: 'edit', label: 'Editar', icon: 'edit' },
  { value: 'invite', label: 'Invitar', icon: 'users' },
  { value: 'billing', label: 'Facturación', icon: 'credit-card' },
  { value: 'delete', label: 'Borrar', icon: 'trash' },
]
const code = {
  single: `<RListbox v-model="region" :options="regions" label="Región" />`,
  multi: `<RListbox v-model="perms" :options="permissions" multiple filter label="Permisos" />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Una opción" description="Lista siempre visible: ↑ ↓ para moverse y Enter o Espacio para elegir." :code="code.single" narrow>
      <RListbox v-model="region" :options="regions" label="Región" />
    </DocExample>
    <DocExample title="Varias, con filtro" description="Casillas, seleccionar todo con estado mixto y Ctrl+A." :code="code.multi" narrow>
      <RListbox v-model="perms" :options="permissions" multiple filter label="Permisos" />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'OptionValue | OptionValue[] | null', description: 'Selección (v-model).' },
          { name: 'options', type: 'SelectOption[]', description: '{ value, label, icon?, description?, disabled? }' },
          { name: 'multiple', type: 'boolean', default: 'false', description: 'Varias opciones.' },
          { name: 'filter', type: 'boolean', default: 'false', description: 'Campo para filtrar.' },
          { name: 'checkboxes', type: 'boolean', default: 'true', description: 'Casillas en modo múltiple.' },
          { name: 'maxHeight', type: 'string', default: `'280px'`, description: 'Alto antes de hacer scroll.' },
        ]"
      />
    </template>
  </DocPage>
</template>
