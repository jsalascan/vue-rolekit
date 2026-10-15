<script setup lang="ts">
import { ref } from 'vue'
import { RSwitch } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const wifi = ref(true)
const s = ref({ notif: true, sound: false, digest: true })
const code = {
  basic: `<RSwitch v-model="wifi" label="Wi‑Fi" />`,
  sizes: `<RSwitch v-model="wifi" size="sm" />
<RSwitch v-model="wifi" size="md" />
<RSwitch v-model="wifi" size="lg" />`,
  settings: `<RSwitch v-model="notif" label="Notificaciones" description="Avisos en el escritorio." label-left />
<RSwitch v-model="sound" label="Sonido" description="Un pitido suave con cada aviso." label-left />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Básico" description="Mantén pulsado: el pulgar se estira hacia donde va." :code="code.basic">
      <RSwitch v-model="wifi" label="Wi‑Fi" />
    </DocExample>
    <DocExample title="Tamaños" :code="code.sizes">
      <RSwitch v-model="wifi" size="sm" aria-label="Pequeño" />
      <RSwitch v-model="wifi" size="md" aria-label="Mediano" />
      <RSwitch v-model="wifi" size="lg" aria-label="Grande" />
    </DocExample>
    <DocExample title="Lista de ajustes" description="Con label-left el texto va a la izquierda y el interruptor al borde derecho." :code="code.settings" narrow>
      <RSwitch v-model="s.notif" label="Notificaciones" description="Avisos en el escritorio." label-left />
      <RSwitch v-model="s.sound" label="Sonido" description="Un pitido suave con cada aviso." label-left />
      <RSwitch v-model="s.digest" label="Resumen semanal" description="Los lunes por la mañana." label-left />
      <RSwitch :model-value="false" label="Modo experto" description="Pronto." label-left disabled />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'boolean', description: 'Encendido (v-model).' },
          { name: 'label / description', type: 'string', description: 'Textos.' },
          { name: 'size', type: `'sm' | 'md' | 'lg'`, default: `'md'`, description: 'Tamaño.' },
          { name: 'labelLeft', type: 'boolean', default: 'false', description: 'Texto a la izquierda, a todo el ancho.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Desactiva el interruptor.' },
        ]"
      />
    </template>
  </DocPage>
</template>
