<script setup lang="ts">
import { computed } from 'vue'
import { icons, type IconName } from '../icons'

const props = withDefaults(
  defineProps<{
    name: IconName
    size?: number | string
    strokeWidth?: number
    label?: string
  }>(),
  { size: 18, strokeWidth: 2 }
)

const px = computed(() => (typeof props.size === 'number' ? `${props.size}px` : props.size))
</script>

<template>
  <svg
    class="rk-icon"
    viewBox="0 0 24 24"
    :width="px"
    :height="px"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : 'true'"
    focusable="false"
    v-html="icons[name]"
  />
</template>

<style scoped>
.rk-icon {
  flex-shrink: 0;
  vertical-align: middle;
}
</style>
