<script setup lang="ts">
import { ref } from 'vue'
import { RTextarea } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const bio = ref('Desarrollador en Tenerife. Me gusta entender los problemas antes de escribir código.')
const msg = ref('')
const tweet = ref('Probando vue-rolekit 2 ✨')

const code = {
  basic: `<RTextarea v-model="bio" label="Biografía" hint="Se muestra en tu perfil público." />`,
  auto: `<RTextarea v-model="msg" placeholder="Escribe un mensaje…" :rows="1" auto-resize :max-rows="6" />`,
  count: `<RTextarea v-model="tweet" label="Publicación" :maxlength="140" :rows="3" />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Básico" :code="code.basic" narrow>
      <RTextarea v-model="bio" label="Biografía" hint="Se muestra en tu perfil público." />
    </DocExample>
    <DocExample title="Crece con el texto" description="Con auto-resize empieza en una línea y crece hasta max-rows, como un chat." :code="code.auto" narrow>
      <RTextarea v-model="msg" placeholder="Escribe un mensaje… (prueba varias líneas)" :rows="1" auto-resize :max-rows="6" />
    </DocExample>
    <DocExample title="Contador y límite" description="Con maxlength aparece el contador, que se pone en rojo al llegar al tope." :code="code.count" narrow>
      <RTextarea v-model="tweet" label="Publicación" :maxlength="140" :rows="3" />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'string', description: 'Texto (v-model).' },
          { name: 'label / placeholder / hint / error', type: 'string', description: 'Igual que en RInput.' },
          { name: 'rows', type: 'number', default: '4', description: 'Líneas visibles al principio.' },
          { name: 'autoResize', type: 'boolean', default: 'false', description: 'Crece con el contenido.' },
          { name: 'maxRows', type: 'number', default: '12', description: 'Tope de crecimiento.' },
          { name: 'maxlength', type: 'number', description: 'Límite de caracteres y contador.' },
          { name: 'showCount', type: 'boolean', default: 'false', description: 'Contador sin límite.' },
          { name: 'disabled / required', type: 'boolean', default: 'false', description: 'Atributos nativos.' },
        ]"
      />
    </template>
  </DocPage>
</template>
