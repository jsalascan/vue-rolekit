<script setup lang="ts">
import { ref } from 'vue'
import { RTable, RBadge, RAvatar, RButton, RSwitch, REmptyState, type Column, type SortState } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

interface Person {
  id: number
  name: string
  role: string
  status: 'Activo' | 'Pausa' | 'Baja'
  salary: number
}
const people: Person[] = [
  { id: 1, name: 'Ana López', role: 'Frontend', status: 'Activo', salary: 42000 },
  { id: 2, name: 'Bruno Díaz', role: 'Backend', status: 'Pausa', salary: 46500 },
  { id: 3, name: 'Carla Méndez', role: 'Diseño', status: 'Activo', salary: 39800 },
  { id: 4, name: 'David Ruiz', role: 'DevOps', status: 'Baja', salary: 51000 },
  { id: 5, name: 'Elena Torres', role: 'Producto', status: 'Activo', salary: 55200 },
]
const columns: Column<Person>[] = [
  { key: 'name', label: 'Nombre', sortable: true },
  { key: 'role', label: 'Equipo', sortable: true },
  { key: 'status', label: 'Estado' },
  { key: 'salary', label: 'Salario', sortable: true, align: 'right' },
]
const tone = { Activo: 'success', Pausa: 'warning', Baja: 'danger' } as const
const eur = (n: number) => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })

const sort = ref<SortState | null>({ key: 'salary', direction: 'desc' })
const selected = ref<(string | number)[]>([2])
const loading = ref(true)

const code = {
  basic: `<RTable :columns="columns" :rows="people" />`,
  rich: `<RTable v-model:sort="sort" v-model:selected="selected" :columns="columns" :rows="people" selectable>
  <template #cell-name="{ row }">
    <span class="persona"><RAvatar :name="row.name" size="xs" /> {{ row.name }}</span>
  </template>
  <template #cell-status="{ value }">
    <RBadge :tone="tone[value]" dot>{{ value }}</RBadge>
  </template>
  <template #cell-salary="{ value }">{{ eur(value) }}</template>
</RTable>`,
  loading: `<RTable :columns="columns" :rows="loading ? [] : people" :loading="loading" density="compact" striped />`,
  empty: `<RTable :columns="columns" :rows="[]">
  <template #empty>
    <REmptyState title="Aún no hay nadie" description="Invita a tu equipo para empezar." size="sm">
      <RButton size="sm" icon="plus">Invitar</RButton>
    </REmptyState>
  </template>
</RTable>`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Básico" :code="code.basic" align="stretch">
      <RTable :columns="columns" :rows="people" />
    </DocExample>

    <DocExample title="Ordenar, seleccionar y celdas propias" description="Pulsa las cabeceras para ordenar (asc → desc → sin orden). Cada celda acepta un slot cell-<clave>." :code="code.rich" align="stretch">
      <RTable v-model:sort="sort" v-model:selected="selected" :columns="columns" :rows="people" selectable>
        <template #cell-name="{ row }">
          <span style="display: inline-flex; align-items: center; gap: 10px; font-weight: 600">
            <RAvatar :name="row.name" size="xs" /> {{ row.name }}
          </span>
        </template>
        <template #cell-status="{ row }">
          <RBadge :tone="tone[row.status]" dot>{{ row.status }}</RBadge>
        </template>
        <template #cell-salary="{ row }">{{ eur(row.salary) }}</template>
      </RTable>
      <p class="demo-mono">sort: {{ sort ? `${sort.key} ${sort.direction}` : 'null' }} · seleccionadas: {{ selected.join(', ') || '—' }}</p>
    </DocExample>

    <DocExample title="Cargando, compacta y a rayas" description="Sin filas y con loading salen esqueletos; con filas, una barra lima arriba." :code="code.loading" align="stretch">
      <RSwitch v-model="loading" label="Cargando" />
      <RTable :columns="columns" :rows="loading ? [] : people" :loading="loading" density="compact" striped />
    </DocExample>

    <DocExample title="Vacía" :code="code.empty" align="stretch">
      <RTable :columns="columns" :rows="[]">
        <template #empty>
          <REmptyState title="Aún no hay nadie" description="Invita a tu equipo para empezar." size="sm" style="border: 0">
            <RButton size="sm" icon="plus">Invitar</RButton>
          </REmptyState>
        </template>
      </RTable>
    </DocExample>

    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'columns', type: 'Column[]', description: '{ key, label, sortable?, sort?, align?, width? }' },
          { name: 'rows', type: 'Row[]', description: 'Datos. La tabla es genérica: los slots conocen el tipo de fila.' },
          { name: 'rowKey', type: 'string | (row) => key', default: `'id'`, description: 'Identificador de fila.' },
          { name: 'sort', type: 'SortState | null', description: 'Orden actual (v-model:sort). Sin él ordena sola.' },
          { name: 'selectable', type: 'boolean', default: 'false', description: 'Casillas por fila.' },
          { name: 'selected', type: '(string | number)[]', default: '[]', description: 'Claves elegidas (v-model:selected).' },
          { name: 'density', type: `'compact' | 'normal' | 'comfortable'`, default: `'normal'`, description: 'Alto de fila.' },
          { name: 'striped', type: 'boolean', default: 'false', description: 'Filas alternas.' },
          { name: 'loading', type: 'boolean', default: 'false', description: 'Esqueletos o barra de carga.' },
          { name: 'stickyHeader', type: 'boolean', default: 'false', description: 'Cabecera fija (alto con --rk-table-max-height).' },
          { name: 'emptyText', type: 'string', default: `'No hay datos'`, description: 'Texto sin filas.' },
          { name: 'caption', type: 'string', description: 'Título accesible (oculto).' },
        ]"
      />
      <ApiTable title="Eventos" kind="events" :rows="[
        { name: 'update:sort', type: 'SortState | null', description: 'Al cambiar el orden.' },
        { name: 'update:selected', type: '(string | number)[]', description: 'Al marcar filas.' },
        { name: 'row-click', type: '(row, index)', description: 'Al pulsar una fila.' },
      ]" />
      <ApiTable title="Slots" kind="slots" :rows="[
        { name: 'cell-<key>', type: '{ row, value, index }', description: 'Contenido de la celda de esa columna.' },
        { name: 'empty', description: 'Contenido cuando no hay filas.' },
      ]" />
    </template>
  </DocPage>
</template>
