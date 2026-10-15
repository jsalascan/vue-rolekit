<script setup lang="ts">
import { RAvatar } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const names = ['Ana López', 'Bruno Díaz', 'Carla Méndez', 'David Ruiz', 'Elena Torres', 'Fran Gil']
const code = {
  initials: `<RAvatar name="Ana López" />
<RAvatar name="Bruno Díaz" />`,
  sizes: `<RAvatar name="Ana López" size="xs" />
<RAvatar name="Ana López" size="sm" />
<RAvatar name="Ana López" size="md" />
<RAvatar name="Ana López" size="lg" />
<RAvatar name="Ana López" size="xl" />`,
  status: `<RAvatar name="Ana López" status="online" />
<RAvatar name="Bruno Díaz" status="away" shape="square" />
<RAvatar name="Carla Méndez" status="busy" />
<RAvatar name="David Ruiz" status="offline" />`,
  image: `<RAvatar name="Jose Salas" src="https://github.com/jsalascan.png" size="lg" status="online" />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Iniciales" description="El color sale del nombre: la misma persona tiene siempre el mismo." :code="code.initials">
      <RAvatar v-for="n in names" :key="n" :name="n" />
    </DocExample>
    <DocExample title="Tamaños" :code="code.sizes">
      <RAvatar v-for="s in ['xs', 'sm', 'md', 'lg', 'xl'] as const" :key="s" name="Ana López" :size="s" />
    </DocExample>
    <DocExample title="Estado y forma" :code="code.status">
      <RAvatar name="Ana López" status="online" size="lg" />
      <RAvatar name="Bruno Díaz" status="away" shape="square" size="lg" />
      <RAvatar name="Carla Méndez" status="busy" size="lg" />
      <RAvatar name="David Ruiz" status="offline" size="lg" />
    </DocExample>
    <DocExample title="Con imagen" description="Si la imagen falla vuelve a las iniciales." :code="code.image">
      <RAvatar name="Jose Salas" src="https://github.com/jsalascan.png" size="xl" status="online" />
      <RAvatar name="Imagen rota" src="/no-existe.png" size="xl" />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'name', type: 'string', description: 'Nombre: iniciales, color y texto accesible.' },
          { name: 'src', type: 'string', description: 'Foto.' },
          { name: 'size', type: `'xs' | 'sm' | 'md' | 'lg' | 'xl' | number`, default: `'md'`, description: '24, 32, 40, 52 o 72 px.' },
          { name: 'shape', type: `'circle' | 'square'`, default: `'circle'`, description: 'Forma.' },
          { name: 'status', type: `'online' | 'away' | 'busy' | 'offline'`, description: 'Punto de estado.' },
        ]"
      />
    </template>
  </DocPage>
</template>
