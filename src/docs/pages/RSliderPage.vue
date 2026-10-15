<script setup lang="ts">
import { ref } from 'vue'
import { RSlider } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const volume = ref<number | [number, number]>(62)
const price = ref<number | [number, number]>([120, 640])
const rating = ref<number | [number, number]>(3)
const euro = (v: number) => `${v} €`
const code = {
  basic: `<RSlider v-model="volume" label="Volumen" />`,
  range: `<RSlider v-model="price" label="Precio" :min="0" :max="1000" :step="10" :format="(v) => \`\${v} €\`" />`,
  marks: `<RSlider v-model="rating" label="Valoración" :min="1" :max="5" marks />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Básico" description="Arrastra o usa las flechas; RePág/AvPág saltan un 10 %." :code="code.basic" narrow>
      <RSlider v-model="volume" label="Volumen" />
    </DocExample>
    <DocExample title="Rango" description="Pasa un array de dos valores y salen dos pulgares." :code="code.range" narrow>
      <RSlider v-model="price" label="Precio" :min="0" :max="1000" :step="10" :format="euro" />
    </DocExample>
    <DocExample title="Con marcas" :code="code.marks" narrow>
      <RSlider v-model="rating" label="Valoración" :min="1" :max="5" marks />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'number | [number, number]', description: 'Valor o rango (v-model).' },
          { name: 'min / max / step', type: 'number', default: '0 / 100 / 1', description: 'Límites y paso.' },
          { name: 'label', type: 'string', description: 'Etiqueta con lectura del valor.' },
          { name: 'tooltip', type: 'boolean', default: 'true', description: 'Burbuja con el valor al arrastrar.' },
          { name: 'marks', type: 'boolean | number[]', default: 'false', description: 'Marcas en la pista.' },
          { name: 'format', type: '(v: number) => string', description: 'Formato del valor mostrado.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Desactiva el deslizador.' },
        ]"
      />
      <ApiTable title="Eventos" kind="events" :rows="[{ name: 'update:modelValue', type: 'number | [number, number]', description: 'Mientras se mueve.' }, { name: 'change', type: 'number | [number, number]', description: 'Al soltar.' }]" />
    </template>
  </DocPage>
</template>
