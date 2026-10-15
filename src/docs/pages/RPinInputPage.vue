<script setup lang="ts">
import { ref } from 'vue'
import { RPinInput, RButton } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const code6 = ref('')
const state = ref<'idle' | 'ok' | 'bad'>('idle')
function check(v: string) {
  state.value = v === '123456' ? 'ok' : 'bad'
}
const card = ref('')
const pin = ref('')
const code = {
  basic: `<RPinInput v-model="code" label="Código de verificación" :groups="[3]"
  :error="state === 'bad' ? 'Código incorrecto' : undefined" :success="state === 'ok'"
  hint="Prueba con 123456 o pega el código" @complete="check" />`,
  alpha: `<RPinInput v-model="card" :length="4" type="alphanumeric" size="lg" label="Código de invitación" />`,
  mask: `<RPinInput v-model="pin" :length="4" mask size="sm" label="PIN" />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Verificación" description="Avanza solo, ⌫ vuelve atrás, las flechas se mueven y pegar rellena todas las casillas." :code="code.basic">
      <div class="demo-col" style="align-items: center">
        <RPinInput
          v-model="code6"
          label="Código de verificación"
          :groups="[3]"
          :error="state === 'bad' ? 'Código incorrecto' : undefined"
          :success="state === 'ok'"
          hint="Prueba con 123456 o pega el código"
          @complete="check"
          @update:model-value="state = 'idle'"
        />
        <RButton size="sm" variant="ghost" icon="refresh" @click="(code6 = ''), (state = 'idle')">Reiniciar</RButton>
      </div>
    </DocExample>
    <DocExample title="Alfanumérico" :code="code.alpha">
      <RPinInput v-model="card" :length="4" type="alphanumeric" size="lg" label="Código de invitación" />
    </DocExample>
    <DocExample title="Oculto" :code="code.mask">
      <RPinInput v-model="pin" :length="4" mask size="sm" label="PIN" />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'string', description: 'Código (v-model).' },
          { name: 'length', type: 'number', default: '6', description: 'Número de casillas.' },
          { name: 'type', type: `'numeric' | 'alphanumeric'`, default: `'numeric'`, description: 'Caracteres aceptados.' },
          { name: 'mask', type: 'boolean', default: 'false', description: 'Oculta los caracteres.' },
          { name: 'groups', type: 'number[]', description: 'Separador tras esas posiciones: [3] → 123-456.' },
          { name: 'error / success', type: 'string / boolean', description: 'Estado: tiembla en rojo o se pone en verde.' },
          { name: 'size', type: `'sm' | 'md' | 'lg'`, default: `'md'`, description: 'Tamaño de las casillas.' },
          { name: 'autofocus', type: 'boolean', default: 'false', description: 'Enfoca la primera casilla al montar.' },
        ]"
      />
      <ApiTable title="Eventos" kind="events" :rows="[{ name: 'complete', type: '(value: string)', description: 'Cuando se rellenan todas las casillas.' }]" />
    </template>
  </DocPage>
</template>
