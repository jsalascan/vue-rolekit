<script setup lang="ts">
export interface ApiRow {
  name: string
  type?: string
  default?: string
  description: string
}

import { computed } from 'vue'
import { shareSection, slugify } from '../share'
import { RIcon } from '../../lib'

const props = withDefaults(defineProps<{ title?: string; rows: ApiRow[]; kind?: 'props' | 'events' | 'slots' }>(), { kind: 'props' })
// Ids enlazables: #api-props, #api-props-modelvalue…
const base = computed(() => `api-${slugify(props.title ?? props.kind)}`)
</script>

<template>
  <div :id="base" class="api">
    <h3 v-if="title" class="api__title"><a :href="`#${base}`" class="api__link" @click="shareSection($event, base, title)">{{ title }}<span class="anchor-chip" aria-hidden="true"><RIcon name="link" :size="12" /></span></a></h3>
    <div class="api__wrap">
      <table class="api__table">
        <thead>
          <tr>
            <th>{{ kind === 'props' ? 'Prop' : kind === 'events' ? 'Evento' : 'Slot' }}</th>
            <th>{{ kind === 'events' ? 'Carga' : kind === 'slots' ? 'Props del slot' : 'Tipo' }}</th>
            <th v-if="kind === 'props'">Defecto</th>
            <th>Descripción</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :id="`${base}-${slugify(row.name)}`" :key="row.name" class="api__row">
            <td>
              <a :href="`#${base}-${slugify(row.name)}`" class="api__link" :title="`Copiar enlace a ${row.name}`" @click="shareSection($event, `${base}-${slugify(row.name)}`, row.name)"><code class="api__name">{{ row.name }}</code><span class="api__hash" aria-hidden="true">#</span></a>
            </td>
            <td><code class="api__type">{{ row.type ?? '—' }}</code></td>
            <td v-if="kind === 'props'"><code class="api__default">{{ row.default ?? '—' }}</code></td>
            <td class="api__desc">{{ row.description }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.api,
.api__row {
  scroll-margin-top: 96px;
}
.api__link {
  color: inherit;
  text-decoration: none;
}
.api__hash {
  margin-left: 6px;
  color: var(--rk-muted);
  font-family: var(--rk-font-mono);
  opacity: 0;
  transition: opacity 160ms var(--rk-ease);
}
.api__row:hover .api__hash,
.api__link:focus-visible .api__hash {
  opacity: 1;
}
.api__row:target td {
  animation: rk-row-target 1.8s var(--rk-ease);
}
@keyframes rk-row-target {
  0%, 35% { background: color-mix(in srgb, var(--rk-accent) 16%, transparent); }
  100% { background: transparent; }
}
.api + .api {
  margin-top: 28px;
}
.api__title {
  margin: 0 0 12px;
  font-family: var(--rk-font-mono);
  font-size: 0.75rem;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--rk-muted);
}
.api__wrap {
  overflow-x: auto;
  border: 1px solid var(--rk-rule);
  border-radius: var(--rk-radius-lg);
  background: var(--rk-surface);
}
.api__table {
  width: 100%;
  min-width: 640px;
  border-collapse: collapse;
  font-size: 0.9rem;
}
.api__table th,
.api__table td {
  padding: 12px 16px;
  border-bottom: 1px solid var(--rk-rule);
  text-align: left;
  vertical-align: top;
}
.api__table tr:last-child td {
  border-bottom: 0;
}
.api__table th {
  background: var(--rk-surface-2);
  font-family: var(--rk-font-mono);
  font-size: 0.7rem;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--rk-muted);
}
.api__table code {
  font-family: var(--rk-font-mono);
  font-size: 0.8rem;
}
.api__name {
  color: var(--rk-fg);
  font-weight: 600;
}
.api__type {
  color: var(--tk-type);
  white-space: pre-wrap;
}
.api__default {
  color: var(--rk-muted);
}
.api__desc {
  color: var(--rk-muted);
  line-height: 1.55;
  min-width: 220px;
}
</style>
