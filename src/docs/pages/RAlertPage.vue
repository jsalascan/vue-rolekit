<script setup lang="ts">
import { ref } from 'vue'
import { RAlert, RButton } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const visible = ref(true)
const code = {
  tones: `<RAlert tone="info" title="Nueva versión">Ya está disponible la 2.0.</RAlert>
<RAlert tone="success" title="Pago recibido">Te hemos enviado la factura.</RAlert>
<RAlert tone="warning" title="Casi sin espacio">Has usado el 92 % del plan.</RAlert>
<RAlert tone="danger" title="No se pudo guardar">Revisa tu conexión.</RAlert>`,
  actions: `<RAlert tone="warning" variant="outline" title="Tu prueba acaba en 3 días" closable @close="visible = false">
  Elige un plan para no perder tus proyectos.
  <template #actions>
    <RButton size="sm">Ver planes</RButton>
    <RButton size="sm" variant="ghost">Más tarde</RButton>
  </template>
</RAlert>`,
  accent: `<RAlert variant="accent" icon="sparkles" title="¡Bienvenida!">Tu espacio está listo.</RAlert>`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Tonos" :code="code.tones" align="stretch">
      <RAlert tone="info" title="Nueva versión">Ya está disponible la 2.0 con 10 componentes nuevos.</RAlert>
      <RAlert tone="success" title="Pago recibido">Te hemos enviado la factura por correo.</RAlert>
      <RAlert tone="warning" title="Casi sin espacio">Has usado el 92 % de tu plan.</RAlert>
      <RAlert tone="danger" title="No se pudo guardar">Revisa tu conexión e inténtalo otra vez.</RAlert>
    </DocExample>
    <DocExample title="Acciones y cerrar" :code="code.actions" align="stretch">
      <RAlert v-if="visible" tone="warning" variant="outline" title="Tu prueba acaba en 3 días" closable @close="visible = false">
        Elige un plan para no perder tus proyectos.
        <template #actions>
          <RButton size="sm">Ver planes</RButton>
          <RButton size="sm" variant="ghost">Más tarde</RButton>
        </template>
      </RAlert>
      <RButton v-else size="sm" variant="outline" @click="visible = true">Volver a mostrar</RButton>
    </DocExample>
    <DocExample title="Lima" :code="code.accent" align="stretch">
      <RAlert variant="accent" icon="sparkles" title="¡Bienvenida!">Tu espacio está listo. Empieza creando un proyecto.</RAlert>
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'tone', type: `'info' | 'success' | 'warning' | 'danger' | 'neutral'`, default: `'info'`, description: 'Color e icono por defecto.' },
          { name: 'variant', type: `'soft' | 'outline' | 'accent'`, default: `'soft'`, description: 'Estilo.' },
          { name: 'title', type: 'string', description: 'Título en negrita.' },
          { name: 'icon', type: 'IconName | false', description: 'Icono propio o ninguno.' },
          { name: 'closable', type: 'boolean', default: 'false', description: 'Botón × que emite close.' },
        ]"
      />
      <ApiTable title="Slots" kind="slots" :rows="[{ name: 'default', description: 'Texto.' }, { name: 'actions', description: 'Botones debajo.' }]" />
    </template>
  </DocPage>
</template>
