<script setup lang="ts">
import { RMenu, RButton, RAvatar, useToast, type MenuItem } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const toast = useToast()
const actions: MenuItem[] = [
  { label: 'Editar', icon: 'edit', shortcut: '⌘E' },
  { label: 'Duplicar', icon: 'copy', shortcut: '⌘D' },
  { label: 'Descargar', icon: 'download' },
  { separator: true },
  { label: 'Archivar', icon: 'folder', disabled: true },
  { label: 'Eliminar', icon: 'trash', danger: true, shortcut: '⌫' },
]
const account: MenuItem[] = [
  { heading: 'ana@rolekit.dev' },
  { label: 'Perfil', icon: 'user' },
  { label: 'Ajustes', icon: 'settings', shortcut: '⌘,' },
  { label: 'Facturación', icon: 'file' },
  { separator: true },
  { label: 'Cerrar sesión', icon: 'log-out' },
]
const code = {
  basic: `<RMenu :items="actions" @select="(item) => toast.show(item.label)">
  <template #trigger="{ toggle, props }">
    <RButton variant="outline" icon-right="chevron-down" v-bind="props" @click="toggle">Acciones</RButton>
  </template>
</RMenu>`,
  account: `<RMenu :items="account" placement="bottom-end">
  <template #trigger="{ toggle, props }">
    <button v-bind="props" @click="toggle"><RAvatar name="Ana López" status="online" /></button>
  </template>
</RMenu>`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Básico" description="Con el disparador enfocado: ↓ abre, flechas recorren, letras saltan, Enter elige, Esc cierra." :code="code.basic" min-height="360px" align="start">
      <RMenu :items="actions" @select="(item) => toast.show(`${item.label}`, { title: 'Acción' })">
        <template #trigger="{ toggle, props }">
          <RButton variant="outline" icon-right="chevron-down" v-bind="props" @click="toggle">Acciones</RButton>
        </template>
      </RMenu>
    </DocExample>
    <DocExample title="Menú de cuenta" description="Cualquier elemento sirve de disparador: el slot te da toggle y los atributos ARIA." :code="code.account" min-height="340px" align="start">
      <div style="display: flex; justify-content: flex-end; width: min(420px, 100%)">
        <RMenu :items="account" placement="bottom-end">
          <template #trigger="{ toggle, props }">
            <button v-bind="props" class="avatar-btn" aria-label="Cuenta" @click="toggle"><RAvatar name="Ana López" status="online" /></button>
          </template>
        </RMenu>
      </div>
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'items', type: 'MenuItem[]', description: '{ label, icon?, shortcut?, danger?, disabled?, separator?, heading?, onSelect? }' },
          { name: 'placement', type: `'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'`, default: `'bottom-start'`, description: 'Dónde se abre.' },
          { name: 'width', type: 'string', default: `'232px'`, description: 'Ancho del panel.' },
        ]"
      />
      <ApiTable title="Eventos" kind="events" :rows="[{ name: 'select', type: 'MenuItem', description: 'Al elegir una opción.' }]" />
      <ApiTable title="Slots" kind="slots" :rows="[{ name: 'trigger', type: '{ open, toggle, props }', description: 'El botón que abre el menú. Enlaza props con v-bind.' }]" />
    </template>
  </DocPage>
</template>

<style scoped>
.avatar-btn {
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  cursor: pointer;
}
</style>
