<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'
import { useClickOutside } from '../composables/useClickOutside'

const props = withDefaults(
  defineProps<{
    /** Color en hexadecimal #rrggbb. */
    modelValue: string
    label?: string
    /** Colores rápidos bajo el selector. */
    swatches?: string[]
    /** inline muestra el panel siempre; popover lo abre desde una muestra. */
    mode?: 'popover' | 'inline'
    disabled?: boolean
  }>(),
  {
    swatches: () => ['#c6f432', '#0e0f13', '#ffffff', '#ff5d5d', '#ffb02e', '#3ddc97', '#4d8bff', '#a66bff'],
    mode: 'popover',
    disabled: false,
  }
)

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const id = useId()
const open = ref(false)
const rootEl = ref<HTMLElement | null>(null)
const areaEl = ref<HTMLElement | null>(null)
const hueEl = ref<HTMLElement | null>(null)
useClickOutside([rootEl], () => (open.value = false))

// ---- conversiones ----
type HSV = { h: number; s: number; v: number }
function hexToRgb(hex: string) {
  let h = hex.replace('#', '').trim()
  if (h.length === 3) h = [...h].map((c) => c + c).join('')
  const n = parseInt(h.padEnd(6, '0').slice(0, 6), 16)
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }
}
function rgbToHex(r: number, g: number, b: number) {
  return '#' + [r, g, b].map((x) => Math.round(x).toString(16).padStart(2, '0')).join('')
}
function rgbToHsv({ r, g, b }: { r: number; g: number; b: number }): HSV {
  r /= 255
  g /= 255
  b /= 255
  const max = Math.max(r, g, b)
  const d = max - Math.min(r, g, b)
  let h = 0
  if (d) {
    if (max === r) h = ((g - b) / d) % 6
    else if (max === g) h = (b - r) / d + 2
    else h = (r - g) / d + 4
    h *= 60
    if (h < 0) h += 360
  }
  return { h, s: max ? d / max : 0, v: max }
}
function hsvToHex({ h, s, v }: HSV) {
  const f = (n: number) => {
    const k = (n + h / 60) % 6
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1))
  }
  return rgbToHex(f(5) * 255, f(3) * 255, f(1) * 255)
}
const isHex = (s: string) => /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.test(s.trim())

// El HSV interno conserva el tono aunque el color sea gris o negro.
const hsv = ref<HSV>(rgbToHsv(hexToRgb(props.modelValue || '#000000')))
watch(
  () => props.modelValue,
  (v) => {
    if (v && v.toLowerCase() !== hsvToHex(hsv.value)) {
      const next = rgbToHsv(hexToRgb(v))
      if (next.s === 0 || next.v === 0) next.h = hsv.value.h
      hsv.value = next
    }
  }
)
const hex = computed(() => (props.modelValue || '#000000').toLowerCase())
const hueColor = computed(() => hsvToHex({ h: hsv.value.h, s: 1, v: 1 }))
const draft = ref(hex.value)
watch(hex, (v) => (draft.value = v))

function emitHsv(next: HSV) {
  hsv.value = next
  emit('update:modelValue', hsvToHex(next))
}

// ---- arrastre ----
function drag(el: HTMLElement | null, e: PointerEvent, onMove: (x: number, y: number) => void) {
  if (!el || props.disabled) return
  e.preventDefault()
  ;(e.currentTarget as HTMLElement).focus()
  const move = (ev: PointerEvent) => {
    const r = el.getBoundingClientRect()
    onMove(
      Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)),
      Math.max(0, Math.min(1, (ev.clientY - r.top) / r.height))
    )
  }
  move(e)
  const up = () => {
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerup', up)
  }
  window.addEventListener('pointermove', move)
  window.addEventListener('pointerup', up)
}
const onArea = (e: PointerEvent) => drag(areaEl.value, e, (x, y) => emitHsv({ h: hsv.value.h, s: x, v: 1 - y }))
const onHue = (e: PointerEvent) => drag(hueEl.value, e, (x) => emitHsv({ ...hsv.value, h: x * 359.9 }))

function onAreaKey(e: KeyboardEvent) {
  const d = e.shiftKey ? 0.1 : 0.02
  const { h, s, v } = hsv.value
  const moves: Record<string, HSV> = {
    ArrowLeft: { h, s: Math.max(0, s - d), v },
    ArrowRight: { h, s: Math.min(1, s + d), v },
    ArrowUp: { h, s, v: Math.min(1, v + d) },
    ArrowDown: { h, s, v: Math.max(0, v - d) },
  }
  if (moves[e.key]) {
    e.preventDefault()
    emitHsv(moves[e.key])
  }
}
function onHueKey(e: KeyboardEvent) {
  const d = e.shiftKey ? 30 : 4
  const dir = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : 0
  if (!dir) return
  e.preventDefault()
  emitHsv({ ...hsv.value, h: (hsv.value.h + dir * d + 360) % 360 })
}

function commitDraft() {
  if (isHex(draft.value)) {
    const v = draft.value.startsWith('#') ? draft.value : `#${draft.value}`
    emit('update:modelValue', rgbToHex(...(Object.values(hexToRgb(v)) as [number, number, number])))
  } else draft.value = hex.value
}

async function eyedropper() {
  const ED = (window as unknown as { EyeDropper?: new () => { open(): Promise<{ sRGBHex: string }> } }).EyeDropper
  if (!ED) return
  try {
    const { sRGBHex } = await new ED().open()
    emit('update:modelValue', sRGBHex)
  } catch {
    /* cancelado */
  }
}
const hasEyedropper = typeof window !== 'undefined' && 'EyeDropper' in window
</script>

<template>
  <div ref="rootEl" class="rk-field rk-color" :class="{ 'rk-color--inline': mode === 'inline' }">
    <span v-if="label" :id="`${id}-label`" class="rk-field__label">{{ label }}</span>
    <button
      v-if="mode === 'popover'"
      type="button"
      class="rk-color__trigger"
      :disabled="disabled"
      :aria-expanded="open"
      :aria-controls="`${id}-panel`"
      :aria-labelledby="label ? `${id}-label` : undefined"
      @click="open = !open"
    >
      <span class="rk-color__chip" :style="{ background: hex }" />
      <span class="rk-color__hex">{{ hex }}</span>
    </button>
    <Transition name="rk-pop">
      <div v-if="mode === 'inline' || open" :id="`${id}-panel`" class="rk-panel rk-color__panel" @keydown.esc="open = false">
        <div
          ref="areaEl"
          class="rk-color__area"
          :style="{ background: hueColor }"
          role="slider"
          tabindex="0"
          aria-label="Saturación y brillo"
          :aria-valuetext="`Saturación ${Math.round(hsv.s * 100)} %, brillo ${Math.round(hsv.v * 100)} %`"
          @pointerdown="onArea"
          @keydown="onAreaKey"
        >
          <span
            class="rk-color__handle"
            :style="{ left: `${hsv.s * 100}%`, top: `${(1 - hsv.v) * 100}%`, background: hex }"
          />
        </div>
        <div
          ref="hueEl"
          class="rk-color__hue"
          role="slider"
          tabindex="0"
          aria-label="Tono"
          :aria-valuenow="Math.round(hsv.h)"
          aria-valuemin="0"
          aria-valuemax="360"
          @pointerdown="onHue"
          @keydown="onHueKey"
        >
          <span class="rk-color__handle rk-color__handle--hue" :style="{ left: `${(hsv.h / 360) * 100}%`, background: hueColor }" />
        </div>
        <div class="rk-color__row">
          <span class="rk-color__preview" :style="{ background: hex }" />
          <input
            v-model="draft"
            class="rk-color__input"
            spellcheck="false"
            aria-label="Color en hexadecimal"
            maxlength="7"
            @change="commitDraft"
            @keydown.enter="commitDraft"
          />
          <button v-if="hasEyedropper" type="button" class="rk-color__tool" aria-label="Cuentagotas" @click="eyedropper">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M19 5a2.8 2.8 0 0 0-4 0l-2 2-1-1-2 2 1 1-7 7v3h3l7-7 1 1 2-2-1-1 2-2a2.8 2.8 0 0 0 0-4z" />
            </svg>
          </button>
        </div>
        <div v-if="swatches.length" class="rk-color__swatches" role="listbox" aria-label="Colores">
          <button
            v-for="c in swatches"
            :key="c"
            type="button"
            role="option"
            class="rk-color__swatch"
            :class="{ 'rk-color__swatch--on': c.toLowerCase() === hex }"
            :aria-selected="c.toLowerCase() === hex"
            :aria-label="c"
            :style="{ background: c }"
            @click="emit('update:modelValue', c.toLowerCase())"
          />
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.rk-color {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
}
.rk-color__trigger {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: var(--rk-h-md);
  padding: 0 14px 0 6px;
  border: 1px solid var(--rk-rule);
  border-radius: var(--rk-radius-pill);
  background: var(--rk-surface);
  color: var(--rk-fg);
  font-family: var(--rk-font-mono);
  font-size: 0.85rem;
  cursor: pointer;
  transition: border-color var(--rk-dur) var(--rk-ease);
}
.rk-color__trigger:hover:not(:disabled) {
  border-color: color-mix(in srgb, var(--rk-fg) 28%, var(--rk-rule));
}
.rk-color__trigger:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: 2px;
}
.rk-color__trigger:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.rk-color__chip {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.15);
}
.rk-color__panel {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 50;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 248px;
  padding: 12px;
  transform-origin: top left;
}
.rk-color--inline .rk-color__panel {
  position: static;
}
.rk-color__area {
  position: relative;
  height: 150px;
  border-radius: var(--rk-radius-sm);
  background-image:
    linear-gradient(to top, #000, transparent),
    linear-gradient(to right, #fff, rgb(255 255 255 / 0)) !important;
  cursor: crosshair;
  touch-action: none;
  outline: none;
}
.rk-color__hue {
  position: relative;
  height: 12px;
  border-radius: 999px;
  background: linear-gradient(90deg, #f00, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00);
  cursor: pointer;
  touch-action: none;
  outline: none;
}
.rk-color__handle {
  position: absolute;
  width: 18px;
  height: 18px;
  border: 3px solid #fff;
  border-radius: 50%;
  box-shadow:
    0 0 0 1px rgb(0 0 0 / 0.2),
    0 2px 6px rgb(0 0 0 / 0.35);
  transform: translate(-50%, -50%);
  pointer-events: none;
  transition: box-shadow var(--rk-dur) var(--rk-ease);
}
.rk-color__handle--hue {
  top: 50%;
}
.rk-color__area:focus-visible .rk-color__handle,
.rk-color__hue:focus-visible .rk-color__handle {
  box-shadow:
    0 0 0 1px rgb(0 0 0 / 0.2),
    0 0 0 4px var(--rk-accent);
}
.rk-color__row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.rk-color__preview {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: var(--rk-radius-sm);
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.15);
}
.rk-color__input {
  flex: 1;
  min-width: 0;
  height: 32px;
  padding: 0 10px;
  border: 1px solid var(--rk-rule);
  border-radius: var(--rk-radius-sm);
  background: var(--rk-surface-2);
  color: var(--rk-fg);
  font-family: var(--rk-font-mono);
  font-size: 0.85rem;
  outline: none;
}
.rk-color__input:focus {
  border-color: var(--rk-focus);
}
.rk-color__tool {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border: 0;
  border-radius: var(--rk-radius-sm);
  background: var(--rk-surface-2);
  color: var(--rk-fg);
  cursor: pointer;
}
.rk-color__tool:hover {
  background: var(--rk-surface-3);
}
.rk-color__swatches {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 6px;
}
.rk-color__swatch {
  aspect-ratio: 1;
  border: 0;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px rgb(127 127 127 / 0.3);
  cursor: pointer;
  transition: transform 160ms var(--rk-ease);
}
.rk-color__swatch:hover {
  transform: scale(1.12);
}
.rk-color__swatch:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: 2px;
}
.rk-color__swatch--on {
  box-shadow:
    inset 0 0 0 1px rgb(127 127 127 / 0.3),
    0 0 0 2px var(--rk-surface),
    0 0 0 4px var(--rk-fg);
}
</style>
