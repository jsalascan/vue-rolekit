<script setup lang="ts">
import { computed, nextTick, ref, useId } from 'vue'
import RIcon from './RIcon.vue'
import type { TreeNode } from '../types'

const props = withDefaults(
  defineProps<{
    nodes: TreeNode[]
    /** Ids desplegados (v-model:expanded). */
    expanded?: string[]
    /** Id seleccionado (selection="single") o ids marcados (selection="checkbox"). */
    modelValue?: string | string[] | null
    selection?: 'none' | 'single' | 'checkbox'
    /** Filtra mostrando los nodos que coinciden y sus padres. */
    filter?: string
    /** Líneas guía entre niveles. */
    guides?: boolean
    label?: string
  }>(),
  { expanded: () => [], modelValue: null, selection: 'single', guides: true }
)

const emit = defineEmits<{
  'update:expanded': [ids: string[]]
  'update:modelValue': [value: string | string[] | null]
  select: [node: TreeNode]
}>()

const id = useId()
const treeEl = ref<HTMLElement | null>(null)
const focusId = ref<string | null>(null)
const localExpanded = ref<string[]>([...props.expanded])
const openSet = computed(() => new Set(props.expanded.length ? props.expanded : localExpanded.value))

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

interface Row {
  node: TreeNode
  depth: number
  parent: string | null
  hasChildren: boolean
  open: boolean
  last: boolean[]
  match: boolean
}

/** Ids que siguen visibles con el filtro: los que coinciden y sus antepasados. */
const filterKeep = computed(() => {
  const q = norm(props.filter?.trim() ?? '')
  if (!q) return null
  const keep = new Set<string>()
  const walk = (list: TreeNode[], path: string[]): void => {
    for (const n of list) {
      if (norm(n.label).includes(q)) for (const p of [...path, n.id]) keep.add(p)
      if (n.children) walk(n.children, [...path, n.id])
    }
  }
  walk(props.nodes, [])
  return keep
})

const rows = computed(() => {
  const out: Row[] = []
  const q = norm(props.filter?.trim() ?? '')
  const walk = (list: TreeNode[], depth: number, parent: string | null, last: boolean[]) => {
    const shown = filterKeep.value ? list.filter((n) => filterKeep.value!.has(n.id)) : list
    shown.forEach((n, i) => {
      const hasChildren = !!n.children?.length
      const open = hasChildren && (filterKeep.value ? true : openSet.value.has(n.id))
      const isLast = i === shown.length - 1
      out.push({ node: n, depth, parent, hasChildren, open, last: [...last, isLast], match: !!q && norm(n.label).includes(q) })
      if (open) walk(n.children!, depth + 1, n.id, [...last, isLast])
    })
  }
  walk(props.nodes, 0, null, [])
  return out
})

// ---- selección por casillas con estado mixto ----
const checked = computed(() => new Set(Array.isArray(props.modelValue) ? props.modelValue : []))
function leaves(n: TreeNode): string[] {
  return n.children?.length ? n.children.flatMap(leaves) : [n.id]
}
function checkState(n: TreeNode): 'on' | 'off' | 'mixed' {
  const l = leaves(n)
  const on = l.filter((x) => checked.value.has(x)).length
  return on === 0 ? 'off' : on === l.length ? 'on' : 'mixed'
}
function toggleCheck(n: TreeNode) {
  const next = new Set(checked.value)
  const l = leaves(n)
  const turnOn = checkState(n) !== 'on'
  for (const x of l) turnOn ? next.add(x) : next.delete(x)
  emit('update:modelValue', [...next])
}

function toggleOpen(n: TreeNode) {
  const set = new Set(openSet.value)
  if (set.has(n.id)) set.delete(n.id)
  else set.add(n.id)
  localExpanded.value = [...set]
  emit('update:expanded', [...set])
}

function activate(r: Row) {
  focusId.value = r.node.id
  if (r.node.disabled) return
  if (props.selection === 'checkbox') toggleCheck(r.node)
  else if (props.selection === 'single') {
    emit('update:modelValue', r.node.id)
    emit('select', r.node)
  } else if (r.hasChildren) toggleOpen(r.node)
}

const isSelected = (n: TreeNode) =>
  props.selection === 'single' ? props.modelValue === n.id : props.selection === 'checkbox' ? checkState(n) === 'on' : false

function focusRow(i: number) {
  const r = rows.value[Math.max(0, Math.min(rows.value.length - 1, i))]
  if (!r) return
  focusId.value = r.node.id
  nextTick(() =>
    [...(treeEl.value?.querySelectorAll<HTMLElement>('[data-id]') ?? [])].find((el) => el.dataset.id === r.node.id)?.focus()
  )
}

function onKeydown(e: KeyboardEvent, r: Row) {
  const i = rows.value.indexOf(r)
  switch (e.key) {
    case 'ArrowDown':
      focusRow(i + 1)
      break
    case 'ArrowUp':
      focusRow(i - 1)
      break
    case 'ArrowRight':
      if (r.hasChildren && !r.open) toggleOpen(r.node)
      else if (r.open) focusRow(i + 1)
      break
    case 'ArrowLeft':
      if (r.open) toggleOpen(r.node)
      else if (r.parent) focusRow(rows.value.findIndex((x) => x.node.id === r.parent))
      break
    case 'Home':
      focusRow(0)
      break
    case 'End':
      focusRow(rows.value.length - 1)
      break
    case 'Enter':
    case ' ':
      activate(r)
      break
    default:
      return
  }
  e.preventDefault()
}

const tabId = computed(() => focusId.value ?? (typeof props.modelValue === 'string' ? props.modelValue : rows.value[0]?.node.id))
</script>

<template>
  <ul
    ref="treeEl"
    class="rk-tree"
    :class="{ 'rk-tree--guides': guides }"
    role="tree"
    :aria-label="label || 'Árbol'"
    :aria-multiselectable="selection === 'checkbox' || undefined"
  >
    <li
      v-for="r in rows"
      :key="r.node.id"
      :data-id="r.node.id"
      role="treeitem"
      class="rk-tree__row"
      :class="{
        'rk-tree__row--selected': isSelected(r.node) && selection === 'single',
        'rk-tree__row--disabled': r.node.disabled,
      }"
      :style="{ '--_depth': r.depth }"
      :tabindex="r.node.id === tabId ? 0 : -1"
      :aria-level="r.depth + 1"
      :aria-expanded="r.hasChildren ? r.open : undefined"
      :aria-selected="selection !== 'none' ? isSelected(r.node) : undefined"
      :aria-checked="selection === 'checkbox' ? (checkState(r.node) === 'mixed' ? 'mixed' : checkState(r.node) === 'on') : undefined"
      :aria-disabled="r.node.disabled || undefined"
      @click="activate(r)"
      @keydown="onKeydown($event, r)"
      @focus="focusId = r.node.id"
    >
      <span v-for="d in r.depth" :key="d" class="rk-tree__indent" :class="{ 'rk-tree__indent--line': guides && !r.last[d - 1] }" aria-hidden="true" />
      <button
        v-if="r.hasChildren"
        type="button"
        class="rk-tree__toggle"
        :class="{ 'rk-tree__toggle--open': r.open }"
        tabindex="-1"
        :aria-label="r.open ? 'Plegar' : 'Desplegar'"
        @click.stop="toggleOpen(r.node)"
      >
        <RIcon name="chevron-right" :size="14" />
      </button>
      <span v-else class="rk-tree__toggle rk-tree__toggle--leaf" aria-hidden="true" />
      <span
        v-if="selection === 'checkbox'"
        class="rk-tree__check"
        :class="`rk-tree__check--${checkState(r.node)}`"
        aria-hidden="true"
      >
        <RIcon :name="checkState(r.node) === 'mixed' ? 'minus' : 'check'" :size="12" :stroke-width="3" />
      </span>
      <span v-if="r.node.icon || r.hasChildren" class="rk-tree__icon" aria-hidden="true">
        <RIcon :name="r.node.icon || 'folder'" :size="16" />
      </span>
      <span class="rk-tree__label" :class="{ 'rk-tree__label--match': r.match }">{{ r.node.label }}</span>
      <span v-if="r.node.meta" class="rk-tree__meta">{{ r.node.meta }}</span>
    </li>
    <li v-if="!rows.length" class="rk-tree__empty" role="none">Nada coincide con «{{ filter }}»</li>
  </ul>
</template>

<style scoped>
.rk-tree {
  margin: 0;
  padding: 4px;
  list-style: none;
  font-family: var(--rk-font-sans);
  font-size: 0.9rem;
  color: var(--rk-fg);
}
.rk-tree__row {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 8px 0 4px;
  border-radius: var(--rk-radius-sm);
  cursor: pointer;
  outline: none;
  user-select: none;
  transition: background-color var(--rk-dur) var(--rk-ease);
}
.rk-tree__row:hover {
  background: var(--rk-surface-2);
}
.rk-tree__row:focus-visible {
  box-shadow: inset 0 0 0 2px var(--rk-focus);
}
.rk-tree__row--selected,
.rk-tree__row--selected:hover {
  background: var(--rk-surface-3);
  font-weight: 600;
  box-shadow: inset 3px 0 0 var(--rk-accent);
}
.rk-tree__row--selected .rk-tree__icon {
  color: var(--rk-accent-ink);
}
.rk-tree__row--disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.rk-tree__indent {
  position: relative;
  flex-shrink: 0;
  align-self: stretch;
  width: 14px;
}
.rk-tree__indent--line::before {
  content: '';
  position: absolute;
  top: -1px;
  bottom: -1px;
  left: 50%;
  width: 1px;
  background: var(--rk-rule);
}
.rk-tree__toggle {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--rk-muted);
  cursor: pointer;
  transition:
    transform 200ms var(--rk-ease),
    background-color var(--rk-dur) var(--rk-ease);
}
.rk-tree__toggle:hover {
  background: var(--rk-surface-3);
  color: var(--rk-fg);
}
.rk-tree__toggle--open {
  transform: rotate(90deg);
}
.rk-tree__toggle--leaf {
  cursor: inherit;
}
.rk-tree__toggle--leaf:hover {
  background: transparent;
}
.rk-tree__check {
  box-sizing: border-box;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--rk-fg) 30%, var(--rk-rule));
  border-radius: 5px;
  color: transparent;
  transition:
    background-color var(--rk-dur) var(--rk-ease),
    box-shadow var(--rk-dur) var(--rk-ease);
}
.rk-tree__check :deep(svg) {
  display: block;
}
.rk-tree__check--on,
.rk-tree__check--mixed {
  box-shadow: inset 0 0 0 1.5px var(--rk-accent);
  background: var(--rk-accent);
  color: var(--rk-on-accent);
}
.rk-tree__icon {
  display: grid;
  place-items: center;
  color: var(--rk-muted);
}
.rk-tree__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.rk-tree__label--match {
  font-weight: 700;
  text-decoration: underline;
  text-decoration-color: var(--rk-accent);
  text-decoration-thickness: 3px;
  text-underline-offset: 3px;
}
.rk-tree__meta {
  font-family: var(--rk-font-mono);
  font-size: 0.72rem;
  color: var(--rk-muted);
}
.rk-tree__empty {
  padding: 14px 8px;
  font-size: 0.875rem;
  color: var(--rk-muted);
}
</style>
