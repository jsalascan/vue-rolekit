<script setup lang="ts">
import { ref, watch } from 'vue'
import { RAutocomplete, type SelectOption } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const city = ref('')
const cities = ['Madrid', 'Málaga', 'Barcelona', 'Bilbao', 'Valencia', 'Valladolid', 'Sevilla', 'Santander', 'Zaragoza', 'A Coruña', 'Granada', 'Murcia']

const pkg = ref('')
const pkgs: SelectOption[] = [
  { value: 'vue', label: 'vue', icon: 'sparkles', description: 'Framework progresivo' },
  { value: 'vite', label: 'vite', icon: 'zap', description: 'Servidor y bundler' },
  { value: 'vitest', label: 'vitest', icon: 'check-circle', description: 'Tests con Vite' },
  { value: 'pinia', label: 'pinia', icon: 'layers', description: 'Estado global' },
  { value: 'vue-router', label: 'vue-router', icon: 'compass', description: 'Rutas' },
  { value: 'vue-rolekit', label: 'vue-rolekit', icon: 'star', description: 'Esta librería' },
]

// Búsqueda remota simulada: el filtrado lo hace "el servidor".
const user = ref('')
const remote = ref<string[]>([])
const loading = ref(false)
const people = ['Ana García', 'Andrés Pérez', 'Beatriz Ruiz', 'Carlos Gómez', 'Carmen Díaz', 'David Martín', 'Elena Torres']
let t: ReturnType<typeof setTimeout> | undefined
watch(user, (q) => {
  clearTimeout(t)
  if (!q.trim()) return (remote.value = [])
  loading.value = true
  t = setTimeout(() => {
    remote.value = people.filter((p) => p.toLowerCase().includes(q.toLowerCase()))
    loading.value = false
  }, 600)
})

const code = {
  basic: `<RAutocomplete v-model="city" :options="cities" label="Ciudad" placeholder="Empieza a escribir…" />`,
  rich: `<RAutocomplete v-model="pkg" :options="pkgs" label="Paquete" icon="package" />`,
  remote: `<RAutocomplete v-model="user" :options="results" :filter="false" :loading="loading" label="Persona" />
// watch(user, (q) => buscarEnServidor(q))`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Básico" description="Primero las que empiezan por lo escrito; ignora tildes. Enter o Tab eligen." :code="code.basic" narrow align="start" min-height="300px">
      <RAutocomplete v-model="city" :options="cities" label="Ciudad" placeholder="Empieza a escribir…" />
    </DocExample>
    <DocExample title="Con iconos y descripción" :code="code.rich" narrow align="start" min-height="300px">
      <RAutocomplete v-model="pkg" :options="pkgs" label="Paquete" icon="package" placeholder="vue…" />
    </DocExample>
    <DocExample title="Búsqueda remota" description="Con filter=false filtras tú al recibir el texto; loading muestra el indicador." :code="code.remote" narrow align="start" min-height="260px">
      <RAutocomplete v-model="user" :options="remote" :filter="false" :loading="loading" label="Persona" icon="user" placeholder="Prueba «an»" />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'string', description: 'Texto del campo (v-model).' },
          { name: 'options', type: 'string[] | SelectOption[]', description: 'Sugerencias.' },
          { name: 'filter', type: 'boolean', default: 'true', description: 'Filtra en local.' },
          { name: 'loading', type: 'boolean', default: 'false', description: 'Indicador de carga.' },
          { name: 'minChars', type: 'number', default: '1', description: 'Caracteres antes de abrir.' },
          { name: 'emptyText', type: 'string', default: `'Sin resultados'`, description: 'Texto sin coincidencias.' },
          { name: 'icon', type: 'IconName', default: `'search'`, description: 'Icono del campo.' },
        ]"
      />
      <ApiTable
        title="Eventos"
        kind="events"
        :rows="[
          { name: 'select', type: '(option)', description: 'Al elegir una sugerencia.' },
          { name: 'search', type: '(query: string)', description: 'Cada vez que cambia el texto.' },
        ]"
      />
    </template>
  </DocPage>
</template>
