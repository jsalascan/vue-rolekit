<script setup lang="ts">
import { RBreadcrumb, type BreadcrumbItem } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const items: BreadcrumbItem[] = [
  { label: 'Inicio', to: '#', icon: 'home' },
  { label: 'Proyectos', to: '#' },
  { label: 'vue-rolekit', to: '#' },
  { label: 'Ajustes' },
]
const code = { basic: `<RBreadcrumb :items="[
  { label: 'Inicio', to: '/', icon: 'home' },
  { label: 'Proyectos', to: '/proyectos' },
  { label: 'vue-rolekit', to: '/proyectos/rolekit' },
  { label: 'Ajustes' },
]" />` }
</script>

<template>
  <DocPage>
    <DocExample title="Básico" description="El último elemento es la página actual (aria-current)." :code="code.basic">
      <div class="demo-col" style="width: auto">
        <RBreadcrumb :items="items" />
        <RBreadcrumb :items="items" separator="slash" />
      </div>
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'items', type: 'BreadcrumbItem[]', description: '{ label, to?, icon? }' },
          { name: 'separator', type: `'chevron' | 'slash'`, default: `'chevron'`, description: 'Separador.' },
        ]"
      />
    </template>
  </DocPage>
</template>
