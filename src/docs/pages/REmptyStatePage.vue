<script setup lang="ts">
import { REmptyState, RButton } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const code = {
  basic: `<REmptyState icon="folder" title="Aún no hay proyectos" description="Crea el primero o importa uno desde GitHub.">
  <RButton icon="plus">Nuevo proyecto</RButton>
  <RButton variant="outline" icon="github">Importar</RButton>
</REmptyState>`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Básico" :code="code.basic" align="stretch">
      <REmptyState icon="folder" title="Aún no hay proyectos" description="Crea el primero o importa uno desde GitHub.">
        <RButton icon="plus">Nuevo proyecto</RButton>
        <RButton variant="outline" icon="github">Importar</RButton>
      </REmptyState>
      <REmptyState icon="search" title="Sin resultados" description="Prueba con otras palabras." size="sm" />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'title', type: 'string', description: 'Título.' },
          { name: 'description', type: 'string', description: 'Texto de ayuda.' },
          { name: 'icon', type: 'IconName', default: `'inbox'`, description: 'Icono.' },
          { name: 'size', type: `'sm' | 'md'`, default: `'md'`, description: 'Tamaño.' },
        ]"
      />
      <ApiTable title="Slots" kind="slots" :rows="[{ name: 'default', description: 'Botones de acción.' }]" />
    </template>
  </DocPage>
</template>
