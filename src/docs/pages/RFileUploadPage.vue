<script setup lang="ts">
import { ref } from 'vue'
import { RFileUpload, useToast, type FileRejection } from '../../lib'
import DocPage from '../components/DocPage.vue'
import DocExample from '../components/DocExample.vue'
import ApiTable from '../components/ApiTable.vue'

const toast = useToast()
const files = ref<File[]>([])
const progress = ref<Record<string, number>>({})
// Subida simulada: cada archivo nuevo avanza hasta 100.
function upload(list: File[]) {
  files.value = list
  for (const f of list) {
    if (progress.value[f.name] != null) continue
    progress.value[f.name] = 0
    const tick = () => {
      progress.value[f.name] = Math.min(100, progress.value[f.name] + 8 + Math.random() * 18)
      if (progress.value[f.name] < 100) setTimeout(tick, 180)
    }
    setTimeout(tick, 200)
  }
}
const onReject = (r: FileRejection[]) => r.forEach((x) => toast.error(x.message))

const avatar = ref<File[]>([])
const code = {
  basic: `<RFileUpload v-model="files" accept="image/*,.pdf" :max-size="5 * 1024 * 1024" :max-files="4"
  :progress="progress" @update:model-value="upload" @reject="onReject" />`,
  compact: `<RFileUpload v-model="avatar" variant="compact" :multiple="false" accept="image/*"
  title="Foto de perfil" description="PNG o JPG, hasta 2 MB" :max-size="2 * 1024 * 1024" />`,
}
</script>

<template>
  <DocPage>
    <DocExample title="Zona para soltar" description="Valida tipo, tamaño y cantidad; muestra miniaturas y el progreso que le pases." :code="code.basic" align="stretch">
      <RFileUpload
        :model-value="files"
        accept="image/*,.pdf"
        :max-size="5 * 1024 * 1024"
        :max-files="4"
        :progress="progress"
        @update:model-value="upload"
        @reject="onReject"
      />
    </DocExample>
    <DocExample title="Compacto" :code="code.compact" narrow>
      <RFileUpload
        v-model="avatar"
        variant="compact"
        :multiple="false"
        accept="image/*"
        title="Foto de perfil"
        description="PNG o JPG, hasta 2 MB"
        :max-size="2 * 1024 * 1024"
        @reject="onReject"
      />
    </DocExample>
    <template #api>
      <ApiTable
        title="Props"
        :rows="[
          { name: 'modelValue', type: 'File[]', description: 'Archivos (v-model).' },
          { name: 'accept', type: 'string', description: `Como el atributo: 'image/*,.pdf'.` },
          { name: 'multiple', type: 'boolean', default: 'true', description: 'Varios archivos.' },
          { name: 'maxSize', type: 'number', description: 'Bytes por archivo.' },
          { name: 'maxFiles', type: 'number', description: 'Máximo de archivos.' },
          { name: 'progress', type: 'Record<string, number>', description: 'Progreso 0–100 por nombre de archivo.' },
          { name: 'variant', type: `'dropzone' | 'compact'`, default: `'dropzone'`, description: 'Zona grande o una fila.' },
          { name: 'previews', type: 'boolean', default: 'true', description: 'Miniaturas de imágenes.' },
        ]"
      />
      <ApiTable
        title="Eventos"
        kind="events"
        :rows="[
          { name: 'reject', type: '(rejections: FileRejection[])', description: 'Archivos descartados con motivo y mensaje.' },
          { name: 'remove', type: '(file: File)', description: 'Al quitar uno.' },
        ]"
      />
    </template>
  </DocPage>
</template>
