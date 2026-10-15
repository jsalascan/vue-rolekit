<script setup lang="ts">
import { ref } from 'vue'
import { RPopover, RButton, RInput, RAvatar, RBadge, RSwitch } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const name = ref('Proyecto Atlas')
const notify = ref(true)
// El primer ejemplo empieza abierto para que se vea el panel.
const editOpen = ref(true)
const code = {
  basic: `<RPopover width="280px">
  <template #trigger="{ props }"><RButton v-bind="props" variant="secondary" icon="edit">Renombrar</RButton></template>
  <template #default="{ close }">…<RButton size="sm" @click="close">Guardar</RButton></template>
</RPopover>`,
  hover: `<RPopover trigger="hover" placement="top" width="260px">
  <template #trigger="{ props }"><a v-bind="props" href="#">@ana</a></template>
  …tarjeta de perfil…
</RPopover>`,
  places: `<RPopover placement="right" align="start">…</RPopover>`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Por clic" description="Lleva el foco dentro al abrir; Esc o pulsar fuera lo cierra." :code="code.basic" align="start" min-height="300px">
      <RPopover v-model:open="editOpen" width="280px" align="start">
        <template #trigger="{ props }"><RButton v-bind="props" variant="secondary" icon="edit">Renombrar</RButton></template>
        <template #default="{ close }">
          <div class="pop-form">
            <RInput v-model="name" label="Nombre" size="sm" />
            <RSwitch v-model="notify" label="Avisar al equipo" size="sm" />
            <div class="pop-actions">
              <RButton size="sm" variant="ghost" @click="close">Cancelar</RButton>
              <RButton size="sm" @click="close">Guardar</RButton>
            </div>
          </div>
        </template>
      </RPopover>
    </DocExample>
    <DocExample title="Al pasar el ratón" description="Tarjeta de perfil: se queda abierta mientras el ratón está encima." :code="code.hover" min-height="240px" align="center">
      <p class="demo-muted" style="margin: 120px 0 0">
        Revisado por
        <RPopover trigger="hover" placement="top" width="260px">
          <template #trigger="{ props }"><a v-bind="props" href="#" class="enlace" @click.prevent>@ana</a></template>
          <div class="profile">
            <RAvatar name="Ana García" status="online" />
            <div class="profile__text">
              <strong>Ana García</strong>
              <small>Front-end · Madrid</small>
            </div>
            <RBadge tone="accent" size="sm">Admin</RBadge>
          </div>
        </RPopover>
        hace 2 horas.
      </p>
    </DocExample>
    <DocExample title="Posiciones" description="Cuatro lados y tres alineaciones." :code="code.places" min-height="220px">
      <RPopover v-for="p in (['top', 'right', 'bottom', 'left'] as const)" :key="p" :placement="p" align="center">
        <template #trigger="{ props }"><RButton v-bind="props" variant="outline" size="sm">{{ p }}</RButton></template>
        <span>Panel en <strong>{{ p }}</strong></span>
      </RPopover>
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'open', type: 'boolean', description: 'Abierto (v-model:open).' },
          { name: 'placement', type: `'top' | 'bottom' | 'left' | 'right'`, default: `'bottom'`, description: 'Lado.' },
          { name: 'align', type: `'start' | 'center' | 'end'`, default: `'center'`, description: 'Alineación en ese lado.' },
          { name: 'trigger', type: `'click' | 'hover'`, default: `'click'`, description: 'Cómo se abre.' },
          { name: 'width', type: 'string', description: 'Ancho del panel.' },
          { name: 'arrow', type: 'boolean', default: 'true', description: 'Flecha hacia el disparador.' },
        ]"
      />
      <ApiTable
        title="Slots"
        kind="slots"
        :rows="[
          { name: 'trigger', type: '{ open, toggle, props }', description: 'El disparador; enlaza props para ARIA y eventos.' },
          { name: 'default', type: '{ close }', description: 'Contenido del panel.' },
        ]"
      />
    </template>
  </DocPage>
</template>

<style scoped>
.pop-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.pop-actions {
  display: flex;
  justify-content: flex-end;
  gap: 6px;
}
.profile {
  display: flex;
  align-items: center;
  gap: 10px;
}
.profile__text {
  display: flex;
  flex: 1;
  flex-direction: column;
  font-size: 0.875rem;
}
.profile small {
  color: var(--rk-muted);
}
</style>
