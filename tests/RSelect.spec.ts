import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { RSelect } from '../src/lib'

const options = [
  { value: 'a', label: 'Alfa' },
  { value: 'b', label: 'Beta', disabled: true },
  { value: 'c', label: 'Gamma' },
]

describe('RSelect', () => {
  it('abre con flecha abajo y salta las opciones desactivadas', async () => {
    const w = mount(RSelect, { props: { modelValue: 'a', options }, attachTo: document.body })
    const trigger = w.find('[role="combobox"]')
    await trigger.trigger('keydown', { key: 'ArrowDown' })
    expect(trigger.attributes('aria-expanded')).toBe('true')
    await trigger.trigger('keydown', { key: 'ArrowDown' })
    await trigger.trigger('keydown', { key: 'Enter' })
    expect(w.emitted('update:modelValue')?.[0]).toEqual(['c'])
    w.unmount()
  })

  it('filtra con el buscador', async () => {
    const w = mount(RSelect, { props: { modelValue: null, options, searchable: true }, attachTo: document.body })
    await w.find('[role="combobox"]').trigger('click')
    await w.find('input[role="searchbox"]').setValue('gam')
    expect(w.findAll('[role="option"]').map((o) => o.text())).toEqual(['Gamma'])
    w.unmount()
  })

  it('en modo múltiple añade y quita valores sin cerrarse', async () => {
    const w = mount(RSelect, { props: { modelValue: ['a'], options, multiple: true }, attachTo: document.body })
    await w.find('[role="combobox"]').trigger('click')
    await w.findAll('[role="option"]')[2].trigger('click')
    expect(w.emitted('update:modelValue')?.[0]).toEqual([['a', 'c']])
    expect(w.find('[role="listbox"]').exists()).toBe(true)
    await w.findAll('[role="option"]')[0].trigger('click')
    expect(w.emitted('update:modelValue')?.[1]).toEqual([[]])
    w.unmount()
  })
})
