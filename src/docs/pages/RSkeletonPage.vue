<script setup lang="ts">
import { RSkeleton, RCard } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const code = {
  card: `<RCard>
  <div class="cabecera">
    <RSkeleton variant="circle" :width="40" />
    <div class="lineas">
      <RSkeleton :height="12" width="58%" />
      <RSkeleton :height="10" width="34%" />
    </div>
  </div>
  <RSkeleton :height="168" />
  <RSkeleton variant="text" :lines="3" />
</RCard>`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Tarjeta cargando" description="El brillo recorre todos los bloques a la vez." :code="code.card">
      <RCard style="width: min(380px, 100%)">
        <div class="sk-head">
          <RSkeleton variant="circle" :width="40" />
          <div class="sk-head__text">
            <RSkeleton :height="12" width="58%" />
            <RSkeleton :height="10" width="34%" />
          </div>
        </div>
        <RSkeleton :height="168" style="border-radius: 14px" />
        <RSkeleton variant="text" :lines="3" />
        <div class="sk-foot">
          <RSkeleton :width="88" :height="32" style="border-radius: 999px" />
          <RSkeleton :width="64" :height="32" style="border-radius: 999px" />
        </div>
      </RCard>
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'variant', type: `'rect' | 'circle' | 'text'`, default: `'rect'`, description: 'Forma.' },
          { name: 'width / height', type: 'string | number', description: 'Medidas (número = px).' },
          { name: 'lines', type: 'number', default: '3', description: 'Líneas en text; la última más corta.' },
          { name: 'animated', type: 'boolean', default: 'true', description: 'Brillo animado.' },
        ]"
      />
    </template>
  </DocPage>
</template>

<style scoped>
.sk-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 4px;
}
.sk-head__text {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 8px;
}
.sk-foot {
  display: flex;
  gap: 8px;
  padding-top: 4px;
}
</style>
