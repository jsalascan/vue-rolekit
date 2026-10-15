import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { RCommandPalette } from '../src/lib'

const run = vi.fn()
const items = [
  { id: 'n', label: 'Nuevo proyecto', group: 'Crear', onSelect: run },
  { id: 's', label: 'Ajustes', group: 'Ir a' },
  { id: 't', label: 'Tabla', group: 'Ir a', description: 'Una tabla con slider' },
]

describe('RCommandPalette', () => {
  it('encuentra por letras en orden en la etiqueta y ejecuta con Enter', async () => {
    const w = mount(RCommandPalette, { props: { modelValue: true, items }, attachTo: document.body })
    await nextTick()
    const input = document.body.querySelector<HTMLInputElement>('.rk-cmd__input')!
    input.value = 'nvp'
    input.dispatchEvent(new Event('input'))
    await nextTick()
    const labels = [...document.body.querySelectorAll('.rk-cmd__label')].map((e) => e.textContent)
    expect(labels).toEqual(['Nuevo proyecto'])
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }))
    expect(run).toHaveBeenCalled()
    expect(w.emitted('update:modelValue')?.[0]).toEqual([false])
    w.unmount()
  })

  it('se abre con Ctrl+K', async () => {
    const w = mount(RCommandPalette, { props: { modelValue: false, items }, attachTo: document.body })
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }))
    expect(w.emitted('update:modelValue')?.[0]).toEqual([true])
    w.unmount()
  })
})
