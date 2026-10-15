import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { RAccordion } from '../src/lib'

const items = [
  { id: 'a', title: 'Primero' },
  { id: 'b', title: 'Segundo' },
]

describe('RAccordion', () => {
  it('marca como abiertos solo los items del modelo', () => {
    const wrapper = mount(RAccordion, { props: { modelValue: ['b'], items } })
    const open = wrapper.findAll('.rk-accordion__trigger').map((el) => el.attributes('aria-expanded'))
    expect(open).toEqual(['false', 'true'])
  })

  it('con multiple=false abrir uno cierra los demás', async () => {
    const wrapper = mount(RAccordion, { props: { modelValue: ['b'], items, multiple: false } })
    await wrapper.findAll('.rk-accordion__trigger')[0].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['a']])
  })

  it('emite el id al pulsar un item cerrado', async () => {
    const wrapper = mount(RAccordion, { props: { modelValue: [], items } })
    await wrapper.findAll('.rk-accordion__trigger')[0].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['a']])
  })
})
