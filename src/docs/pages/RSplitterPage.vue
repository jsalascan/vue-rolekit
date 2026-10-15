<script setup lang="ts">
import { ref } from 'vue'
import { RSplitter, RTree, type TreeNode } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const a = ref(32)
const b = ref(60)
const nodes: TreeNode[] = [
  { id: 'src', label: 'src', children: [{ id: 'App.vue', label: 'App.vue', icon: 'code' }, { id: 'main.ts', label: 'main.ts', icon: 'file' }] },
  { id: 'package.json', label: 'package.json', icon: 'package' },
]
const sel = ref<string | string[] | null>('App.vue')
const open = ref(['src'])
const code = {
  basic: `<RSplitter v-model="size" :min="20" :max="60">
  <template #first>…</template>
  <template #second>…</template>
</RSplitter>`,
  vertical: `<RSplitter v-model="size" orientation="vertical">…</RSplitter>`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Horizontal" description="Arrastra el asa, o con foco usa ← → (Mayús: pasos de 10). Doble clic o Enter vuelve al tamaño inicial." :code="code.basic" align="stretch">
      <RSplitter v-model="a" :min="20" :max="60" :default-size="32" style="height: 260px">
        <template #first>
          <div style="padding: 8px"><RTree v-model="sel" v-model:expanded="open" :nodes="nodes" label="Archivos" /></div>
        </template>
        <template #second>
          <pre class="code-pane">&lt;template&gt;
  &lt;RButton&gt;Hola&lt;/RButton&gt;
&lt;/template&gt;</pre>
        </template>
      </RSplitter>
      <p class="demo-muted demo-mono">{{ a }} % · {{ Math.round((100 - a) * 10) / 10 }} %</p>
    </DocExample>
    <DocExample title="Vertical" :code="code.vertical" align="stretch">
      <RSplitter v-model="b" orientation="vertical" style="height: 280px">
        <template #first><div class="pane-label">Vista previa</div></template>
        <template #second><div class="pane-label pane-label--term">$ pnpm dev</div></template>
      </RSplitter>
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'number', default: '50', description: 'Tamaño del primer panel en % (v-model).' },
          { name: 'orientation', type: `'horizontal' | 'vertical'`, default: `'horizontal'`, description: 'Dirección.' },
          { name: 'min / max', type: 'number', default: '10 / 90', description: 'Límites en %.' },
          { name: 'defaultSize', type: 'number', default: '50', description: 'Tamaño al hacer doble clic.' },
        ]"
      />
      <ApiTable title="Slots" kind="slots" :rows="[{ name: 'first / second', description: 'Los dos paneles.' }]" />
    </template>
  </DocPage>
</template>

<style scoped>
.code-pane {
  margin: 0;
  padding: 16px;
  font-family: var(--rk-font-mono);
  font-size: 0.85rem;
  line-height: 1.6;
  color: var(--rk-fg);
}
.pane-label {
  display: grid;
  place-items: center;
  height: 100%;
  font-size: 0.9rem;
  color: var(--rk-muted);
}
.pane-label--term {
  font-family: var(--rk-font-mono);
  background: var(--rk-surface-2);
}
</style>
