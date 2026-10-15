<script setup lang="ts">
import { RDivider, RButton } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const code = {
  basic: `<RDivider />
<RDivider>o continúa con</RDivider>
<RDivider align="start" icon="calendar">Esta semana</RDivider>
<RDivider variant="dashed" align="end">Fin</RDivider>`,
  vertical: `<RButton variant="ghost">Editar</RButton>
<RDivider orientation="vertical" spacing="sm" />
<RButton variant="ghost">Compartir</RButton>`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Horizontal" :code="code.basic" align="stretch">
      <div>
        <RDivider spacing="sm" />
        <RDivider>o continúa con</RDivider>
        <RDivider align="start" icon="calendar">Esta semana</RDivider>
        <RDivider variant="dashed" align="end" spacing="sm">Fin</RDivider>
      </div>
    </DocExample>
    <DocExample title="Vertical" :code="code.vertical">
      <div class="demo-row" style="height: 40px; gap: 0">
        <RButton variant="ghost" icon="edit">Editar</RButton>
        <RDivider orientation="vertical" spacing="sm" />
        <RButton variant="ghost" icon="link">Compartir</RButton>
        <RDivider orientation="vertical" spacing="sm" variant="dotted" />
        <RButton variant="ghost" icon="trash">Borrar</RButton>
      </div>
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'orientation', type: `'horizontal' | 'vertical'`, default: `'horizontal'`, description: 'Dirección.' },
          { name: 'align', type: `'start' | 'center' | 'end'`, default: `'center'`, description: 'Posición del texto.' },
          { name: 'variant', type: `'solid' | 'dashed' | 'dotted'`, default: `'solid'`, description: 'Trazo.' },
          { name: 'icon', type: 'IconName', description: 'Icono junto al texto.' },
          { name: 'spacing', type: `'none' | 'sm' | 'md' | 'lg'`, default: `'md'`, description: 'Margen alrededor.' },
        ]"
      />
    </template>
  </DocPage>
</template>
