<script setup lang="ts">
import { ref } from 'vue'
import { RDrawer, RButton, RCheckbox, RSlider, RSegmented } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const right = ref(false)
const bottom = ref(false)
const price = ref<number | [number, number]>([20, 80])
const sort = ref('new')
const f = ref({ stock: true, offer: false })
const code = {
  right: `<RDrawer v-model="open" title="Filtros" description="Ajusta lo que ves.">
  …
  <template #footer="{ close }">
    <RButton variant="ghost" @click="close">Limpiar</RButton>
    <RButton @click="close">Aplicar</RButton>
  </template>
</RDrawer>`,
  bottom: `<RDrawer v-model="open" side="bottom" title="Compartir">…</RDrawer>`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Lateral" description="Flota separado del borde, con esquinas de 22 px como las tarjetas del portfolio." :code="code.right">
      <RButton icon="filter" @click="right = true">Filtros</RButton>
      <RDrawer v-model="right" title="Filtros" description="Ajusta lo que ves.">
        <div class="demo-col" style="gap: 24px">
          <RSegmented v-model="sort" :options="[{ value: 'new', label: 'Nuevos' }, { value: 'price', label: 'Precio' }, { value: 'top', label: 'Top' }]" block aria-label="Orden" />
          <RSlider v-model="price" label="Precio" :format="(v: number) => `${v} €`" />
          <RCheckbox v-model="f.stock" label="Solo en stock" />
          <RCheckbox v-model="f.offer" label="En oferta" />
        </div>
        <template #footer="{ close }">
          <RButton variant="ghost" @click="close">Limpiar</RButton>
          <RButton @click="close">Aplicar</RButton>
        </template>
      </RDrawer>
    </DocExample>
    <DocExample title="Inferior" description="Hoja que sube desde abajo, cómoda en móvil." :code="code.bottom">
      <RButton variant="outline" icon="upload" @click="bottom = true">Compartir</RButton>
      <RDrawer v-model="bottom" side="bottom" title="Compartir">
        <div class="demo-row">
          <RButton variant="secondary" icon="copy">Copiar enlace</RButton>
          <RButton variant="secondary" icon="mail">Correo</RButton>
          <RButton variant="secondary" icon="download">Descargar</RButton>
        </div>
      </RDrawer>
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'boolean', description: 'Abierto (v-model).' },
          { name: 'title / description', type: 'string', description: 'Cabecera.' },
          { name: 'side', type: `'right' | 'left' | 'bottom'`, default: `'right'`, description: 'Lado.' },
          { name: 'size', type: `'sm' | 'md' | 'lg'`, default: `'md'`, description: '340, 420 o 620 px.' },
          { name: 'dismissible', type: 'boolean', default: 'true', description: 'Cerrar con Esc o pulsando fuera.' },
        ]"
      />
      <ApiTable title="Slots" kind="slots" :rows="[{ name: 'default', type: '{ close }', description: 'Contenido.' }, { name: 'footer', type: '{ close }', description: 'Pie.' }]" />
    </template>
  </DocPage>
</template>
