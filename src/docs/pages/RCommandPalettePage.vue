<script setup lang="ts">
import { ref } from 'vue'
import { RCommandPalette, RButton, RKbd, useToast, type CommandItem } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const open = ref(false)
const toast = useToast()
const say = (m: string) => () => toast.show(m)
const items: CommandItem[] = [
  { id: 'new', label: 'Nuevo proyecto', group: 'Crear', icon: 'plus', shortcut: 'mod+n', onSelect: say('Proyecto creado') },
  { id: 'invite', label: 'Invitar al equipo', group: 'Crear', icon: 'users', description: 'Manda un enlace por correo', onSelect: say('Invitación enviada') },
  { id: 'docs', label: 'Documentación', group: 'Ir a', icon: 'file', keywords: ['ayuda', 'guía'], onSelect: say('Abriendo docs…') },
  { id: 'settings', label: 'Ajustes', group: 'Ir a', icon: 'settings', shortcut: 'mod+,', onSelect: say('Ajustes') },
  { id: 'billing', label: 'Facturación', group: 'Ir a', icon: 'file', onSelect: say('Facturación') },
  { id: 'theme', label: 'Cambiar tema', group: 'Preferencias', icon: 'moon', onSelect: say('Tema cambiado') },
  { id: 'logout', label: 'Cerrar sesión', group: 'Preferencias', icon: 'log-out', onSelect: say('Hasta pronto') },
]
const code = {
  basic: `<RButton icon="command" @click="open = true">Abrir paleta</RButton>
<RCommandPalette v-model="open" :items="items" :hotkey="false" />

// items
{ id: 'new', label: 'Nuevo proyecto', group: 'Crear', icon: 'plus',
  shortcut: 'mod+n', onSelect: () => crear() }`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Básico" description="Búsqueda aproximada: «nvp» encuentra «Nuevo proyecto». La de esta web se abre con ⌘K / Ctrl+K." :code="code.basic">
      <RButton icon="command" @click="open = true">Abrir paleta</RButton>
      <span class="demo-muted">o prueba <RKbd keys="mod+k" /> en cualquier página</span>
      <RCommandPalette v-model="open" :items="items" :hotkey="false" />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'boolean', description: 'Abierta (v-model).' },
          { name: 'items', type: 'CommandItem[]', description: '{ id, label, group?, icon?, description?, shortcut?, keywords?, onSelect? }' },
          { name: 'placeholder', type: 'string', description: 'Texto del buscador.' },
          { name: 'emptyText', type: 'string', description: 'Texto sin resultados.' },
          { name: 'hotkey', type: 'string | false', default: `'k'`, description: 'Tecla con ⌘/Ctrl que la abre. false lo desactiva.' },
        ]"
      />
      <ApiTable title="Eventos" kind="events" :rows="[{ name: 'select', type: 'CommandItem', description: 'Al ejecutar un comando.' }]" />
    </template>
  </DocPage>
</template>
