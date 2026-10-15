<script setup lang="ts">
import { computed } from 'vue'
import RIcon from './RIcon.vue'
import type { StepItem } from '../types'

const props = withDefaults(
  defineProps<{
    /** Índice del paso actual (empieza en 0). */
    modelValue: number
    steps: StepItem[]
    orientation?: 'horizontal' | 'vertical'
    /** Deja saltar a pasos ya visitados pulsándolos. */
    clickable?: boolean
    /** Permite saltar también a pasos futuros. */
    linear?: boolean
  }>(),
  { orientation: 'horizontal', clickable: true, linear: true }
)

const emit = defineEmits<{ 'update:modelValue': [index: number] }>()

const state = (i: number) =>
  props.steps[i]?.error ? 'error' : i < props.modelValue ? 'done' : i === props.modelValue ? 'current' : 'todo'
const canGo = (i: number) => props.clickable && !props.steps[i].disabled && (!props.linear || i <= props.modelValue)
const progress = computed(() => (props.steps.length > 1 ? props.modelValue / (props.steps.length - 1) : 0))
</script>

<template>
  <div class="rk-stepper" :class="`rk-stepper--${orientation}`">
    <ol class="rk-stepper__list" :style="{ '--_p': progress, '--_n': steps.length }">
      <li
        v-for="(s, i) in steps"
        :key="i"
        class="rk-stepper__step"
        :class="`rk-stepper__step--${state(i)}`"
        :aria-current="i === modelValue ? 'step' : undefined"
      >
        <component
          :is="canGo(i) ? 'button' : 'div'"
          :type="canGo(i) ? 'button' : undefined"
          class="rk-stepper__btn"
          @click="canGo(i) && emit('update:modelValue', i)"
        >
          <span class="rk-stepper__dot">
            <RIcon v-if="state(i) === 'done'" name="check" :size="14" :stroke-width="3" />
            <RIcon v-else-if="state(i) === 'error'" name="alert-circle" :size="15" />
            <RIcon v-else-if="s.icon" :name="s.icon" :size="15" />
            <template v-else>{{ i + 1 }}</template>
          </span>
          <span class="rk-stepper__text">
            <span class="rk-stepper__title">{{ s.title }}</span>
            <span v-if="s.description" class="rk-stepper__desc">{{ s.description }}</span>
          </span>
        </component>
        <span v-if="i < steps.length - 1" class="rk-stepper__line" aria-hidden="true"><i /></span>
        <div v-if="orientation === 'vertical' && i === modelValue && $slots.default" class="rk-stepper__content">
          <slot :step="s" :index="i" />
        </div>
      </li>
    </ol>
    <div v-if="orientation === 'horizontal' && $slots.default" class="rk-stepper__panel">
      <Transition name="rk-stepper" mode="out-in">
        <div :key="modelValue"><slot :step="steps[modelValue]" :index="modelValue" /></div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.rk-stepper {
  font-family: var(--rk-font-sans);
  color: var(--rk-fg);
}
.rk-stepper__list {
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
}
.rk-stepper__step {
  position: relative;
  display: flex;
  align-items: flex-start;
  flex: 1;
  min-width: 0;
}
.rk-stepper__step:last-child {
  flex: 0 0 auto;
}
.rk-stepper__btn {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 4px;
  margin: -4px;
  border: 0;
  border-radius: var(--rk-radius);
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
}
button.rk-stepper__btn {
  cursor: pointer;
}
button.rk-stepper__btn:hover .rk-stepper__dot {
  transform: scale(1.06);
}
button.rk-stepper__btn:focus-visible {
  outline: 2px solid var(--rk-focus);
}
.rk-stepper__dot {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--rk-surface-2);
  color: var(--rk-muted);
  font-family: var(--rk-font-mono);
  font-size: 0.8rem;
  font-weight: 600;
  transition:
    background-color 260ms var(--rk-ease),
    color 260ms var(--rk-ease),
    box-shadow 260ms var(--rk-ease),
    transform 200ms var(--rk-ease);
}
.rk-stepper__step--current .rk-stepper__dot {
  background: var(--rk-accent);
  color: var(--rk-on-accent);
  box-shadow: 0 0 0 5px color-mix(in srgb, var(--rk-accent) 25%, transparent);
}
.rk-stepper__step--done .rk-stepper__dot {
  background: var(--rk-fg);
  color: var(--rk-bg);
}
.rk-stepper__step--error .rk-stepper__dot {
  background: color-mix(in srgb, var(--rk-danger) 16%, var(--rk-surface));
  color: var(--rk-danger);
}
.rk-stepper__text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  /* El título queda centrado con el círculo de 32 px; la descripción va debajo. */
  padding-top: 6px;
}
.rk-stepper__title {
  line-height: 20px;
}
.rk-stepper__title {
  font-size: 0.9rem;
  font-weight: 600;
  white-space: nowrap;
}
.rk-stepper__step--todo .rk-stepper__title {
  color: var(--rk-muted);
}
.rk-stepper__desc {
  font-size: 0.78rem;
  color: var(--rk-muted);
}
.rk-stepper__line {
  position: relative;
  flex: 1;
  height: 2px;
  margin: 15px 12px 0;
  min-width: 16px;
  overflow: hidden;
  border-radius: 2px;
  background: var(--rk-rule);
}
.rk-stepper__line i {
  position: absolute;
  inset: 0;
  background: var(--rk-fg);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 420ms var(--rk-ease);
}
.rk-stepper__step--done .rk-stepper__line i {
  transform: scaleX(1);
}

.rk-stepper--vertical .rk-stepper__list {
  flex-direction: column;
}
.rk-stepper--vertical .rk-stepper__step {
  flex-direction: column;
  padding-bottom: 30px;
}
.rk-stepper--vertical .rk-stepper__step:last-child {
  padding-bottom: 0;
}
.rk-stepper--vertical .rk-stepper__line {
  position: absolute;
  top: 38px;
  bottom: 6px;
  left: 15px;
  width: 2px;
  min-width: 0;
  height: auto;
  margin: 0;
}
.rk-stepper--vertical .rk-stepper__line i {
  transform: scaleY(0);
  transform-origin: top;
}
.rk-stepper--vertical .rk-stepper__step--done .rk-stepper__line i {
  transform: scaleY(1);
}
.rk-stepper__content {
  padding: 12px 0 0 42px;
}
.rk-stepper__panel {
  margin-top: 24px;
}
.rk-stepper-enter-active,
.rk-stepper-leave-active {
  transition:
    opacity 200ms var(--rk-ease),
    transform 260ms var(--rk-ease);
}
.rk-stepper-enter-from {
  opacity: 0;
  transform: translateX(16px);
}
.rk-stepper-leave-to {
  opacity: 0;
  transform: translateX(-16px);
}
@media (max-width: 600px) {
  .rk-stepper--horizontal .rk-stepper__text {
    display: none;
  }
  .rk-stepper--horizontal .rk-stepper__step--current .rk-stepper__text {
    display: flex;
  }
}
</style>
