<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import RModal from './RModal.vue'
import RButton from './RButton.vue'
import RInput from './RInput.vue'
import { confirmQueue, settleConfirm } from '../composables/useConfirm'

/** Móntalo una vez en la app y usa useConfirm() desde cualquier parte. */
const current = computed(() => confirmQueue[0])
const open = computed(() => !!current.value)
const typed = ref('')
watch(
  () => current.value?.id,
  () => (typed.value = '')
)
const blocked = computed(() => !!current.value?.requireText && typed.value.trim() !== current.value.requireText)

function answer(ok: boolean) {
  if (ok && blocked.value) return
  settleConfirm(ok)
}
</script>

<template>
  <RModal
    :model-value="open"
    size="sm"
    :title="current?.title"
    :description="current?.description"
    :icon="current?.icon ?? (current?.tone === 'danger' ? 'alert-triangle' : 'info')"
    @update:model-value="(v: boolean) => !v && answer(false)"
  >
    <template v-if="current?.requireText" #default>
      <RInput
        v-model="typed"
        :label="`Escribe «${current.requireText}» para confirmar`"
        :placeholder="current.requireText"
        autocomplete="off"
        spellcheck="false"
        @keydown.enter="answer(true)"
      />
    </template>
    <template #footer>
      <RButton variant="ghost" @click="answer(false)">{{ current?.cancelText ?? 'Cancelar' }}</RButton>
      <RButton :variant="current?.tone === 'danger' ? 'danger' : 'primary'" :disabled="blocked" autofocus @click="answer(true)">
        {{ current?.confirmText ?? 'Confirmar' }}
      </RButton>
    </template>
  </RModal>
</template>
