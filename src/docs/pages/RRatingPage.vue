<script setup lang="ts">
import { ref } from 'vue'
import { RRating } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const stars = ref(4)
const half = ref(3.5)
const love = ref(2)
const code = {
  basic: `<RRating v-model="stars" :labels="['Malo', 'Flojo', 'Bien', 'Muy bien', 'Excelente']" />`,
  half: `<RRating v-model="half" half show-value size="lg" />`,
  icon: `<RRating v-model="love" icon="heart" :max="3" />
<RRating :model-value="4.3" readonly size="sm" show-value />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Con etiquetas" description="Teclado: ← → o los números. Pulsar el valor actual lo borra." :code="code.basic">
      <RRating v-model="stars" :labels="['Malo', 'Flojo', 'Bien', 'Muy bien', 'Excelente']" />
    </DocExample>
    <DocExample title="Medias estrellas" :code="code.half">
      <RRating v-model="half" half show-value size="lg" />
    </DocExample>
    <DocExample title="Otro icono y solo lectura" :code="code.icon">
      <RRating v-model="love" icon="heart" :max="3" aria-label="Me gusta" />
      <RRating :model-value="4.3" readonly size="sm" show-value />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'number', description: 'Valor (v-model).' },
          { name: 'max', type: 'number', default: '5', description: 'Número de iconos.' },
          { name: 'half', type: 'boolean', default: 'false', description: 'Medias estrellas.' },
          { name: 'icon', type: 'IconName', default: `'star'`, description: 'Icono.' },
          { name: 'labels', type: 'string[]', description: 'Texto por valor; también para lectores de pantalla.' },
          { name: 'showValue', type: 'boolean', default: 'false', description: 'Muestra el número.' },
          { name: 'readonly / disabled', type: 'boolean', description: 'Sin interacción.' },
          { name: 'clearable', type: 'boolean', default: 'true', description: 'Pulsar el valor actual lo pone a 0.' },
        ]"
      />
    </template>
  </DocPage>
</template>
