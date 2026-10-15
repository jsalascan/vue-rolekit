import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { RSlider } from '../src/lib'

describe('RSlider', () => {
  it('se mueve con el teclado respetando step, min y max', async () => {
    const w = mount(RSlider, { props: { modelValue: 50, step: 5 } })
    const thumb = w.find('[role="slider"]')
    await thumb.trigger('keydown', { key: 'ArrowRight' })
    expect(w.emitted('update:modelValue')?.[0]).toEqual([55])
    await thumb.trigger('keydown', { key: 'End' })
    expect(w.emitted('update:modelValue')?.[1]).toEqual([100])
  })

  it('en rango un pulgar no cruza al otro', async () => {
    const w = mount(RSlider, { props: { modelValue: [40, 60] as [number, number] } })
    await w.findAll('[role="slider"]')[0].trigger('keydown', { key: 'End' })
    expect(w.emitted('update:modelValue')?.[0]).toEqual([[60, 60]])
  })
})
