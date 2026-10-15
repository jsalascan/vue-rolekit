<script setup lang="ts">
import { ref } from 'vue'
import { RModal, RButton, RInput, RSelect, type OptionValue } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const confirm = ref(false)
const form = ref(false)
const locked = ref(false)
const email = ref('')
const role = ref<OptionValue | OptionValue[] | null>('editor')
const code = {
  confirm: `<RModal v-model="open" title="¿Eliminar el proyecto?" description="Se borrarán 24 archivos. No se puede deshacer." icon="trash" size="sm">
  <template #footer="{ close }">
    <RButton variant="ghost" @click="close">Cancelar</RButton>
    <RButton variant="danger" @click="close">Eliminar</RButton>
  </template>
</RModal>`,
  form: `<RModal v-model="open" title="Invitar a alguien" icon="users">
  <RInput v-model="email" label="Correo" icon="mail" autofocus />
  <RSelect v-model="role" label="Rol" :options="roles" />
  <template #footer="{ close }">…</template>
</RModal>`,
  locked: `<RModal v-model="open" title="Acepta las condiciones" :dismissible="false" hide-close>…</RModal>`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Confirmación" description="El foco entra en el diálogo, Tab no sale de él y al cerrar vuelve al botón. En móvil sube desde abajo." :code="code.confirm">
      <RButton variant="danger" icon="trash" @click="confirm = true">Eliminar proyecto</RButton>
      <RModal v-model="confirm" title="¿Eliminar el proyecto?" description="Se borrarán 24 archivos. No se puede deshacer." icon="trash" size="sm">
        <template #footer="{ close }">
          <RButton variant="ghost" @click="close">Cancelar</RButton>
          <RButton variant="danger" @click="close">Eliminar</RButton>
        </template>
      </RModal>
    </DocExample>
    <DocExample title="Con formulario" :code="code.form">
      <RButton icon="plus" @click="form = true">Invitar</RButton>
      <RModal v-model="form" title="Invitar a alguien" description="Recibirá un enlace válido 7 días." icon="users">
        <div class="demo-col">
          <RInput v-model="email" label="Correo" icon="mail" placeholder="nombre@empresa.com" autofocus />
          <RSelect v-model="role" label="Rol" :options="[{ value: 'admin', label: 'Administrador' }, { value: 'editor', label: 'Editor' }, { value: 'viewer', label: 'Lector' }]" />
        </div>
        <template #footer="{ close }">
          <RButton variant="ghost" @click="close">Cancelar</RButton>
          <RButton icon="mail" @click="close">Enviar invitación</RButton>
        </template>
      </RModal>
    </DocExample>
    <DocExample title="Sin cerrar desde fuera" description="Con dismissible=false, pulsar fuera o Esc hace un pequeño rebote en vez de cerrar." :code="code.locked">
      <RButton variant="outline" @click="locked = true">Abrir</RButton>
      <RModal v-model="locked" title="Acepta las condiciones" :dismissible="false" hide-close>
        <p style="margin: 0; color: var(--rk-muted)">Prueba a pulsar fuera o Esc.</p>
        <template #footer="{ close }"><RButton @click="close">Aceptar</RButton></template>
      </RModal>
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'boolean', description: 'Abierto (v-model).' },
          { name: 'title / description', type: 'string', description: 'Cabecera; se enlazan con aria-labelledby/describedby.' },
          { name: 'icon', type: 'IconName', description: 'Icono en chip lima.' },
          { name: 'size', type: `'sm' | 'md' | 'lg' | 'xl' | 'full'`, default: `'md'`, description: 'Ancho máximo.' },
          { name: 'dismissible', type: 'boolean', default: 'true', description: 'Cerrar con Esc o pulsando fuera.' },
          { name: 'hideClose', type: 'boolean', default: 'false', description: 'Oculta la ×.' },
        ]"
      />
      <ApiTable title="Slots" kind="slots" :rows="[{ name: 'default', type: '{ close }', description: 'Cuerpo.' }, { name: 'footer', type: '{ close }', description: 'Botones del pie.' }]" />
    </template>
  </DocPage>
</template>
