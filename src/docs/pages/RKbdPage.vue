<script setup lang="ts">
import { RKbd } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const code = { basic: `<RKbd keys="mod+k" />
<RKbd keys="shift+enter" />
<RKbd :keys="['Ctrl', 'Alt', 'Supr']" />
<RKbd>Esc</RKbd>` }
</script>

<template>
  <DocPage>
    <DocExample title="Atajos" description="mod, shift, alt, enter, esc y flechas se convierten en su símbolo." :code="code.basic">
      <RKbd keys="mod+k" />
      <RKbd keys="shift+enter" />
      <RKbd :keys="['Ctrl', 'Alt', 'Supr']" />
      <RKbd>Esc</RKbd>
      <p class="demo-muted">Pulsa <RKbd keys="mod+k" /> para buscar.</p>
    </DocExample>
    <template #api>
      <ApiTable title="Props" :rows="[{ name: 'keys', type: 'string | string[]', description: `'mod+k' o una lista. Sin keys usa el slot.` }]" />
    </template>
  </DocPage>
</template>
