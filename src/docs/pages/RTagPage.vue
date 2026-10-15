<script setup lang="ts">
import { ref } from 'vue'
import { RTag, RButton } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const skills = ref(['Vue', 'TypeScript', 'Vite', 'Accesibilidad', 'CSS'])
const filters = ref<Record<string, boolean>>({ Remoto: true, 'Jornada completa': false, Junior: false, Senior: true })
const reset = () => (skills.value = ['Vue', 'TypeScript', 'Vite', 'Accesibilidad', 'CSS'])
const code = {
  removable: `<RTag v-for="s in skills" :key="s" removable @remove="skills = skills.filter((x) => x !== s)">
  {{ s }}
</RTag>`,
  filter: `<RTag v-for="(on, f) in filters" :key="f" v-model:selected="filters[f]" selectable>{{ f }}</RTag>`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Se pueden quitar" :code="code.removable">
      <TransitionGroup name="tag" tag="div" class="demo-row">
        <RTag v-for="s in skills" :key="s" removable @remove="skills = skills.filter((x) => x !== s)">{{ s }}</RTag>
      </TransitionGroup>
      <RButton v-if="skills.length < 5" size="sm" variant="ghost" icon="arrow-up-right" @click="reset">Restaurar</RButton>
    </DocExample>
    <DocExample title="Filtros" description="selectable las convierte en botones que se marcan." :code="code.filter">
      <RTag v-for="(on, f) in filters" :key="f" v-model:selected="filters[f]" selectable>{{ f }}</RTag>
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'removable', type: 'boolean', default: 'false', description: 'Botón × que emite remove.' },
          { name: 'selectable', type: 'boolean', default: 'false', description: 'Se marca al pulsar.' },
          { name: 'selected', type: 'boolean', default: 'false', description: 'Marcada (v-model:selected).' },
          { name: 'icon', type: 'IconName', description: 'Icono delante.' },
          { name: 'size', type: `'sm' | 'md'`, default: `'md'`, description: 'Tamaño.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Desactivada.' },
        ]"
      />
    </template>
  </DocPage>
</template>

<style scoped>
.tag-leave-active {
  transition: opacity 200ms var(--rk-ease), transform 200ms var(--rk-ease);
  position: absolute;
}
.tag-leave-to {
  opacity: 0;
  transform: scale(0.8);
}
.tag-move {
  transition: transform 300ms var(--rk-ease);
}
</style>
