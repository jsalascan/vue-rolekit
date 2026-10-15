<script setup lang="ts">
import { RButton, useToast } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const toast = useToast()
const wait = (ms: number, fail = false) => new Promise((res, rej) => setTimeout(() => (fail ? rej(new Error()) : res(true)), ms))

function undoable() {
  toast.show('Movido a la papelera', {
    title: '3 archivos',
    action: { label: 'Deshacer', onClick: () => toast.success('Recuperados') },
  })
}
function saving() {
  toast.promise(wait(1800), { loading: 'Guardando…', success: 'Guardado en la nube', error: 'No se pudo guardar' })
}

const code = {
  setup: `// Una vez, en App.vue
<RToast position="bottom-right" />

// En cualquier componente
const toast = useToast()
toast.success('Cambios guardados')`,
  variants: `toast.info('Hay una versión nueva')
toast.success('Cambios guardados', { title: 'Hecho' })
toast.warning('Te quedan 2 GB')
toast.error('No se pudo conectar')`,
  action: `toast.show('Movido a la papelera', {
  title: '3 archivos',
  action: { label: 'Deshacer', onClick: () => restaurar() },
})`,
  promise: `toast.promise(guardar(), {
  loading: 'Guardando…',
  success: 'Guardado en la nube',
  error: 'No se pudo guardar',
})`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Cómo se usa" description="Monta <RToast /> una sola vez; luego llama a useToast() desde donde quieras." :code="code.setup">
      <RButton icon="bell" @click="toast.success('Cambios guardados')">Probar</RButton>
    </DocExample>
    <DocExample title="Tipos" description="Al pasar el ratón la cuenta atrás se para." :code="code.variants">
      <RButton variant="outline" @click="toast.info('Hay una versión nueva')">Info</RButton>
      <RButton variant="outline" @click="toast.success('Cambios guardados', { title: 'Hecho' })">Éxito</RButton>
      <RButton variant="outline" @click="toast.warning('Te quedan 2 GB de espacio')">Aviso</RButton>
      <RButton variant="outline" @click="toast.error('No se pudo conectar con el servidor')">Error</RButton>
    </DocExample>
    <DocExample title="Con acción" :code="code.action">
      <RButton variant="secondary" icon="trash" @click="undoable">Borrar archivos</RButton>
    </DocExample>
    <DocExample title="Promesas" description="Muestra «cargando» y se convierte en éxito o error cuando la promesa acaba." :code="code.promise">
      <RButton icon="upload" @click="saving">Guardar</RButton>
      <RButton variant="ghost" @click="toast.promise(wait(1500, true), { loading: 'Subiendo…', success: 'Listo', error: 'Falló la subida' }).catch(() => {})">Probar un fallo</RButton>
    </DocExample>
    <template #api>
      <ApiTable
        title="RToast"
        :rows="[{ name: 'position', type: `'top-right' | 'top-center' | 'top-left' | 'bottom-right' | 'bottom-center' | 'bottom-left'`, default: `'bottom-right'`, description: 'Esquina de la pantalla.' }]"
      />
      <ApiTable
        title="useToast()"
        kind="events"
        :rows="[
          { name: 'show(msg, options?)', type: '→ id', description: 'options: { variant, title, duration, action }. duration 0 = no se cierra solo.' },
          { name: 'success / error / warning / info / loading', type: '(msg, options?) → id', description: 'Atajos por tipo.' },
          { name: 'promise(p, { loading, success, error })', type: '→ Promise', description: 'Sigue una promesa.' },
          { name: 'update(id, msg, options?)', type: '—', description: 'Cambia un toast abierto.' },
          { name: 'dismiss(id) / clear()', type: '—', description: 'Cierra uno o todos.' },
        ]"
      />
    </template>
  </DocPage>
</template>
