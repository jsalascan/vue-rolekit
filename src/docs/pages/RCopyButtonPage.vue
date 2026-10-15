<script setup lang="ts">
import { RCopyButton } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const code = {
  basic: `<RCopyButton text="rk_live_8f2a…" />
<RCopyButton text="https://rolekit.dev/i/8F2A" label="Copiar enlace" variant="secondary" />
<RCopyButton text="#c6f432" label="#c6f432" variant="outline" size="sm" />`,
  field: `<RCopyButton text="pnpm add vue-rolekit" show-text />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Botones" description="El icono se convierte en un check durante un momento y se anuncia a los lectores de pantalla." :code="code.basic">
      <RCopyButton text="rk_live_8f2a91c0" />
      <RCopyButton text="https://rolekit.dev/i/8F2A" label="Copiar enlace" variant="secondary" />
      <RCopyButton text="#c6f432" label="#c6f432" variant="outline" size="sm" />
    </DocExample>
    <DocExample title="Campo con comando" :code="code.field">
      <RCopyButton text="pnpm add vue-rolekit" show-text />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'text', type: 'string', description: 'Lo que se copia.' },
          { name: 'label', type: 'string', description: 'Texto del botón; sin él, solo icono.' },
          { name: 'copiedLabel', type: 'string', default: `'Copiado'`, description: 'Texto tras copiar.' },
          { name: 'variant', type: `'ghost' | 'secondary' | 'outline'`, default: `'ghost'`, description: 'Estilo.' },
          { name: 'size', type: `'sm' | 'md'`, default: `'md'`, description: 'Tamaño.' },
          { name: 'showText', type: 'boolean', default: 'false', description: 'Muestra el texto en un campo.' },
        ]"
      />
      <ApiTable title="Eventos" kind="events" :rows="[{ name: 'copy', type: '(text)', description: 'Copiado.' }, { name: 'error', type: '(err)', description: 'El navegador no dejó copiar.' }]" />
    </template>
  </DocPage>
</template>
