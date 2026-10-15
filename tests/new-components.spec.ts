import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import {
  RNumberInput,
  RPinInput,
  RTagsInput,
  RTree,
  RRating,
  RAutocomplete,
  RSplitter,
  RStepper,
  RListbox,
  RMeterGroup,
  useConfirm,
} from '../src/lib'
import { settleConfirm } from '../src/lib/composables/useConfirm'

describe('RNumberInput', () => {
  it('sube con la flecha y no pasa del máximo', async () => {
    const w = mount(RNumberInput, { props: { modelValue: 9, max: 10 } })
    const input = w.find('input')
    await input.trigger('keydown', { key: 'ArrowUp' })
    expect(w.emitted('update:modelValue')?.[0]).toEqual([10])
    await w.setProps({ modelValue: 10 })
    await input.trigger('keydown', { key: 'PageUp' })
    expect(w.emitted('update:modelValue')).toHaveLength(1)
  })

  it('acepta coma decimal y redondea al step', async () => {
    const w = mount(RNumberInput, { props: { modelValue: null, step: 0.1 } })
    const input = w.find('input')
    await input.trigger('focus')
    await input.setValue('3,456')
    await input.trigger('blur')
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([3.5])
  })

  it('sin foco muestra el valor con formato', () => {
    const w = mount(RNumberInput, { props: { modelValue: 1249.5, format: { style: 'currency', currency: 'EUR' } } })
    expect((w.find('input').element as HTMLInputElement).value).toMatch(/1\.?249,50\s?€/)
  })
})

describe('RPinInput', () => {
  it('pegar rellena todo y emite complete', async () => {
    const w = mount(RPinInput, { props: { modelValue: '', length: 4 } })
    const ev = new Event('paste') as ClipboardEvent
    Object.defineProperty(ev, 'clipboardData', { value: { getData: () => '12-34' } })
    w.find('input').element.dispatchEvent(ev)
    expect(w.emitted('update:modelValue')?.[0]).toEqual(['1234'])
    expect(w.emitted('complete')?.[0]).toEqual(['1234'])
  })

  it('en numérico ignora letras', async () => {
    const w = mount(RPinInput, { props: { modelValue: '', length: 4 } })
    await w.findAll('input')[0].setValue('a')
    expect(w.emitted('update:modelValue')).toBeUndefined()
  })
})

describe('RTagsInput', () => {
  it('Enter añade, rechaza duplicados y ⌫ dos veces borra la última', async () => {
    const w = mount(RTagsInput, { props: { modelValue: ['vue'] } })
    const input = w.find('input')
    await input.setValue('vite')
    await input.trigger('keydown', { key: 'Enter' })
    expect(w.emitted('update:modelValue')?.[0]).toEqual([['vue', 'vite']])

    await input.setValue('VUE')
    await input.trigger('keydown', { key: 'Enter' })
    expect(w.text()).toContain('ya está')

    await input.setValue('')
    await input.trigger('keydown', { key: 'Backspace' })
    expect(w.emitted('update:modelValue')).toHaveLength(1)
    await input.trigger('keydown', { key: 'Backspace' })
    expect(w.emitted('update:modelValue')?.[1]).toEqual([[]])
  })
})

describe('RTree', () => {
  const nodes = [
    { id: 'a', label: 'A', children: [{ id: 'a1', label: 'A1' }, { id: 'a2', label: 'A2' }] },
    { id: 'b', label: 'B' },
  ]

  it('marcar un padre marca a sus hijos y queda mixto con uno', async () => {
    const w = mount(RTree, { props: { nodes, selection: 'checkbox', modelValue: ['a1'], expanded: ['a'] } })
    const rows = w.findAll('[role="treeitem"]')
    expect(rows[0].attributes('aria-checked')).toBe('mixed')
    await rows[0].trigger('click')
    expect(w.emitted('update:modelValue')?.[0]).toEqual([['a1', 'a2']])
  })

  it('→ despliega y el filtro muestra los padres de las coincidencias', async () => {
    const w = mount(RTree, { props: { nodes } })
    await w.findAll('[role="treeitem"]')[0].trigger('keydown', { key: 'ArrowRight' })
    expect(w.emitted('update:expanded')?.[0]).toEqual([['a']])
    await w.setProps({ filter: 'a2' })
    expect(w.findAll('[role="treeitem"]').map((r) => r.text())).toEqual(['A', 'A2'])
  })
})

describe('RRating', () => {
  it('flechas y números cambian el valor; pulsar el actual lo borra', async () => {
    const w = mount(RRating, { props: { modelValue: 3 } })
    await w.trigger('keydown', { key: 'ArrowRight' })
    await w.trigger('keydown', { key: '1' })
    expect(w.emitted('update:modelValue')).toEqual([[4], [1]])
    await w.findAll('.rk-rating__item')[2].trigger('click')
    expect(w.emitted('update:modelValue')?.[2]).toEqual([0])
  })
})

describe('RAutocomplete', () => {
  it('ordena primero las que empiezan por el texto e ignora tildes', async () => {
    const w = mount(RAutocomplete, {
      props: { modelValue: 'ma', options: ['Guatemala', 'Málaga', 'Madrid'] },
      attachTo: document.body,
    })
    await w.find('input').trigger('focus')
    expect(w.findAll('[role="option"]').map((o) => o.text())).toEqual(['Málaga', 'Madrid', 'Guatemala'])
    await w.find('input').trigger('keydown', { key: 'Enter' })
    expect(w.emitted('select')?.[0]).toEqual(['Málaga'])
    w.unmount()
  })
})

describe('RSplitter', () => {
  it('el teclado mueve el separador dentro de los límites', async () => {
    const w = mount(RSplitter, { props: { modelValue: 50, min: 20, max: 80 } })
    const g = w.find('[role="separator"]')
    await g.trigger('keydown', { key: 'ArrowRight', shiftKey: true })
    await g.trigger('keydown', { key: 'Home' })
    expect(w.emitted('update:modelValue')).toEqual([[60], [20]])
  })
})

describe('RStepper', () => {
  it('en modo lineal solo deja volver a pasos visitados', async () => {
    const w = mount(RStepper, { props: { modelValue: 1, steps: [{ title: 'A' }, { title: 'B' }, { title: 'C' }] } })
    const steps = w.findAll('.rk-stepper__step')
    expect(steps[2].find('button').exists()).toBe(false)
    await steps[0].find('button').trigger('click')
    expect(w.emitted('update:modelValue')?.[0]).toEqual([0])
    expect(steps[1].attributes('aria-current')).toBe('step')
  })
})

describe('RListbox', () => {
  it('seleccionar todo respeta el orden y las desactivadas', async () => {
    const options = [
      { value: 1, label: 'Uno' },
      { value: 2, label: 'Dos', disabled: true },
      { value: 3, label: 'Tres' },
    ]
    const w = mount(RListbox, { props: { modelValue: [3], options, multiple: true } })
    await w.find('input[type="checkbox"]').setValue(true)
    expect(w.emitted('update:modelValue')?.[0]).toEqual([[1, 3]])
  })
})

describe('RMeterGroup', () => {
  it('reparte los tramos en porcentaje del máximo', () => {
    const w = mount(RMeterGroup, { props: { max: 200, items: [{ label: 'A', value: 50 }, { label: 'B', value: 100 }] } })
    expect(w.findAll('.rk-meter__seg').map((s) => (s.element as HTMLElement).style.width)).toEqual(['25%', '50%'])
  })
})

describe('useConfirm', () => {
  it('resuelve la promesa con la respuesta', async () => {
    const confirm = useConfirm()
    const p = confirm('¿Seguro?')
    await nextTick()
    expect(confirm.queue[0].title).toBe('¿Seguro?')
    settleConfirm(true)
    await expect(p).resolves.toBe(true)
    expect(confirm.queue).toHaveLength(0)
  })
})
