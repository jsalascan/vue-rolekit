<script setup lang="ts">
import { RTooltip, RButton } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const code = {
  basic: `<RTooltip text="Arriba"><RButton variant="outline">Arriba</RButton></RTooltip>
<RTooltip text="Abajo" placement="bottom">…</RTooltip>
<RTooltip text="Izquierda" placement="left">…</RTooltip>
<RTooltip text="Derecha" placement="right">…</RTooltip>`,
  shortcut: `<RTooltip text="Buscar" shortcut="⌘K">
  <RButton variant="ghost" icon="search" icon-only aria-label="Buscar" />
</RTooltip>`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Posiciones" description="También aparece al enfocar con el teclado; Esc lo oculta." :code="code.basic" min-height="200px">
      <RTooltip text="Arriba"><RButton variant="outline">Arriba</RButton></RTooltip>
      <RTooltip text="Abajo" placement="bottom"><RButton variant="outline">Abajo</RButton></RTooltip>
      <RTooltip text="Izquierda" placement="left"><RButton variant="outline">Izquierda</RButton></RTooltip>
      <RTooltip text="Derecha" placement="right"><RButton variant="outline">Derecha</RButton></RTooltip>
    </DocExample>
    <DocExample title="Con atajo" :code="code.shortcut">
      <RTooltip text="Buscar" shortcut="⌘K"><RButton variant="ghost" icon="search" icon-only aria-label="Buscar" /></RTooltip>
      <RTooltip text="Ajustes" shortcut="⌘,"><RButton variant="ghost" icon="settings" icon-only aria-label="Ajustes" /></RTooltip>
      <RTooltip text="Notificaciones" :delay="0"><RButton variant="ghost" icon="bell" icon-only aria-label="Notificaciones" /></RTooltip>
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'text', type: 'string', description: 'Texto del bocadillo.' },
          { name: 'placement', type: `'top' | 'bottom' | 'left' | 'right'`, default: `'top'`, description: 'Posición.' },
          { name: 'delay', type: 'number', default: '250', description: 'Retraso en ms.' },
          { name: 'shortcut', type: 'string', description: 'Atajo mostrado al lado.' },
        ]"
      />
    </template>
  </DocPage>
</template>
