import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import ThemeToggle from '../src/docs/ThemeToggle.vue'

beforeEach(() => {
  document.documentElement.dataset.theme = 'dark'
  localStorage.clear()
})

describe('ThemeToggle', () => {
  it('alterna el tema y cambia su etiqueta accesible', async () => {
    const wrapper = mount(ThemeToggle)
    await nextTick()
    expect(wrapper.attributes('aria-label')).toBe('Cambiar a modo claro')
    await wrapper.trigger('click')
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(wrapper.attributes('aria-label')).toBe('Cambiar a modo oscuro')
    await wrapper.trigger('click')
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('al montarse refleja el tema ya aplicado por el script de index.html', async () => {
    document.documentElement.dataset.theme = 'light'
    const wrapper = mount(ThemeToggle)
    await nextTick()
    expect(wrapper.attributes('aria-label')).toBe('Cambiar a modo oscuro')
  })
})
