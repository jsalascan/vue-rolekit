<script setup lang="ts">
import { ref } from 'vue'
import { RTagsInput } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const skills = ref(['Vue', 'TypeScript'])
const emails = ref<string[]>(['ana@equipo.dev'])
const isEmail = (t: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t) || 'No parece un correo'
const code = {
  basic: `<RTagsInput v-model="skills" label="Habilidades" placeholder="Añade una…"
  :suggestions="['Vite', 'Vitest', 'Pinia', 'Nuxt', 'Tailwind']" :max="6" />`,
  validate: `<RTagsInput v-model="emails" label="Invitar" :validate="isEmail" placeholder="correo@…" />
// const isEmail = (t) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(t) || 'No parece un correo'`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Básico" description="Enter o coma crean la etiqueta; Tab completa la sugerencia; ⌫ dos veces borra la última." :code="code.basic" narrow>
      <RTagsInput v-model="skills" label="Habilidades" placeholder="Añade una…" :suggestions="['Vite', 'Vitest', 'Pinia', 'Nuxt', 'Tailwind', 'Vue Router']" :max="6" />
    </DocExample>
    <DocExample title="Con validación" description="Pega una lista separada por comas o saltos de línea: entran las válidas." :code="code.validate" narrow>
      <RTagsInput v-model="emails" label="Invitar" :validate="isEmail" placeholder="correo@…" />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'string[]', description: 'Etiquetas (v-model).' },
          { name: 'separators', type: 'string[]', default: `[',']`, description: 'Teclas que cierran una etiqueta además de Enter.' },
          { name: 'max', type: 'number', description: 'Máximo de etiquetas; muestra el contador.' },
          { name: 'suggestions', type: 'string[]', description: 'Autocompletado en línea con Tab.' },
          { name: 'validate', type: '(tag) => true | string', description: 'Devuelve true o el mensaje de error.' },
          { name: 'allowDuplicates', type: 'boolean', default: 'false', description: 'Permite repetir.' },
        ]"
      />
      <ApiTable
        title="Eventos"
        kind="events"
        :rows="[
          { name: 'add', type: '(tag: string)', description: 'Al añadir.' },
          { name: 'remove', type: '(tag: string)', description: 'Al quitar.' },
        ]"
      />
    </template>
  </DocPage>
</template>
