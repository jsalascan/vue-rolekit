<script setup lang="ts">
import { ref } from 'vue'
import { RSelect, type OptionValue, type SelectOption } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const frameworks: SelectOption[] = [
  { value: 'vue', label: 'Vue' },
  { value: 'nuxt', label: 'Nuxt' },
  { value: 'vite', label: 'Vite' },
  { value: 'astro', label: 'Astro' },
  { value: 'svelte', label: 'Svelte', disabled: true },
]
const roles: SelectOption[] = [
  { value: 'admin', label: 'Administrador', description: 'Acceso total, incluida la facturación.', icon: 'lock' },
  { value: 'editor', label: 'Editor', description: 'Crea y edita contenido.', icon: 'edit' },
  { value: 'viewer', label: 'Lector', description: 'Solo puede ver.', icon: 'eye' },
]
const countries: SelectOption[] = [
  'Alemania', 'Argentina', 'Chile', 'Colombia', 'España', 'Estados Unidos', 'Francia', 'Italia', 'México', 'Países Bajos', 'Perú', 'Portugal', 'Reino Unido', 'Uruguay',
].map((c) => ({ value: c.toLowerCase(), label: c }))

const fw = ref<OptionValue | OptionValue[] | null>('vue')
const role = ref<OptionValue | OptionValue[] | null>('editor')
const country = ref<OptionValue | OptionValue[] | null>(null)
const tags = ref<OptionValue | OptionValue[] | null>(['vue', 'vite'])

const code = {
  basic: `<RSelect v-model="framework" label="Framework" :options="frameworks" />`,
  rich: `const roles = [
  { value: 'admin', label: 'Administrador', description: 'Acceso total…', icon: 'lock' },
  { value: 'editor', label: 'Editor', description: 'Crea y edita contenido.', icon: 'edit' },
  { value: 'viewer', label: 'Lector', description: 'Solo puede ver.', icon: 'eye' },
]

<RSelect v-model="role" label="Rol" :options="roles" />`,
  search: `<RSelect
  v-model="country"
  label="País"
  :options="countries"
  placeholder="Elige un país"
  searchable
  clearable
/>`,
  multiple: `<RSelect v-model="stack" label="Stack" :options="frameworks" multiple clearable />`,
  error: `<RSelect v-model="country" :options="countries" label="País" error="Campo obligatorio" />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Básico" description="Flechas, Inicio/Fin y escribir la inicial para saltar. Las opciones desactivadas se saltan." :code="code.basic" narrow min-height="320px" align="start">
      <RSelect v-model="fw" label="Framework" :options="frameworks" />
    </DocExample>
    <DocExample title="Con icono y descripción" :code="code.rich" narrow min-height="320px" align="start">
      <RSelect v-model="role" label="Rol" :options="roles" />
    </DocExample>
    <DocExample title="Con búsqueda" description="searchable añade un buscador al panel; clearable, un botón para vaciar." :code="code.search" narrow min-height="400px" align="start">
      <RSelect v-model="country" label="País" :options="countries" placeholder="Elige un país" searchable clearable />
    </DocExample>
    <DocExample title="Selección múltiple" description="Los elegidos salen como chips que se quitan con su ×. El panel no se cierra al marcar." :code="code.multiple" narrow min-height="340px" align="start">
      <RSelect v-model="tags" label="Stack" :options="frameworks" multiple clearable />
    </DocExample>
    <DocExample title="Con error" :code="code.error" narrow>
      <RSelect :model-value="null" :options="countries" label="País" error="Campo obligatorio" />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'OptionValue | OptionValue[] | null', description: 'Valor elegido (array con multiple).' },
          { name: 'options', type: 'SelectOption[]', description: '{ value, label, description?, icon?, disabled? }' },
          { name: 'label / placeholder / hint / error', type: 'string', description: 'Textos del campo.' },
          { name: 'multiple', type: 'boolean', default: 'false', description: 'Selección múltiple con chips.' },
          { name: 'searchable', type: 'boolean', default: 'false', description: 'Buscador dentro del panel.' },
          { name: 'clearable', type: 'boolean', default: 'false', description: 'Botón para vaciar.' },
          { name: 'size', type: `'sm' | 'md' | 'lg'`, default: `'md'`, description: 'Altura.' },
          { name: 'emptyText', type: 'string', default: `'Sin resultados'`, description: 'Texto cuando la búsqueda no encuentra nada.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Desactiva el campo.' },
        ]"
      />
      <ApiTable title="Eventos" kind="events" :rows="[{ name: 'update:modelValue', type: 'OptionValue | OptionValue[] | null', description: 'Al elegir o quitar.' }]" />
    </template>
  </DocPage>
</template>
