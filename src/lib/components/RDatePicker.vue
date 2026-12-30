<script setup lang="ts">
import { computed, nextTick, ref, useId } from 'vue'
import RIcon from './RIcon.vue'
import { useClickOutside } from '../composables/useClickOutside'

const props = withDefaults(
  defineProps<{
    /** Fecha en formato ISO `YYYY-MM-DD` o cadena vacía. */
    modelValue: string
    label?: string
    placeholder?: string
    hint?: string
    error?: string
    size?: 'sm' | 'md' | 'lg'
    min?: string
    max?: string
    clearable?: boolean
    disabled?: boolean
    /** Idioma para nombres de mes y día (Intl). */
    locale?: string
  }>(),
  { placeholder: 'Selecciona una fecha', size: 'md', clearable: false, disabled: false, locale: 'es-ES' }
)

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const id = useId()
const open = ref(false)
const direction = ref<'next' | 'prev'>('next')
const rootEl = ref<HTMLElement | null>(null)
const triggerEl = ref<HTMLButtonElement | null>(null)
const gridEl = ref<HTMLElement | null>(null)

function parseISO(value?: string): Date | null {
  if (!value) return null
  const [y, m, d] = value.split('-').map(Number)
  if (!y || !m || !d) return null
  return new Date(y, m - 1, d)
}
function toISO(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
const sameDay = (a: Date, b: Date | null) => !!b && toISO(a) === toISO(b)

const selected = computed(() => parseISO(props.modelValue))
const minDate = computed(() => parseISO(props.min))
const maxDate = computed(() => parseISO(props.max))
const today = new Date()
const view = ref(new Date((selected.value ?? today).getFullYear(), (selected.value ?? today).getMonth(), 1))
const focusDate = ref<Date>(selected.value ?? today)

const isDisabledDay = (d: Date) =>
  (!!minDate.value && d < minDate.value) || (!!maxDate.value && d > maxDate.value)

const fmtLong = computed(() => new Intl.DateTimeFormat(props.locale, { day: 'numeric', month: 'long', year: 'numeric' }))
const fmtMonth = computed(() => new Intl.DateTimeFormat(props.locale, { month: 'long' }))
const weekdays = computed(() => {
  const f = new Intl.DateTimeFormat(props.locale, { weekday: 'narrow' })
  // 2024-01-01 fue lunes.
  return Array.from({ length: 7 }, (_, i) => f.format(new Date(2024, 0, 1 + i)))
})

const displayLabel = computed(() => (selected.value ? fmtLong.value.format(selected.value) : ''))
const monthName = computed(() => fmtMonth.value.format(view.value))
const viewKey = computed(() => `${view.value.getFullYear()}-${view.value.getMonth()}`)

const days = computed(() => {
  const year = view.value.getFullYear()
  const month = view.value.getMonth()
  const offset = (new Date(year, month, 1).getDay() + 6) % 7
  return Array.from({ length: 42 }, (_, i) => {
    const date = new Date(year, month, i - offset + 1)
    return { date, outside: date.getMonth() !== month, iso: toISO(date) }
  })
})

/** Mismo día en otro mes, o el último si ese mes es más corto (31 ene → 28 feb). */
function addMonths(d: Date, delta: number) {
  const lastDay = new Date(d.getFullYear(), d.getMonth() + delta + 1, 0).getDate()
  return new Date(d.getFullYear(), d.getMonth() + delta, Math.min(d.getDate(), lastDay))
}

function setView(d: Date) {
  const next = new Date(d.getFullYear(), d.getMonth(), 1)
  if (next.getTime() === view.value.getTime()) return
  direction.value = next > view.value ? 'next' : 'prev'
  view.value = next
}
function shiftMonth(delta: number) {
  setView(new Date(view.value.getFullYear(), view.value.getMonth() + delta, 1))
  focusDate.value = new Date(view.value.getFullYear(), view.value.getMonth(), Math.min(focusDate.value.getDate(), 28))
}

function openPanel() {
  if (props.disabled) return
  open.value = true
  focusDate.value = selected.value ?? today
  setView(focusDate.value)
  nextTick(focusCell)
}
function close(refocus = true) {
  open.value = false
  if (refocus) triggerEl.value?.focus()
}
function select(d: Date) {
  if (isDisabledDay(d)) return
  emit('update:modelValue', toISO(d))
  close()
}
function focusCell() {
  gridEl.value?.querySelector<HTMLElement>(`[data-iso="${toISO(focusDate.value)}"]`)?.focus()
}

function onGridKeydown(e: KeyboardEvent) {
  const moves: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }
  let d = new Date(focusDate.value)
  if (e.key in moves) d.setDate(d.getDate() + moves[e.key])
  else if (e.key === 'PageUp') d = addMonths(d, -1)
  else if (e.key === 'PageDown') d = addMonths(d, 1)
  else if (e.key === 'Home') d.setDate(d.getDate() - ((d.getDay() + 6) % 7))
  else if (e.key === 'End') d.setDate(d.getDate() + (6 - ((d.getDay() + 6) % 7)))
  else return
  e.preventDefault()
  focusDate.value = d
  setView(d)
  nextTick(focusCell)
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) {
    e.stopPropagation()
    close()
  }
}

useClickOutside([rootEl], () => open.value && close(false))
</script>

<template>
  <div ref="rootEl" class="rk-field rk-datepicker" @keydown="onKeydown">
    <span v-if="label" :id="`${id}-label`" class="rk-field__label">{{ label }}</span>
    <div class="rk-datepicker__anchor">
      <div
        class="rk-control"
        :class="[
          `rk-control--${size}`,
          { 'rk-control--open': open, 'rk-control--invalid': error, 'rk-control--disabled': disabled },
        ]"
      >
        <span class="rk-control__affix"><RIcon name="calendar" :size="16" /></span>
        <button
          ref="triggerEl"
          type="button"
          class="rk-datepicker__trigger"
          aria-haspopup="dialog"
          :aria-expanded="open"
          :aria-labelledby="label ? `${id}-label ${id}-value` : undefined"
          :disabled="disabled"
          @click="open ? close() : openPanel()"
        >
          <span :id="`${id}-value`" :class="{ 'rk-datepicker__placeholder': !displayLabel }">
            {{ displayLabel || placeholder }}
          </span>
        </button>
        <button
          v-if="clearable && modelValue && !disabled"
          type="button"
          class="rk-control__btn"
          aria-label="Borrar fecha"
          @click="emit('update:modelValue', '')"
        >
          <RIcon name="x" :size="15" />
        </button>
      </div>

      <Transition name="rk-pop">
        <div v-if="open" class="rk-panel rk-datepicker__panel" role="dialog" aria-modal="false" :aria-label="label || 'Calendario'">
          <div class="rk-datepicker__head">
            <p class="rk-datepicker__title" aria-live="polite">
              <span class="rk-datepicker__month">{{ monthName }}</span>
              <span class="rk-datepicker__year">{{ view.getFullYear() }}</span>
            </p>
            <div class="rk-datepicker__nav">
              <button type="button" class="rk-control__btn" aria-label="Mes anterior" @click="shiftMonth(-1)">
                <RIcon name="chevron-left" :size="16" />
              </button>
              <button type="button" class="rk-control__btn" aria-label="Mes siguiente" @click="shiftMonth(1)">
                <RIcon name="chevron-right" :size="16" />
              </button>
            </div>
          </div>

          <div class="rk-datepicker__weekdays" aria-hidden="true">
            <span v-for="(wd, i) in weekdays" :key="i">{{ wd }}</span>
          </div>

          <div class="rk-datepicker__viewport">
            <Transition :name="`rk-dp-${direction}`">
              <div :key="viewKey" ref="gridEl" class="rk-datepicker__grid" role="grid" @keydown="onGridKeydown">
                <button
                  v-for="cell in days"
                  :key="cell.iso"
                  type="button"
                  role="gridcell"
                  class="rk-datepicker__day"
                  :data-iso="cell.iso"
                  :tabindex="sameDay(cell.date, focusDate) ? 0 : -1"
                  :disabled="isDisabledDay(cell.date)"
                  :aria-selected="sameDay(cell.date, selected)"
                  :aria-current="sameDay(cell.date, today) ? 'date' : undefined"
                  :aria-label="fmtLong.format(cell.date)"
                  :class="{
                    'rk-datepicker__day--outside': cell.outside,
                    'rk-datepicker__day--selected': sameDay(cell.date, selected),
                    'rk-datepicker__day--today': sameDay(cell.date, today),
                  }"
                  @click="select(cell.date)"
                  @focus="focusDate = cell.date"
                >
                  {{ cell.date.getDate() }}
                </button>
              </div>
            </Transition>
          </div>

          <div class="rk-datepicker__foot">
            <button type="button" class="rk-datepicker__today" :disabled="isDisabledDay(today)" @click="select(today)">
              Hoy
            </button>
          </div>
        </div>
      </Transition>
    </div>
    <p v-if="error" class="rk-field__error"><RIcon name="alert-circle" :size="14" />{{ error }}</p>
    <p v-else-if="hint" class="rk-field__hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.rk-datepicker__anchor {
  position: relative;
}
.rk-datepicker__trigger {
  flex: 1;
  min-width: 0;
  height: calc(var(--_h) - 2px);
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  outline: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.rk-datepicker__trigger:disabled {
  cursor: not-allowed;
}
.rk-control:has(.rk-datepicker__trigger:focus-visible) {
  border-color: var(--rk-focus);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--rk-accent) 32%, transparent);
}
.rk-datepicker__placeholder {
  color: var(--rk-muted);
}
.rk-datepicker__panel {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  z-index: 40;
  width: 296px;
  padding: 12px;
  transform-origin: top left;
}
.rk-datepicker__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2px 2px 10px;
}
.rk-datepicker__title {
  margin: 0;
  display: flex;
  align-items: baseline;
  gap: 6px;
}
.rk-datepicker__month {
  font-family: var(--rk-font-display);
  font-weight: 900;
  font-size: 1.125rem;
  letter-spacing: -0.03em;
  text-transform: capitalize;
}
.rk-datepicker__year {
  font-family: var(--rk-font-mono);
  font-size: 0.8125rem;
  color: var(--rk-muted);
}
.rk-datepicker__nav {
  display: flex;
  gap: 4px;
}
.rk-datepicker__nav .rk-control__btn {
  width: 30px;
  height: 30px;
  margin: 0;
  border: 1px solid var(--rk-rule);
}
.rk-datepicker__weekdays,
.rk-datepicker__grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
}
.rk-datepicker__weekdays span {
  padding: 4px 0;
  text-align: center;
  font-family: var(--rk-font-mono);
  font-size: 0.6875rem;
  text-transform: uppercase;
  color: var(--rk-muted);
}
.rk-datepicker__viewport {
  position: relative;
  overflow: hidden;
}
.rk-datepicker__day {
  position: relative;
  aspect-ratio: 1;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--rk-fg);
  font-family: var(--rk-font-sans);
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition: background-color 120ms var(--rk-ease), color 120ms var(--rk-ease);
}
.rk-datepicker__day:hover:not(:disabled) {
  background: var(--rk-surface-2);
}
.rk-datepicker__day:focus-visible {
  outline: 2px solid var(--rk-focus);
  outline-offset: -2px;
}
.rk-datepicker__day--outside {
  color: color-mix(in srgb, var(--rk-muted) 65%, transparent);
}
.rk-datepicker__day--today::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 5px;
  width: 4px;
  height: 4px;
  margin-left: -2px;
  border-radius: 50%;
  background: var(--rk-accent-ink);
}
.rk-datepicker__day--selected,
.rk-datepicker__day--selected:hover:not(:disabled) {
  background: var(--rk-accent);
  color: var(--rk-on-accent);
  font-weight: 700;
}
.rk-datepicker__day--selected::after {
  background: var(--rk-on-accent);
}
.rk-datepicker__day:disabled {
  opacity: 0.3;
  cursor: not-allowed;
  text-decoration: line-through;
}
.rk-datepicker__foot {
  display: flex;
  justify-content: flex-end;
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--rk-rule);
}
.rk-datepicker__today {
  height: 28px;
  padding: 0 10px;
  border: 0;
  border-radius: var(--rk-radius-sm);
  background: var(--rk-surface-2);
  color: var(--rk-fg);
  font: inherit;
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
}
.rk-datepicker__today:hover:not(:disabled) {
  background: var(--rk-surface-3);
}

/* Cambio de mes: el nuevo entra por el lado al que se avanza. */
.rk-dp-next-enter-active,
.rk-dp-next-leave-active,
.rk-dp-prev-enter-active,
.rk-dp-prev-leave-active {
  transition:
    transform 260ms var(--rk-ease),
    opacity 200ms var(--rk-ease);
}
.rk-dp-next-leave-active,
.rk-dp-prev-leave-active {
  position: absolute;
  inset: 0;
}
.rk-dp-next-enter-from,
.rk-dp-prev-leave-to {
  transform: translateX(24px);
  opacity: 0;
}
.rk-dp-next-leave-to,
.rk-dp-prev-enter-from {
  transform: translateX(-24px);
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .rk-dp-next-enter-active,
  .rk-dp-next-leave-active,
  .rk-dp-prev-enter-active,
  .rk-dp-prev-leave-active {
    transition: opacity 120ms linear;
  }
  .rk-dp-next-enter-from,
  .rk-dp-prev-leave-to,
  .rk-dp-next-leave-to,
  .rk-dp-prev-enter-from {
    transform: none;
  }
}
</style>
