<script setup lang="ts">
import { ref } from 'vue'
import { RTabs, type TabItem } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const a = ref('resumen')
const b = ref('code')
const c = ref('all')
const tabs: TabItem[] = [
  { value: 'resumen', label: 'Resumen' },
  { value: 'actividad', label: 'Actividad' },
  { value: 'ajustes', label: 'Ajustes' },
  { value: 'facturas', label: 'Facturas', disabled: true },
]
const iconTabs: TabItem[] = [
  { value: 'code', label: 'Código', icon: 'file' },
  { value: 'issues', label: 'Incidencias', icon: 'alert-circle', badge: 12 },
  { value: 'prs', label: 'Pull requests', icon: 'arrow-up-right', badge: 3 },
]
const pill: TabItem[] = [
  { value: 'all', label: 'Todo' },
  { value: 'unread', label: 'Sin leer', badge: 4 },
  { value: 'archived', label: 'Archivado' },
]
const code = {
  line: `<RTabs v-model="tab" :tabs="tabs">
  <template #resumen>…</template>
  <template #actividad>…</template>
  <template #ajustes>…</template>
</RTabs>`,
  icons: `<RTabs v-model="tab" :tabs="[
  { value: 'code', label: 'Código', icon: 'file' },
  { value: 'issues', label: 'Incidencias', icon: 'alert-circle', badge: 12 },
  { value: 'prs', label: 'Pull requests', icon: 'arrow-up-right', badge: 3 },
]" variant="enclosed" />`,
  pill: `<RTabs v-model="tab" :tabs="tabs" variant="pill" />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Subrayado" description="El indicador se desliza y cambia de ancho. Flechas, Inicio y Fin para moverse." :code="code.line" align="stretch">
      <RTabs v-model="a" :tabs="tabs">
        <template #resumen><p class="demo-muted">Ventas, usuarios y actividad de los últimos 30 días.</p></template>
        <template #actividad><p class="demo-muted">Ana publicó una versión hace 2 horas.</p></template>
        <template #ajustes><p class="demo-muted">Nombre del proyecto, dominio y miembros.</p></template>
      </RTabs>
    </DocExample>
    <DocExample title="Con iconos y contadores" :code="code.icons" align="stretch">
      <RTabs v-model="b" :tabs="iconTabs" variant="enclosed">
        <template #code><p class="demo-muted">src/ · tests/ · package.json</p></template>
        <template #issues><p class="demo-muted">12 incidencias abiertas.</p></template>
        <template #prs><p class="demo-muted">3 pull requests esperando revisión.</p></template>
      </RTabs>
    </DocExample>
    <DocExample title="Píldora" :code="code.pill" align="stretch">
      <RTabs v-model="c" :tabs="pill" variant="pill">
        <template #all><p class="demo-muted">Todos los mensajes.</p></template>
        <template #unread><p class="demo-muted">4 sin leer.</p></template>
        <template #archived><p class="demo-muted">Nada archivado.</p></template>
      </RTabs>
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'string', description: 'Pestaña activa (v-model).' },
          { name: 'tabs', type: 'TabItem[]', description: '{ value, label, icon?, badge?, disabled? }' },
          { name: 'variant', type: `'line' | 'pill' | 'enclosed'`, default: `'line'`, description: 'Estilo.' },
          { name: 'size', type: `'sm' | 'md'`, default: `'md'`, description: 'Tamaño.' },
          { name: 'block', type: 'boolean', default: 'false', description: 'Pestañas a todo el ancho.' },
        ]"
      />
      <ApiTable title="Slots" kind="slots" :rows="[{ name: '<value>', description: 'Un slot por pestaña con su contenido.' }]" />
    </template>
  </DocPage>
</template>
