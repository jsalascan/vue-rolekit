<script setup lang="ts">
import { computed, ref, useId } from 'vue'
import RIcon from './RIcon.vue'
import type { IconName } from '../icons'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    modelValue: string | number
    label?: string
    type?: string
    placeholder?: string
    hint?: string
    error?: string
    size?: 'sm' | 'md' | 'lg'
    icon?: IconName
    iconRight?: IconName
    clearable?: boolean
    disabled?: boolean
    readonly?: boolean
    required?: boolean
  }>(),
  { type: 'text', size: 'md', clearable: false, disabled: false, readonly: false, required: false }
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
  clear: []
}>()

const id = useId()
const inputEl = ref<HTMLInputElement | null>(null)
const reveal = ref(false)
const isPassword = computed(() => props.type === 'password')
const inputType = computed(() => (isPassword.value && reveal.value ? 'text' : props.type))
const showClear = computed(
  () => props.clearable && !props.disabled && !props.readonly && String(props.modelValue ?? '') !== ''
)
const describedBy = computed(() =>
  props.error ? `${id}-error` : props.hint ? `${id}-hint` : undefined
)

function clear() {
  emit('update:modelValue', '')
  emit('clear')
  inputEl.value?.focus()
}

defineExpose({ focus: () => inputEl.value?.focus() })
</script>

<template>
  <div class="rk-field" :class="$attrs.class as string">
    <label v-if="label" :for="id" class="rk-field__label">
      {{ label }}<span v-if="required" class="rk-field__required" aria-hidden="true">*</span>
    </label>
    <div
      class="rk-control"
      :class="[
        `rk-control--${size}`,
        { 'rk-control--invalid': error, 'rk-control--disabled': disabled },
      ]"
      @mousedown.self.prevent="inputEl?.focus()"
    >
      <span v-if="icon || $slots.prefix" class="rk-control__affix">
        <slot name="prefix"><RIcon v-if="icon" :name="icon" :size="size === 'sm' ? 15 : 17" /></slot>
      </span>
      <input
        :id="id"
        ref="inputEl"
        v-bind="{ ...$attrs, class: undefined }"
        :type="inputType"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="describedBy"
        class="rk-control__input"
        @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      />
      <button
        v-if="showClear"
        type="button"
        class="rk-control__btn"
        aria-label="Borrar"
        @click="clear"
      >
        <RIcon name="x" :size="15" />
      </button>
      <button
        v-if="isPassword && !disabled"
        type="button"
        class="rk-control__btn"
        :aria-label="reveal ? 'Ocultar contraseña' : 'Mostrar contraseña'"
        :aria-pressed="reveal"
        @click="reveal = !reveal"
      >
        <RIcon :name="reveal ? 'eye-off' : 'eye'" :size="16" />
      </button>
      <span v-if="iconRight || $slots.suffix" class="rk-control__affix">
        <slot name="suffix"><RIcon v-if="iconRight" :name="iconRight" :size="size === 'sm' ? 15 : 17" /></slot>
      </span>
    </div>
    <p v-if="error" :id="`${id}-error`" class="rk-field__error">
      <RIcon name="alert-circle" :size="14" />{{ error }}
    </p>
    <p v-else-if="hint" :id="`${id}-hint`" class="rk-field__hint">{{ hint }}</p>
  </div>
</template>
