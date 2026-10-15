<script setup lang="ts">
import { computed, onBeforeUnmount, ref, useId, watch } from 'vue'
import RIcon from './RIcon.vue'
import type { IconName } from '../icons'
import type { FileRejection } from '../types'

const props = withDefaults(
  defineProps<{
    modelValue: File[]
    /** Igual que el atributo accept: 'image/*,.pdf'. */
    accept?: string
    multiple?: boolean
    /** Tamaño máximo por archivo en bytes. */
    maxSize?: number
    maxFiles?: number
    /** Progreso de subida por nombre de archivo, de 0 a 100. */
    progress?: Record<string, number>
    label?: string
    title?: string
    description?: string
    /** dropzone: zona grande · compact: una fila con botón. */
    variant?: 'dropzone' | 'compact'
    /** Miniaturas para las imágenes. */
    previews?: boolean
    disabled?: boolean
  }>(),
  {
    multiple: true,
    variant: 'dropzone',
    previews: true,
    disabled: false,
    progress: () => ({}),
  }
)

const emit = defineEmits<{
  'update:modelValue': [files: File[]]
  reject: [rejections: FileRejection[]]
  remove: [file: File]
}>()

const id = useId()
const inputEl = ref<HTMLInputElement | null>(null)
const dragging = ref(false)
let depth = 0
const rejections = ref<FileRejection[]>([])

function formatSize(n: number) {
  if (n < 1024) return `${n} B`
  if (n < 1024 ** 2) return `${(n / 1024).toFixed(n < 10240 ? 1 : 0)} KB`
  return `${(n / 1024 ** 2).toFixed(1)} MB`
}

const acceptText = computed(() => {
  const bits: string[] = []
  if (props.accept)
    bits.push(
      props.accept
        .split(',')
        .map((a) => a.trim().replace('image/*', 'imágenes').replace('video/*', 'vídeos').replace(/^\./, '').toUpperCase())
        .join(', ')
    )
  if (props.maxSize) bits.push(`hasta ${formatSize(props.maxSize)}`)
  if (props.maxFiles && props.multiple) bits.push(`máx. ${props.maxFiles} archivos`)
  return bits.join(' · ')
})

function accepts(file: File) {
  if (!props.accept) return true
  return props.accept.split(',').some((rule) => {
    const r = rule.trim().toLowerCase()
    if (r.startsWith('.')) return file.name.toLowerCase().endsWith(r)
    if (r.endsWith('/*')) return file.type.startsWith(r.slice(0, -1))
    return file.type === r
  })
}

function addFiles(list: FileList | File[]) {
  if (props.disabled) return
  const incoming = Array.from(list)
  const ok: File[] = []
  const bad: FileRejection[] = []
  const base = props.multiple ? [...props.modelValue] : []
  for (const f of incoming) {
    if (!accepts(f)) bad.push({ file: f, reason: 'type', message: `${f.name}: tipo no permitido` })
    else if (props.maxSize && f.size > props.maxSize)
      bad.push({ file: f, reason: 'size', message: `${f.name}: pesa más de ${formatSize(props.maxSize)}` })
    else if (props.maxFiles && base.length + ok.length >= props.maxFiles)
      bad.push({ file: f, reason: 'count', message: `${f.name}: máximo ${props.maxFiles} archivos` })
    else if (!base.some((b) => b.name === f.name && b.size === f.size)) ok.push(f)
    if (!props.multiple && ok.length) break
  }
  rejections.value = bad
  if (bad.length) emit('reject', bad)
  if (ok.length) emit('update:modelValue', [...base, ...ok])
}

function onDrop(e: DragEvent) {
  depth = 0
  dragging.value = false
  if (e.dataTransfer?.files) addFiles(e.dataTransfer.files)
}
function onEnter() {
  depth++
  dragging.value = true
}
function onLeave() {
  depth = Math.max(0, depth - 1)
  if (!depth) dragging.value = false
}
function onChange(e: Event) {
  const input = e.target as HTMLInputElement
  if (input.files) addFiles(input.files)
  input.value = ''
}
function remove(f: File) {
  emit('update:modelValue', props.modelValue.filter((x) => x !== f))
  emit('remove', f)
}

// Miniaturas con URL de objeto; se liberan al quitar el archivo.
const urls = new Map<File, string>()
const thumbs = ref(new Map<File, string>())
watch(
  () => props.modelValue,
  (files) => {
    for (const [f, u] of urls) if (!files.includes(f)) (URL.revokeObjectURL(u), urls.delete(f))
    if (props.previews && typeof URL !== 'undefined' && URL.createObjectURL)
      for (const f of files) if (f.type.startsWith('image/') && !urls.has(f)) urls.set(f, URL.createObjectURL(f))
    thumbs.value = new Map(urls)
  },
  { immediate: true }
)
onBeforeUnmount(() => urls.forEach((u) => URL.revokeObjectURL(u)))

function iconFor(f: File): IconName {
  if (f.type.startsWith('image/')) return 'image'
  if (f.type.includes('zip') || f.name.endsWith('.zip')) return 'package'
  if (f.type.includes('json') || /\.(js|ts|vue|css|html)$/.test(f.name)) return 'code'
  return 'file'
}
</script>

<template>
  <div class="rk-field rk-upload" :class="`rk-upload--${variant}`">
    <span v-if="label" class="rk-field__label">{{ label }}</span>
    <label
      :for="id"
      class="rk-upload__zone"
      :class="{ 'rk-upload__zone--drag': dragging, 'rk-upload__zone--disabled': disabled }"
      @dragenter.prevent="onEnter"
      @dragover.prevent
      @dragleave.prevent="onLeave"
      @drop.prevent="onDrop"
    >
      <input
        :id="id"
        ref="inputEl"
        type="file"
        class="rk-sr-only"
        :accept="accept"
        :multiple="multiple"
        :disabled="disabled"
        @change="onChange"
      />
      <span class="rk-upload__icon" aria-hidden="true"><RIcon name="cloud-upload" :size="variant === 'compact' ? 18 : 24" /></span>
      <span class="rk-upload__text">
        <strong>{{ title || (dragging ? 'Suéltalos aquí' : 'Arrastra archivos o pulsa para elegir') }}</strong>
        <small v-if="description || acceptText">{{ description || acceptText }}</small>
      </span>
      <span v-if="variant === 'compact'" class="rk-upload__btn">Elegir</span>
    </label>

    <ul v-if="rejections.length" class="rk-upload__errors" role="alert">
      <li v-for="r in rejections" :key="r.file.name + r.reason"><RIcon name="alert-circle" :size="14" />{{ r.message }}</li>
    </ul>

    <TransitionGroup v-if="modelValue.length" tag="ul" name="rk-upload" class="rk-upload__list">
      <li v-for="f in modelValue" :key="f.name + f.size" class="rk-upload__file">
        <span class="rk-upload__thumb">
          <img v-if="thumbs.get(f)" :src="thumbs.get(f)" alt="" />
          <RIcon v-else :name="iconFor(f)" :size="18" />
        </span>
        <span class="rk-upload__meta">
          <span class="rk-upload__name">{{ f.name }}</span>
          <span class="rk-upload__size">
            {{ formatSize(f.size) }}
            <template v-if="progress[f.name] != null">
              · <template v-if="progress[f.name] >= 100"><span class="rk-upload__done">Subido</span></template>
              <template v-else>{{ Math.round(progress[f.name]) }} %</template>
            </template>
          </span>
          <span v-if="progress[f.name] != null && progress[f.name] < 100" class="rk-upload__bar">
            <i :style="{ width: `${progress[f.name]}%` }" />
          </span>
        </span>
        <span v-if="progress[f.name] >= 100" class="rk-upload__ok" aria-hidden="true"><RIcon name="check" :size="14" /></span>
        <button type="button" class="rk-upload__remove" :aria-label="`Quitar ${f.name}`" @click="remove(f)">
          <RIcon name="x" :size="15" />
        </button>
      </li>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.rk-upload {
  width: 100%;
}
.rk-upload__zone {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 28px 20px;
  border: 1.5px dashed color-mix(in srgb, var(--rk-fg) 22%, var(--rk-rule));
  border-radius: var(--rk-radius-lg);
  background: color-mix(in srgb, var(--rk-fg) 2%, transparent);
  color: var(--rk-fg);
  text-align: center;
  cursor: pointer;
  transition:
    border-color var(--rk-dur) var(--rk-ease),
    background-color var(--rk-dur) var(--rk-ease),
    transform 200ms var(--rk-ease);
}
.rk-upload__zone:hover {
  border-color: color-mix(in srgb, var(--rk-fg) 40%, var(--rk-rule));
}
.rk-upload__zone:focus-within {
  outline: 2px solid var(--rk-focus);
  outline-offset: 2px;
}
.rk-upload__zone--drag {
  border-color: var(--rk-accent-ink);
  border-style: solid;
  background: color-mix(in srgb, var(--rk-accent) 12%, transparent);
  transform: scale(1.01);
}
.rk-upload__zone--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.rk-upload__icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 15px;
  background: var(--rk-accent);
  color: var(--rk-on-accent);
  transition: transform 260ms var(--rk-ease);
}
.rk-upload__zone--drag .rk-upload__icon {
  transform: translateY(-4px);
}
.rk-upload__text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.rk-upload__text strong {
  font-size: 0.95rem;
  font-weight: 600;
}
.rk-upload__text small {
  font-size: 0.82rem;
  color: var(--rk-muted);
}

.rk-upload--compact .rk-upload__zone {
  flex-direction: row;
  justify-content: flex-start;
  padding: 10px 10px 10px 12px;
  border-radius: var(--rk-radius);
  text-align: left;
}
.rk-upload--compact .rk-upload__icon {
  width: 36px;
  height: 36px;
  border-radius: 11px;
}
.rk-upload--compact .rk-upload__text {
  flex: 1;
  min-width: 0;
}
.rk-upload__btn {
  padding: 0 14px;
  height: 32px;
  display: inline-flex;
  align-items: center;
  border-radius: var(--rk-radius-pill);
  background: var(--rk-surface-2);
  font-size: 0.875rem;
  font-weight: 600;
}

.rk-upload__errors {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.82rem;
  color: var(--rk-danger);
}
.rk-upload__errors li {
  display: flex;
  align-items: center;
  gap: 6px;
}
.rk-upload__list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.rk-upload__file {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 8px 8px 8px;
  border: 1px solid var(--rk-rule);
  border-radius: var(--rk-radius);
  background: var(--rk-surface);
}
.rk-upload__thumb {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  overflow: hidden;
  border-radius: 10px;
  background: var(--rk-surface-2);
  color: var(--rk-muted);
}
.rk-upload__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.rk-upload__meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
  min-width: 0;
}
.rk-upload__name {
  overflow: hidden;
  font-size: 0.9rem;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.rk-upload__size {
  font-family: var(--rk-font-mono);
  font-size: 0.72rem;
  color: var(--rk-muted);
}
.rk-upload__done {
  color: var(--rk-success);
}
.rk-upload__bar {
  height: 4px;
  margin-top: 4px;
  overflow: hidden;
  border-radius: 4px;
  background: var(--rk-surface-2);
}
.rk-upload__bar i {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--rk-accent);
  transition: width 300ms var(--rk-ease);
}
.rk-upload__ok {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--rk-success);
  color: var(--rk-surface);
}
.rk-upload__remove {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--rk-muted);
  cursor: pointer;
}
.rk-upload__remove:hover {
  background: var(--rk-surface-2);
  color: var(--rk-fg);
}
.rk-upload__remove:focus-visible {
  outline: 2px solid var(--rk-focus);
}
.rk-upload-enter-active,
.rk-upload-leave-active {
  transition:
    opacity 200ms var(--rk-ease),
    transform 240ms var(--rk-ease);
}
.rk-upload-enter-from,
.rk-upload-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
.rk-upload-move {
  transition: transform 240ms var(--rk-ease);
}
</style>
