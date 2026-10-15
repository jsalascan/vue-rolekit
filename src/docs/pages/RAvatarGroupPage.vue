<script setup lang="ts">
import { RAvatarGroup } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const team = ['Ana López', 'Bruno Díaz', 'Carla Méndez', 'David Ruiz', 'Elena Torres', 'Fran Gil', 'Gema Sanz'].map((name) => ({ name }))
const code = { basic: `<RAvatarGroup :people="team" :max="4" />
<RAvatarGroup :people="team" :max="3" size="sm" />` }
</script>

<template>
  <DocPage>
    <DocExample title="Básico" description="Los que no caben salen como +N; pasa el ratón para ver quiénes son." :code="code.basic">
      <div class="demo-col" style="width: auto; align-items: center">
        <RAvatarGroup :people="team" :max="4" size="lg" />
        <RAvatarGroup :people="team" :max="4" />
        <RAvatarGroup :people="team" :max="3" size="sm" />
      </div>
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'people', type: '{ name, src? }[]', description: 'Personas.' },
          { name: 'max', type: 'number', default: '4', description: 'Cuántas se muestran.' },
          { name: 'size', type: `'xs' | 'sm' | 'md' | 'lg'`, default: `'md'`, description: 'Tamaño.' },
        ]"
      />
    </template>
  </DocPage>
</template>
