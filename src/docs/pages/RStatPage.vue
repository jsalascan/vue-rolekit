<script setup lang="ts">
import { RStat, RCard } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const code = {
  basic: `<RCard>
  <RStat label="Ingresos" value="48.210 €" :delta="12.4" icon="trending-up"
    :trend="[12, 18, 15, 22, 28, 26, 34, 40]" caption="Últimos 30 días" />
</RCard>`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Panel de métricas" description="Número grande en Red Hat Display, variación coloreada y mini gráfica. Con invert-delta, bajar cuenta como bueno." :code="code.basic" align="stretch">
      <div class="demo-grid">
        <RCard><RStat label="Ingresos" value="48.210 €" :delta="12.4" icon="trending-up" :trend="[12, 18, 15, 22, 28, 26, 34, 40]" caption="Últimos 30 días" /></RCard>
        <RCard><RStat label="Usuarios" value="3.942" :delta="4.1" icon="users" :trend="[30, 31, 29, 33, 35, 34, 38, 39]" caption="Activos esta semana" /></RCard>
        <RCard><RStat label="Errores" value="17" :delta="-38" invert-delta icon="alert-triangle" :trend="[40, 36, 30, 33, 24, 20, 19, 17]" caption="Por cada 10 k peticiones" /></RCard>
      </div>
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'label', type: 'string', description: 'Nombre de la métrica.' },
          { name: 'value', type: 'string | number', description: 'Valor ya formateado.' },
          { name: 'delta', type: 'number', description: 'Variación en %.' },
          { name: 'invertDelta', type: 'boolean', default: 'false', description: 'Bajar es bueno (verde).' },
          { name: 'trend', type: 'number[]', description: 'Serie para la mini gráfica.' },
          { name: 'icon', type: 'IconName', description: 'Icono en la esquina.' },
          { name: 'caption', type: 'string', description: 'Texto al pie.' },
        ]"
      />
    </template>
  </DocPage>
</template>
