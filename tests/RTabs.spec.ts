import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { RTabs, RSegmented } from '../src/lib'

const tabs = [
  { value: 'a', label: 'A' },
  { value: 'b', label: 'B', disabled: true },
  { value: 'c', label: 'C' },
]

describe('RTabs', () => {
  it('las flechas saltan pestañas desactivadas y dan la vuelta', async () => {
    const w = mount(RTabs, { props: { modelValue: 'a', tabs } })
    await w.find('[role="tablist"]').trigger('keydown', { key: 'ArrowRight' })
    expect(w.emitted('update:modelValue')?.[0]).toEqual(['c'])
    await w.setProps({ modelValue: 'c' })
    await w.find('[role="tablist"]').trigger('keydown', { key: 'ArrowRight' })
    expect(w.emitted('update:modelValue')?.[1]).toEqual(['a'])
  })

  it('solo la pestaña activa es tabulable', () => {
    const w = mount(RTabs, { props: { modelValue: 'c', tabs } })
    expect(w.findAll('[role="tab"]').map((t) => t.attributes('tabindex'))).toEqual(['-1', '-1', '0'])
  })
})

describe('RSegmented', () => {
  it('es un radiogroup y emite al pulsar', async () => {
    const w = mount(RSegmented, { props: { modelValue: 'a', options: tabs } })
    expect(w.find('[role="radiogroup"]').exists()).toBe(true)
    await w.findAll('[role="radio"]')[2].trigger('click')
    expect(w.emitted('update:modelValue')?.[0]).toEqual(['c'])
  })
})
