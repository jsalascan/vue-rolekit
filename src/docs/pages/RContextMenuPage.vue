<script setup lang="ts">
import { RContextMenu, RIcon, useToast, type MenuItem } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const toast = useToast()
const say = (m: string) => () => toast.show(m)
const items: MenuItem[] = [
  { heading: 'Archivo' },
  { label: 'Abrir', icon: 'external-link', shortcut: 'mod+o', onSelect: say('Abierto') },
  { label: 'Renombrar', icon: 'edit', shortcut: 'f2', onSelect: say('Renombrado') },
  { label: 'Duplicar', icon: 'copy', shortcut: 'mod+d', onSelect: say('Duplicado') },
  { label: 'Descargar', icon: 'download', disabled: true },
  { separator: true },
  { label: 'Mover a la papelera', icon: 'trash', danger: true, shortcut: 'mod+backspace', onSelect: say('A la papelera') },
]
const code = {
  basic: `<RContextMenu :items="items">
  <div class="zona">Clic derecho aquí</div>
</RContextMenu>`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Básico" description="Clic derecho (o mantener pulsado en móvil). Con el foco en la zona, tecla Menú o Mayús+F10." :code="code.basic" align="stretch">
      <RContextMenu :items="items">
        <div class="zone">
          <RIcon name="file" :size="22" />
          <strong>informe-anual.pdf</strong>
          <small>Clic derecho para ver las opciones</small>
        </div>
      </RContextMenu>
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'items', type: 'MenuItem[]', description: '{ label, icon?, shortcut?, danger?, disabled?, separator?, heading?, onSelect? }' },
          { name: 'width', type: 'number', default: '232', description: 'Ancho del menú en px.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Usa el menú del navegador.' },
        ]"
      />
      <ApiTable
        title="Eventos"
        kind="events"
        :rows="[
          { name: 'select', type: '(item: MenuItem)', description: 'Al elegir una opción.' },
          { name: 'open / close', type: '()', description: 'Al abrir y cerrar.' },
        ]"
      />
    </template>
  </DocPage>
</template>

<style scoped>
.zone {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 200px;
  border: 1.5px dashed color-mix(in srgb, var(--rk-fg) 20%, var(--rk-rule));
  border-radius: var(--rk-radius-lg);
  color: var(--rk-fg);
  user-select: none;
}
.zone small {
  color: var(--rk-muted);
}
</style>
