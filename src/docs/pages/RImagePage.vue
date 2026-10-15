<script setup lang="ts">
import { RImage } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const base = import.meta.env.BASE_URL
const code = {
  basic: `<RImage src="/demo/ondas.jpg" alt="Ondas" ratio="16/10" preview caption="Pulsa para ampliar" />`,
  grid: `<RImage v-for="img in imgs" :src="img" ratio="8/5" preview />`,
  error: `<RImage src="/no-existe.jpg" alt="Rota" ratio="16/9" />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Con visor" description="Aparece con desenfoque al cargar. En el visor: rueda o + / − para el zoom, doble clic alterna 2×, Esc cierra." :code="code.basic" narrow>
      <RImage :src="`${base}demo/ondas.jpg`" alt="Ondas concéntricas sobre lima" ratio="16/10" preview caption="Pulsa para ampliar" />
    </DocExample>
    <DocExample title="Cuadrícula" :code="code.grid" align="stretch">
      <div class="img-grid">
        <RImage v-for="n in ['lima', 'grafito', 'ondas', 'rejilla']" :key="n" :src="`${base}demo/${n}.jpg`" :alt="`Ilustración ${n}`" ratio="8/5" preview />
      </div>
    </DocExample>
    <DocExample title="Si falla" :code="code.error" narrow>
      <RImage :src="`${base}no-existe.jpg`" alt="Imagen rota" ratio="16/9" />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'src / alt', type: 'string', description: 'Imagen y texto alternativo (obligatorio).' },
          { name: 'ratio', type: 'string', description: `Proporción reservada: '16/9', '1'…` },
          { name: 'fit', type: `'cover' | 'contain'`, default: `'cover'`, description: 'Encaje.' },
          { name: 'preview', type: 'boolean', default: 'false', description: 'Visor a pantalla completa.' },
          { name: 'previewSrc', type: 'string', description: 'Versión grande para el visor.' },
          { name: 'caption', type: 'string', description: 'Pie de foto.' },
          { name: 'rounded', type: 'boolean', default: 'true', description: 'Esquinas redondeadas.' },
          { name: 'lazy', type: 'boolean', default: 'true', description: 'Carga diferida.' },
        ]"
      />
    </template>
  </DocPage>
</template>

<style scoped>
.img-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 12px;
}
</style>
