<script setup lang="ts">
import { computed, nextTick, onMounted, ref, useId, watch } from 'vue'
import RIcon from './RIcon.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    modelValue: string
    label?: string
    placeholder?: string
    hint?: string
    error?: string
    rows?: number
    /** Crece con el contenido hasta `maxRows`. */
    autoResize?: boolean
    maxRows?: number
    /** Muestra un contador; con `maxlength` también lo limita. */
    maxlength?: number
    showCount?: boolean
    disabled?: boolean
    required?: boolean
  }>(),
  { rows: 4, autoResize: false, maxRows: 12, showCount: false, disabled: false, required: false }
)

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const id = useId()
const el = ref<HTMLTextAreaElement | null>(null)
const count = computed(() => (props.modelValue ?? '').length)
const describedBy = computed(() =>
  props.error ? `${id}-error` : props.hint ? `${id}-hint` : undefined
)

function resize() {
  const ta = el.value
  if (!ta || !props.autoResize) return
  const line = parseFloat(getComputedStyle(ta).lineHeight) || 22
  ta.style.height = 'auto'
  ta.style.height = `${Math.min(ta.scrollHeight, line * props.maxRows + 20)}px`
}

watch(
  () => props.modelValue,
  () => nextTick(resize)
)
onMounted(resize)
</script>

<template>
  <div class="rk-field" :class="$attrs.class as string">
    <label v-if="label" :for="id" class="rk-field__label">
      {{ label }}<span v-if="required" class="rk-field__required" aria-hidden="true">*</span>
    </label>
    <div
      class="rk-control rk-textarea"
      :class="{ 'rk-control--invalid': error, 'rk-control--disabled': disabled }"
    >
      <textarea
        :id="id"
        ref="el"
        v-bind="{ ...$attrs, class: undefined }"
        :rows="rows"
        :value="modelValue"
        :placeholder="placeholder"
        :maxlength="maxlength"
        :disabled="disabled"
        :required="required"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="describedBy"
        class="rk-control__input"
        :class="{ 'rk-textarea--auto': autoResize }"
        @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
      />
    </div>
    <div v-if="error || hint || showCount || maxlength" class="rk-textarea__foot">
      <p v-if="error" :id="`${id}-error`" class="rk-field__error">
        <RIcon name="alert-circle" :size="14" />{{ error }}
      </p>
      <p v-else-if="hint" :id="`${id}-hint`" class="rk-field__hint">{{ hint }}</p>
      <span
        v-if="showCount || maxlength"
        class="rk-textarea__count"
        :class="{ 'rk-textarea__count--full': maxlength && count >= maxlength }"
        aria-live="polite"
      >
        {{ count }}<template v-if="maxlength"> / {{ maxlength }}</template>
      </span>
    </div>
  </div>
</template>

<style scoped>
.rk-textarea {
  align-items: stretch;
}
.rk-textarea--auto {
  resize: none;
  overflow-y: auto;
}
.rk-textarea__foot {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.rk-textarea__count {
  margin-left: auto;
  font-family: var(--rk-font-mono);
  font-size: 0.75rem;
  color: var(--rk-muted);
  font-variant-numeric: tabular-nums;
}
.rk-textarea__count--full {
  color: var(--rk-danger);
}
</style>
