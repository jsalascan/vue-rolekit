<script setup lang="ts">
import { RButton, useConfirm, useToast } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

// RConfirmDialog ya está montado una vez en App.vue.
const confirm = useConfirm()
const toast = useToast()

async function leave() {
  if (await confirm({ title: '¿Salir sin guardar?', description: 'Perderás los cambios de este borrador.', confirmText: 'Salir' })) toast.show('Has salido')
}
async function remove() {
  const ok = await confirm({
    title: 'Borrar «atlas-web»',
    description: 'Se borrarán el repositorio, los despliegues y los dominios. No se puede deshacer.',
    tone: 'danger',
    confirmText: 'Borrar proyecto',
    requireText: 'atlas-web',
  })
  ok ? toast.error('Proyecto borrado', { title: 'atlas-web' }) : toast.show('Cancelado')
}
const code = {
  basic: `const confirm = useConfirm()
if (await confirm({ title: '¿Salir sin guardar?', confirmText: 'Salir' })) salir()`,
  danger: `await confirm({
  title: 'Borrar «atlas-web»',
  tone: 'danger',
  confirmText: 'Borrar proyecto',
  requireText: 'atlas-web',
})`,
  setup: `<!-- App.vue: una sola vez -->
<RConfirmDialog />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Con await" description="confirm() devuelve una promesa con true o false. Esc y Cancelar dan false." :code="code.basic">
      <RButton variant="secondary" icon="log-out" @click="leave">Salir del editor</RButton>
    </DocExample>
    <DocExample title="Peligroso con texto obligatorio" description="Como en GitHub: hay que escribir el nombre para poder borrar." :code="code.danger">
      <RButton variant="danger" icon="trash" @click="remove">Borrar proyecto</RButton>
    </DocExample>
    <DocExample title="Montaje" :code="code.setup">
      <p class="demo-muted">Pon &lt;RConfirmDialog /&gt; una vez en la raíz; useConfirm() funciona desde cualquier componente.</p>
    </DocExample>
    <template #api>
      <ApiTable
        title="confirm(opciones)"
        :rows="[
          { name: 'title', type: 'string', description: 'Pregunta. También vale confirm(\'texto\').' },
          { name: 'description', type: 'string', description: 'Explicación.' },
          { name: 'confirmText / cancelText', type: 'string', default: `'Confirmar' / 'Cancelar'`, description: 'Textos de los botones.' },
          { name: 'tone', type: `'accent' | 'danger'`, default: `'accent'`, description: 'danger pone el botón en rojo.' },
          { name: 'icon', type: 'IconName', description: 'Icono de la cabecera.' },
          { name: 'requireText', type: 'string', description: 'Texto que hay que escribir para confirmar.' },
        ]"
      />
    </template>
  </DocPage>
</template>
