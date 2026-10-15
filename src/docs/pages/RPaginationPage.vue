<script setup lang="ts">
import { ref } from 'vue'
import { RPagination } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const page = ref(6)
const small = ref(2)
const code = {
  basic: `<RPagination v-model="page" :page-count="20" />`,
  simple: `<RPagination v-model="page" :page-count="8" simple size="sm" />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Básico" description="Huecos ··· automáticos cuando hay muchas páginas." :code="code.basic">
      <RPagination v-model="page" :page-count="20" />
    </DocExample>
    <DocExample title="Simple y pequeña" :code="code.simple">
      <RPagination v-model="small" :page-count="8" simple size="sm" />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'number', description: 'Página actual, desde 1 (v-model).' },
          { name: 'pageCount', type: 'number', description: 'Total de páginas.' },
          { name: 'siblings', type: 'number', default: '1', description: 'Páginas a cada lado de la actual.' },
          { name: 'simple', type: 'boolean', default: 'false', description: '«Página X de Y» con flechas.' },
          { name: 'size', type: `'sm' | 'md'`, default: `'md'`, description: 'Tamaño.' },
        ]"
      />
    </template>
  </DocPage>
</template>
