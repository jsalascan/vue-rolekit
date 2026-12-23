<script setup lang="ts">
import { ref } from 'vue'
import { RButton, RMenu, useToast } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const toast = useToast()
const saving = ref(false)
function save() {
  saving.value = true
  setTimeout(() => {
    saving.value = false
    toast.success('Cambios guardados')
  }, 1600)
}

const code = {
  variants: `<RButton>Primario</RButton>
<RButton variant="secondary">Secundario</RButton>
<RButton variant="outline">Contorno</RButton>
<RButton variant="ghost">Fantasma</RButton>
<RButton variant="danger">Eliminar</RButton>
<RButton variant="link">Enlace</RButton>`,
  sizes: `<RButton size="sm">Pequeño</RButton>
<RButton size="md">Mediano</RButton>
<RButton size="lg">Grande</RButton>`,
  icons: `<RButton icon="plus">Nuevo proyecto</RButton>
<RButton variant="outline" icon-right="arrow-right">Continuar</RButton>
<RButton variant="secondary" icon="download">Descargar</RButton>
<RButton variant="ghost" icon="settings" icon-only aria-label="Ajustes" />
<RButton variant="outline" icon="trash" icon-only aria-label="Borrar" />`,
  loading: `<RButton :loading="saving" icon="check" @click="save">Guardar cambios</RButton>`,
  shape: `<RButton shape="rounded">Esquinas de 12px</RButton>
<RButton variant="outline" shape="rounded" icon="filter">Filtros</RButton>
<RButton block size="lg" icon-right="arrow-right">Ocupa todo el ancho</RButton>`,
  states: `<RButton disabled>Desactivado</RButton>
<RButton href="https://github.com" variant="outline" icon="github">Como enlace</RButton>`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Variantes" description="Primario en lima para la acción principal; el resto baja el tono según la importancia." :code="code.variants">
      <RButton>Primario</RButton>
      <RButton variant="secondary">Secundario</RButton>
      <RButton variant="outline">Contorno</RButton>
      <RButton variant="ghost">Fantasma</RButton>
      <RButton variant="danger">Eliminar</RButton>
      <RButton variant="link">Enlace</RButton>
    </DocExample>

    <DocExample title="Tamaños" description="32, 40 y 48 px de alto, iguales que los campos para que se alineen en una fila." :code="code.sizes">
      <RButton size="sm">Pequeño</RButton>
      <RButton size="md">Mediano</RButton>
      <RButton size="lg">Grande</RButton>
    </DocExample>

    <DocExample title="Con iconos" description="Más de 60 iconos incluidos por nombre. Con icon-only el botón queda cuadrado: ponle aria-label." :code="code.icons">
      <RButton icon="plus">Nuevo proyecto</RButton>
      <RButton variant="outline" icon-right="arrow-right">Continuar</RButton>
      <RButton variant="secondary" icon="download">Descargar</RButton>
      <RButton variant="ghost" icon="settings" icon-only aria-label="Ajustes" />
      <RButton variant="outline" icon="trash" icon-only aria-label="Borrar" />
    </DocExample>

    <DocExample title="Cargando" description="El texto se oculta pero el botón conserva su ancho, así nada salta. Pulsa para verlo." :code="code.loading">
      <RButton :loading="saving" icon="check" @click="save">Guardar cambios</RButton>
    </DocExample>

    <DocExample title="Forma y ancho" description="Píldora por defecto, como en el portfolio; rounded para interfaces más densas." :code="code.shape" narrow>
      <div class="demo-row">
        <RButton shape="rounded">Esquinas de 12px</RButton>
        <RButton variant="outline" shape="rounded" icon="filter">Filtros</RButton>
      </div>
      <RButton block size="lg" icon-right="arrow-right">Ocupa todo el ancho</RButton>
    </DocExample>

    <DocExample title="Desactivado y enlace" description="Con href se pinta un <a> con el mismo aspecto." :code="code.states">
      <RButton disabled>Desactivado</RButton>
      <RButton href="https://github.com/jsalascan/vue-rolekit" variant="outline" icon="github">Como enlace</RButton>
      <RMenu :items="[{ label: 'Duplicar', icon: 'copy' }, { label: 'Archivar', icon: 'folder' }]" placement="bottom-end">
        <template #trigger="{ toggle, props }">
          <RButton variant="secondary" icon-right="chevron-down" v-bind="props" @click="toggle">Con menú</RButton>
        </template>
      </RMenu>
    </DocExample>

    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'variant', type: `'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'link'`, default: `'primary'`, description: 'Estilo visual.' },
          { name: 'size', type: `'sm' | 'md' | 'lg'`, default: `'md'`, description: 'Altura y tamaño de texto.' },
          { name: 'icon', type: 'IconName', description: 'Icono a la izquierda.' },
          { name: 'iconRight', type: 'IconName', description: 'Icono a la derecha.' },
          { name: 'iconOnly', type: 'boolean', default: 'false', description: 'Botón cuadrado solo con icono.' },
          { name: 'loading', type: 'boolean', default: 'false', description: 'Muestra un indicador y bloquea el botón.' },
          { name: 'shape', type: `'pill' | 'rounded'`, default: `'pill'`, description: 'Forma de las esquinas.' },
          { name: 'block', type: 'boolean', default: 'false', description: 'Ocupa todo el ancho disponible.' },
          { name: 'href', type: 'string', description: 'Lo convierte en enlace <a>.' },
          { name: 'disabled', type: 'boolean', default: 'false', description: 'Desactiva el botón.' },
          { name: 'type', type: `'button' | 'submit' | 'reset'`, default: `'button'`, description: 'Atributo type nativo.' },
        ]"
      />
      <ApiTable
        title="Slots"
        kind="slots"
        :rows="[
          { name: 'default', description: 'Texto del botón.' },
          { name: 'icon', description: 'Icono propio a la izquierda (SVG, imagen…).' },
          { name: 'iconRight', description: 'Icono propio a la derecha.' },
        ]"
      />
    </template>
  </DocPage>
</template>
