<script setup lang="ts">
import { ref } from 'vue'
import { RTree, RInput, type TreeNode } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const files: TreeNode[] = [
  {
    id: 'src',
    label: 'src',
    children: [
      {
        id: 'components',
        label: 'components',
        children: [
          { id: 'RButton.vue', label: 'RButton.vue', icon: 'code', meta: '4 KB' },
          { id: 'RSelect.vue', label: 'RSelect.vue', icon: 'code', meta: '12 KB' },
          { id: 'RTree.vue', label: 'RTree.vue', icon: 'code', meta: '7 KB' },
        ],
      },
      { id: 'composables', label: 'composables', children: [{ id: 'useToast.ts', label: 'useToast.ts', icon: 'file', meta: '3 KB' }] },
      { id: 'index.ts', label: 'index.ts', icon: 'file', meta: '2 KB' },
    ],
  },
  { id: 'public', label: 'public', children: [{ id: 'favicon.svg', label: 'favicon.svg', icon: 'image' }] },
  { id: 'package.json', label: 'package.json', icon: 'package' },
  { id: 'README.md', label: 'README.md', icon: 'file', disabled: true },
]
const selected = ref<string | string[] | null>('RSelect.vue')
const expanded = ref(['src', 'components'])

const perms: TreeNode[] = [
  {
    id: 'proj',
    label: 'Proyectos',
    icon: 'folder',
    children: [
      { id: 'proj.read', label: 'Ver' },
      { id: 'proj.edit', label: 'Editar' },
      { id: 'proj.delete', label: 'Borrar' },
    ],
  },
  {
    id: 'team',
    label: 'Equipo',
    icon: 'users',
    children: [
      { id: 'team.invite', label: 'Invitar' },
      { id: 'team.roles', label: 'Cambiar roles' },
    ],
  },
  { id: 'billing', label: 'Facturación', icon: 'credit-card' },
]
const checked = ref<string | string[] | null>(['proj.read', 'proj.edit', 'billing'])
const permsOpen = ref(['proj', 'team'])
const query = ref('')
const code = {
  basic: `<RTree v-model="selected" v-model:expanded="expanded" :nodes="files" label="Archivos" />`,
  check: `<RTree v-model="checked" :nodes="perms" selection="checkbox" />`,
  filter: `<RInput v-model="query" icon="search" placeholder="Filtrar…" />
<RTree :nodes="files" :filter="query" selection="none" />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Explorador" description="→ despliega, ← pliega o sube al padre, Enter selecciona. Líneas guía entre niveles." :code="code.basic" align="stretch">
      <div class="tree-box"><RTree v-model="selected" v-model:expanded="expanded" :nodes="files" label="Archivos" /></div>
    </DocExample>
    <DocExample title="Casillas en cascada" description="Marcar un padre marca a sus hijos; con algunos marcados queda mixto." :code="code.check" align="stretch">
      <div class="tree-box"><RTree v-model="checked" v-model:expanded="permsOpen" :nodes="perms" selection="checkbox" label="Permisos" /></div>
    </DocExample>
    <DocExample title="Con filtro" description="Muestra las coincidencias y sus carpetas, ya desplegadas." :code="code.filter" align="stretch">
      <div class="tree-box">
        <RInput v-model="query" icon="search" placeholder="Prueba «use» o «vue»" size="sm" />
        <RTree :nodes="files" :filter="query" selection="none" label="Archivos" />
      </div>
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'nodes', type: 'TreeNode[]', description: '{ id, label, icon?, meta?, disabled?, children? }' },
          { name: 'modelValue', type: 'string | string[] | null', description: 'Id seleccionado o ids marcados.' },
          { name: 'expanded', type: 'string[]', description: 'Ids desplegados (v-model:expanded).' },
          { name: 'selection', type: `'none' | 'single' | 'checkbox'`, default: `'single'`, description: 'Modo de selección.' },
          { name: 'filter', type: 'string', description: 'Texto para filtrar.' },
          { name: 'guides', type: 'boolean', default: 'true', description: 'Líneas guía.' },
        ]"
      />
      <ApiTable title="Eventos" kind="events" :rows="[{ name: 'select', type: '(node: TreeNode)', description: 'Al seleccionar en modo single.' }]" />
    </template>
  </DocPage>
</template>

<style scoped>
.tree-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  max-width: 380px;
  margin-inline: auto;
  padding: 8px;
  border: 1px solid var(--rk-rule);
  border-radius: var(--rk-radius-lg);
  background: var(--rk-surface);
}
</style>
