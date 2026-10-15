<script setup lang="ts" generic="Row extends Record<string, any>">
import { computed, ref, watch } from 'vue'
import RIcon from './RIcon.vue'
import RCheckbox from './RCheckbox.vue'
import type { Column, SortState } from '../types'

const props = withDefaults(
  defineProps<{
    columns: Column<Row>[]
    rows: Row[]
    /** Campo (o función) que identifica cada fila. Necesario para seleccionar. */
    rowKey?: string | ((row: Row) => string | number)
    /** Orden actual (v-model:sort). Sin él la tabla ordena por su cuenta. */
    sort?: SortState | null
    /** Casillas por fila; las claves elegidas van en v-model:selected. */
    selectable?: boolean
    selected?: (string | number)[]
    striped?: boolean
    density?: 'compact' | 'normal' | 'comfortable'
    loading?: boolean
    stickyHeader?: boolean
    emptyText?: string
    caption?: string
  }>(),
  {
    rowKey: 'id',
    sort: undefined,
    selectable: false,
    selected: () => [],
    striped: false,
    density: 'normal',
    loading: false,
    stickyHeader: false,
    emptyText: 'No hay datos',
  }
)

const emit = defineEmits<{
  'update:sort': [value: SortState | null]
  'update:selected': [value: (string | number)[]]
  'row-click': [row: Row, index: number]
}>()

defineSlots<
  {
    empty?: () => unknown
  } & Record<`cell-${string}`, (props: { row: Row; value: unknown; index: number }) => unknown>
>()

const localSort = ref<SortState | null>(props.sort ?? null)
watch(
  () => props.sort,
  (v) => {
    if (v !== undefined) localSort.value = v
  }
)

const keyOf = (row: Row, i: number): string | number =>
  typeof props.rowKey === 'function' ? props.rowKey(row) : (row[props.rowKey] ?? i)

function compare(a: unknown, b: unknown) {
  if (typeof a === 'number' && typeof b === 'number') return a - b
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime()
  return String(a ?? '').localeCompare(String(b ?? ''), undefined, { numeric: true, sensitivity: 'base' })
}

const sortedRows = computed(() => {
  const s = localSort.value
  if (!s) return props.rows
  const col = props.columns.find((c) => c.key === s.key)
  if (!col) return props.rows
  const factor = s.direction === 'asc' ? 1 : -1
  return [...props.rows].sort((a, b) => factor * (col.sort ? col.sort(a, b) : compare(a[s.key], b[s.key])))
})

function toggleSort(col: Column<Row>) {
  if (!col.sortable) return
  const s = localSort.value
  const next: SortState | null =
    s?.key !== col.key
      ? { key: col.key, direction: 'asc' }
      : s.direction === 'asc'
        ? { key: col.key, direction: 'desc' }
        : null
  localSort.value = next
  emit('update:sort', next)
}

const ariaSort = (col: Column<Row>) =>
  !col.sortable
    ? undefined
    : localSort.value?.key === col.key
      ? localSort.value.direction === 'asc'
        ? 'ascending'
        : 'descending'
      : 'none'

const allKeys = computed(() => sortedRows.value.map(keyOf))
const selectedSet = computed(() => new Set(props.selected))
const allChecked = computed(() => allKeys.value.length > 0 && allKeys.value.every((k) => selectedSet.value.has(k)))
const someChecked = computed(() => !allChecked.value && allKeys.value.some((k) => selectedSet.value.has(k)))

function toggleAll(on: boolean) {
  emit('update:selected', on ? allKeys.value : [])
}
function toggleRow(key: string | number, on: boolean) {
  emit('update:selected', on ? [...props.selected, key] : props.selected.filter((k) => k !== key))
}
</script>

<template>
  <div
    class="rk-table-wrap"
    :class="[`rk-table--${density}`, { 'rk-table--striped': striped, 'rk-table--sticky': stickyHeader, 'rk-table--loading': loading }]"
  >
    <table class="rk-table" :aria-busy="loading || undefined">
      <caption v-if="caption" class="rk-sr-only">{{ caption }}</caption>
      <thead>
        <tr>
          <th v-if="selectable" class="rk-table__check" scope="col">
            <RCheckbox
              size="sm"
              :model-value="allChecked"
              :indeterminate="someChecked"
              aria-label="Seleccionar todas las filas"
              @update:model-value="toggleAll"
            />
          </th>
          <th
            v-for="col in columns"
            :key="col.key"
            scope="col"
            :aria-sort="ariaSort(col)"
            :style="{ width: col.width, textAlign: col.align }"
          >
            <button
              v-if="col.sortable"
              type="button"
              class="rk-table__sort"
              :class="{ 'rk-table__sort--active': localSort?.key === col.key }"
              @click="toggleSort(col)"
            >
              {{ col.label }}
              <RIcon
                :name="localSort?.key === col.key ? (localSort.direction === 'asc' ? 'arrow-up' : 'arrow-down') : 'chevrons-up-down'"
                :size="13"
                :stroke-width="2.4"
              />
            </button>
            <template v-else>{{ col.label }}</template>
          </th>
        </tr>
      </thead>
      <tbody>
        <template v-if="loading && !rows.length">
          <tr v-for="n in 4" :key="`sk-${n}`" class="rk-table__skeleton-row">
            <td v-if="selectable" class="rk-table__check" />
            <td v-for="col in columns" :key="col.key">
              <span class="rk-table__skeleton" :style="{ width: `${45 + ((n * 17 + col.key.length * 7) % 45)}%` }" />
            </td>
          </tr>
        </template>
        <tr v-else-if="!rows.length">
          <td :colspan="columns.length + (selectable ? 1 : 0)" class="rk-table__empty">
            <slot name="empty">
              <RIcon name="inbox" :size="22" class="rk-table__empty-icon" />
              <span>{{ emptyText }}</span>
            </slot>
          </td>
        </tr>
        <tr
          v-for="(row, i) in sortedRows"
          v-else
          :key="keyOf(row, i)"
          :class="{ 'rk-table__row--selected': selectable && selectedSet.has(keyOf(row, i)) }"
          @click="emit('row-click', row, i)"
        >
          <td v-if="selectable" class="rk-table__check" @click.stop>
            <RCheckbox
              size="sm"
              :model-value="selectedSet.has(keyOf(row, i))"
              :aria-label="`Seleccionar fila ${i + 1}`"
              @update:model-value="toggleRow(keyOf(row, i), $event)"
            />
          </td>
          <td v-for="col in columns" :key="col.key" :style="{ textAlign: col.align }">
            <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]" :index="i">
              {{ row[col.key] }}
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
    <div v-if="loading && rows.length" class="rk-table__bar" aria-hidden="true" />
  </div>
</template>

<style scoped>
.rk-table-wrap {
  --_py: 12px;
  position: relative;
  width: 100%;
  overflow: auto;
  border: 1px solid var(--rk-rule);
  border-radius: var(--rk-radius-lg);
  background: var(--rk-surface);
  box-shadow: var(--rk-shadow-sm);
}
.rk-table--compact {
  --_py: 7px;
}
.rk-table--comfortable {
  --_py: 16px;
}
.rk-table--sticky {
  max-height: var(--rk-table-max-height, 420px);
}
.rk-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-family: var(--rk-font-sans);
  font-size: 0.9rem;
  color: var(--rk-fg);
  font-variant-numeric: tabular-nums;
}
.rk-table th,
.rk-table td {
  padding: var(--_py) 16px;
  text-align: left;
  border-bottom: 1px solid var(--rk-rule);
  white-space: nowrap;
}
.rk-table tbody tr:last-child td {
  border-bottom: 0;
}
.rk-table th {
  height: 40px;
  padding-block: 0;
  background: var(--rk-surface-2);
  font-family: var(--rk-font-mono);
  font-size: 0.72rem;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--rk-muted);
}
.rk-table--sticky th {
  position: sticky;
  top: 0;
  z-index: 1;
}
.rk-table__sort {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 0 -6px;
  padding: 4px 6px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  text-transform: inherit;
  cursor: pointer;
}
.rk-table__sort:hover {
  color: var(--rk-fg);
  background: var(--rk-surface-3);
}
.rk-table__sort--active {
  color: var(--rk-fg);
}
.rk-table__sort:focus-visible {
  outline: 2px solid var(--rk-focus);
}
.rk-table__check {
  width: 20px;
  padding-right: 0 !important;
}
.rk-table tbody tr {
  transition: background-color 120ms var(--rk-ease);
}
.rk-table--striped tbody tr:nth-child(even) {
  background: color-mix(in srgb, var(--rk-surface-2) 55%, transparent);
}
.rk-table tbody tr:hover {
  background: var(--rk-surface-2);
}
.rk-table__row--selected,
.rk-table__row--selected:hover {
  /* Tinte mínimo + filo lima a la izquierda: se distingue sin teñir la tabla de oliva. */
  background: color-mix(in srgb, var(--rk-accent) 6%, var(--rk-surface-2)) !important;
}
.rk-table__row--selected > td:first-child {
  box-shadow: inset 2px 0 0 var(--rk-accent);
}
.rk-table__empty {
  padding: 40px 16px !important;
  text-align: center !important;
  color: var(--rk-muted);
}
.rk-table__empty-icon {
  display: block;
  margin: 0 auto 8px;
}
.rk-table__skeleton {
  display: block;
  height: 10px;
  border-radius: var(--rk-radius-pill);
  background: linear-gradient(90deg, var(--rk-surface-2) 25%, var(--rk-surface-3) 50%, var(--rk-surface-2) 75%);
  background-size: 200% 100%;
  animation: rk-shimmer 1.4s ease-in-out infinite;
}
.rk-table--loading tbody {
  transition: opacity var(--rk-dur) var(--rk-ease);
}
.rk-table--loading:has(.rk-table__bar) tbody {
  opacity: 0.55;
}
.rk-table__bar {
  position: absolute;
  top: 39px;
  left: 0;
  right: 0;
  height: 2px;
  overflow: hidden;
}
.rk-table__bar::after {
  content: '';
  position: absolute;
  inset: 0;
  width: 35%;
  background: var(--rk-accent);
  animation: rk-table-bar 1.1s var(--rk-ease-in-out) infinite;
}
@keyframes rk-table-bar {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(300%);
  }
}
@media (prefers-reduced-motion: reduce) {
  .rk-table__skeleton,
  .rk-table__bar::after {
    animation-duration: 3s;
  }
}
</style>
