<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RIcon } from '../lib'
import { DEFAULT_THEME, applyTheme, currentTheme, nextTheme, type ThemeChoice } from './theme'

// El HTML pre-renderizado sale en oscuro; al montar se lee el tema que ya
// aplicó el script de index.html.
const theme = ref<ThemeChoice>(DEFAULT_THEME)
onMounted(() => {
  theme.value = currentTheme()
})

function toggle() {
  theme.value = nextTheme(theme.value)
  applyTheme(theme.value)
}
</script>

<template>
  <button
    type="button"
    class="dock-btn theme-toggle"
    :aria-label="theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
    @click="toggle"
  >
    <Transition name="theme-icon" mode="out-in">
      <RIcon :key="theme" :name="theme === 'dark' ? 'moon' : 'sun'" :size="19" />
    </Transition>
  </button>
</template>

<style scoped>
.theme-icon-enter-active,
.theme-icon-leave-active {
  transition: transform 260ms var(--rk-ease), opacity 160ms var(--rk-ease);
}
.theme-icon-enter-from {
  transform: rotate(-90deg) scale(0.6);
  opacity: 0;
}
.theme-icon-leave-to {
  transform: rotate(90deg) scale(0.6);
  opacity: 0;
}
</style>
