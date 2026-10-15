<script setup lang="ts">
import { RSpinner } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const code = {
  variants: `<RSpinner />
<RSpinner variant="dots" />
<RSpinner variant="bars" />`,
  sizes: `<RSpinner size="sm" />
<RSpinner size="md" />
<RSpinner size="lg" />
<RSpinner :size="56" />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Variantes" :code="code.variants">
      <RSpinner size="lg" />
      <RSpinner size="lg" variant="dots" />
      <RSpinner size="lg" variant="bars" />
    </DocExample>
    <DocExample title="Tamaños" :code="code.sizes">
      <RSpinner size="sm" />
      <RSpinner size="md" />
      <RSpinner size="lg" />
      <RSpinner :size="56" />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'size', type: `'sm' | 'md' | 'lg' | number`, default: `'md'`, description: '16, 24 o 36 px.' },
          { name: 'variant', type: `'ring' | 'dots' | 'bars'`, default: `'ring'`, description: 'Forma.' },
          { name: 'label', type: 'string', default: `'Cargando'`, description: 'Texto accesible.' },
        ]"
      />
    </template>
  </DocPage>
</template>
