<script setup lang="ts">
import { computed, ref } from 'vue'
import { RInput, RButton } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const name = ref('Ana López')
const search = ref('')
const email = ref('ana@')
const password = ref('rolekit2026')
const price = ref('49')
const emailError = computed(() => (email.value && !/^\S+@\S+\.\S+$/.test(email.value) ? 'Escribe un correo válido' : ''))

const code = {
  basic: `<RInput v-model="name" label="Nombre" placeholder="Tu nombre" hint="Como aparecerá en tu perfil." />`,
  icons: `<RInput v-model="search" icon="search" placeholder="Buscar en el proyecto…" clearable />
<RInput v-model="password" label="Contraseña" type="password" icon="lock" />`,
  affix: `<RInput v-model="price" label="Precio" type="number">
  <template #prefix>€</template>
  <template #suffix>/ mes</template>
</RInput>`,
  validation: `<RInput
  v-model="email"
  label="Correo"
  icon="mail"
  required
  :error="emailError"
/>`,
  sizes: `<RInput v-model="name" size="sm" placeholder="Pequeño" />
<RInput v-model="name" size="md" placeholder="Mediano" />
<RInput v-model="name" size="lg" placeholder="Grande" />`,
  inline: `<div class="fila">
  <RInput v-model="email" icon="mail" placeholder="tu@correo.com" />
  <RButton>Suscribirme</RButton>
</div>`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Básico" description="Label, placeholder y texto de ayuda. El label se asocia solo al input." :code="code.basic" narrow>
      <RInput v-model="name" label="Nombre" placeholder="Tu nombre" hint="Como aparecerá en tu perfil." />
    </DocExample>

    <DocExample title="Iconos, borrar y contraseña" description="Con clearable aparece una × cuando hay texto. Con type='password' sale el botón para verla." :code="code.icons" narrow>
      <RInput v-model="search" icon="search" placeholder="Buscar en el proyecto…" clearable />
      <RInput v-model="password" label="Contraseña" type="password" icon="lock" />
    </DocExample>

    <DocExample title="Prefijo y sufijo" description="Slots para unidades, monedas o cualquier contenido pegado al campo." :code="code.affix" narrow>
      <RInput v-model="price" label="Precio" type="number">
        <template #prefix>€</template>
        <template #suffix>/ mes</template>
      </RInput>
    </DocExample>

    <DocExample title="Validación" description="Con error el borde y el mensaje pasan a rojo y el input lleva aria-invalid." :code="code.validation" narrow>
      <RInput v-model="email" label="Correo" icon="mail" required :error="emailError" />
    </DocExample>

    <DocExample title="Tamaños" :code="code.sizes" narrow>
      <RInput v-model="name" size="sm" placeholder="Pequeño" />
      <RInput v-model="name" size="md" placeholder="Mediano" />
      <RInput v-model="name" size="lg" placeholder="Grande" />
    </DocExample>

    <DocExample title="En línea con un botón" description="Mismas alturas que RButton, así se alinean sin tocar nada." :code="code.inline">
      <div class="demo-row" style="flex-wrap: nowrap; width: min(440px, 100%)">
        <RInput v-model="email" icon="mail" placeholder="tu@correo.com" style="flex: 1" />
        <RButton>Suscribirme</RButton>
      </div>
    </DocExample>

    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'string | number', description: 'Valor (v-model).' },
          { name: 'label', type: 'string', description: 'Etiqueta encima del campo.' },
          { name: 'type', type: 'string', default: `'text'`, description: 'Tipo nativo. Con password aparece el botón de ver.' },
          { name: 'placeholder', type: 'string', description: 'Texto de ejemplo.' },
          { name: 'hint', type: 'string', description: 'Ayuda bajo el campo.' },
          { name: 'error', type: 'string', description: 'Mensaje de error; marca el campo como inválido.' },
          { name: 'size', type: `'sm' | 'md' | 'lg'`, default: `'md'`, description: 'Altura del campo.' },
          { name: 'icon / iconRight', type: 'IconName', description: 'Iconos dentro del campo.' },
          { name: 'clearable', type: 'boolean', default: 'false', description: 'Botón × para vaciarlo.' },
          { name: 'disabled / readonly / required', type: 'boolean', default: 'false', description: 'Atributos nativos.' },
        ]"
      />
      <ApiTable title="Eventos" kind="events" :rows="[{ name: 'update:modelValue', type: 'string', description: 'Al escribir.' }, { name: 'clear', type: '—', description: 'Al pulsar ×.' }]" />
      <ApiTable title="Slots" kind="slots" :rows="[{ name: 'prefix', description: 'Contenido a la izquierda (sustituye a icon).' }, { name: 'suffix', description: 'Contenido a la derecha.' }]" />
    </template>
  </DocPage>
</template>
