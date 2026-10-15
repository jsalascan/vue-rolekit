<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RProgressBar } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const upload = ref(12)
let t: ReturnType<typeof setInterval> | undefined
onMounted(() => (t = setInterval(() => (upload.value = upload.value >= 100 ? 0 : upload.value + 4), 300)))
onBeforeUnmount(() => clearInterval(t))
const code = {
  basic: `<RProgressBar :value="upload" label="Subiendo fotos" />`,
  tones: `<RProgressBar :value="82" tone="success" label="Almacenamiento" size="sm" />
<RProgressBar :value="64" tone="warning" label="Cuota de API" />
<RProgressBar :value="95" tone="danger" label="Memoria" size="lg" />`,
  segments: `<RProgressBar :value="3" :max="5" :segments="5" label="Paso 3 de 5" :show-value="false" />`,
  indeterminate: `<RProgressBar indeterminate label="Preparando…" />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Básico" :code="code.basic" narrow>
      <RProgressBar :value="upload" label="Subiendo fotos" />
    </DocExample>
    <DocExample title="Tonos y tamaños" :code="code.tones" narrow>
      <RProgressBar :value="82" tone="success" label="Almacenamiento" size="sm" />
      <RProgressBar :value="64" tone="warning" label="Cuota de API" />
      <RProgressBar :value="95" tone="danger" label="Memoria" size="lg" />
    </DocExample>
    <DocExample title="Por pasos" :code="code.segments" narrow>
      <RProgressBar :value="3" :max="5" :segments="5" label="Paso 3 de 5" :show-value="false" size="lg" />
    </DocExample>
    <DocExample title="Indeterminada" :code="code.indeterminate" narrow>
      <RProgressBar indeterminate label="Preparando…" />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'value / max', type: 'number', default: '0 / 100', description: 'Progreso.' },
          { name: 'label', type: 'string', description: 'Etiqueta.' },
          { name: 'showValue', type: 'boolean', default: 'true', description: 'Porcentaje a la derecha.' },
          { name: 'indeterminate', type: 'boolean', default: 'false', description: 'Sin valor conocido.' },
          { name: 'tone', type: `'accent' | 'success' | 'warning' | 'danger' | 'neutral'`, default: `'accent'`, description: 'Color.' },
          { name: 'size', type: `'sm' | 'md' | 'lg'`, default: `'md'`, description: 'Grosor.' },
          { name: 'segments', type: 'number', description: 'Divide la barra en tramos.' },
        ]"
      />
    </template>
  </DocPage>
</template>
