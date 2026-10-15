<script setup lang="ts">
import RIcon from './RIcon.vue'
import type { IconName } from '../icons'

withDefaults(
  defineProps<{
    orientation?: 'horizontal' | 'vertical'
    /** Posición del texto o del icono en la línea. */
    align?: 'start' | 'center' | 'end'
    variant?: 'solid' | 'dashed' | 'dotted'
    icon?: IconName
    /** Margen alrededor: none, sm (8 px), md (16 px), lg (32 px). */
    spacing?: 'none' | 'sm' | 'md' | 'lg'
  }>(),
  { orientation: 'horizontal', align: 'center', variant: 'solid', spacing: 'md' }
)
</script>

<template>
  <div
    class="rk-divider"
    :class="[`rk-divider--${orientation}`, `rk-divider--${align}`, `rk-divider--${variant}`, `rk-divider--sp-${spacing}`]"
    role="separator"
    :aria-orientation="orientation"
  >
    <span v-if="$slots.default || icon" class="rk-divider__content">
      <RIcon v-if="icon" :name="icon" :size="15" />
      <slot />
    </span>
  </div>
</template>

<style scoped>
.rk-divider {
  --_line: 1px solid var(--rk-rule);
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--rk-muted);
  font-family: var(--rk-font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.rk-divider--dashed {
  --_line: 1px dashed color-mix(in srgb, var(--rk-fg) 22%, var(--rk-rule));
}
.rk-divider--dotted {
  --_line: 2px dotted color-mix(in srgb, var(--rk-fg) 22%, var(--rk-rule));
}
.rk-divider--horizontal {
  width: 100%;
}
.rk-divider--horizontal::before,
.rk-divider--horizontal::after {
  content: '';
  flex: 1;
  border-top: var(--_line);
}
.rk-divider--horizontal.rk-divider--start::before,
.rk-divider--horizontal.rk-divider--end::after {
  flex: 0 0 16px;
}
.rk-divider--horizontal:not(:has(.rk-divider__content)) {
  gap: 0;
}
.rk-divider--vertical {
  flex-direction: column;
  align-self: stretch;
  min-height: 1em;
}
.rk-divider--vertical::before,
.rk-divider--vertical::after {
  content: '';
  flex: 1;
  border-left: var(--_line);
}
.rk-divider--vertical:not(:has(.rk-divider__content)) {
  gap: 0;
}
.rk-divider__content {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}
.rk-divider--horizontal.rk-divider--sp-sm { margin-block: 8px; }
.rk-divider--horizontal.rk-divider--sp-md { margin-block: 16px; }
.rk-divider--horizontal.rk-divider--sp-lg { margin-block: 32px; }
.rk-divider--vertical.rk-divider--sp-sm { margin-inline: 8px; }
.rk-divider--vertical.rk-divider--sp-md { margin-inline: 16px; }
.rk-divider--vertical.rk-divider--sp-lg { margin-inline: 32px; }
</style>
