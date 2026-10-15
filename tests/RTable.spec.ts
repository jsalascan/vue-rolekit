import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { RTable, type Column } from '../src/lib'

const columns: Column[] = [
  { key: 'name', label: 'Nombre' },
  { key: 'salary', label: 'Salario' },
]

const rows = [{ name: 'Ana', salary: '20.000 €' }]

describe('RTable', () => {
  it('renderiza las columnas y filas recibidas por props', () => {
    const wrapper = mount(RTable, { props: { columns, rows } })
    expect(wrapper.text()).toContain('Nombre')
    expect(wrapper.text()).toContain('Salario')
    expect(wrapper.text()).toContain('Ana')
    expect(wrapper.text()).toContain('20.000 €')
  })

  it('renderiza una fila por cada elemento de rows', () => {
    const wrapper = mount(RTable, {
      props: {
        columns,
        rows: [
          { name: 'Ana', salary: '20.000 €' },
          { name: 'Luis', salary: '22.000 €' },
        ],
      },
    })
    expect(wrapper.findAll('tbody tr')).toHaveLength(2)
  })

  it('ordena al pulsar la cabecera: asc, desc y sin orden', async () => {
    const data = [
      { id: 1, n: 'b', v: 10 },
      { id: 2, n: 'a', v: 2 },
      { id: 3, n: 'c', v: 7 },
    ]
    const wrapper = mount(RTable, { props: { columns: [{ key: 'v', label: 'V', sortable: true }], rows: data } })
    const col = () => wrapper.findAll('tbody td').map((td) => td.text())
    const th = wrapper.find('.rk-table__sort')
    await th.trigger('click')
    expect(col()).toEqual(['2', '7', '10'])
    expect(wrapper.find('th').attributes('aria-sort')).toBe('ascending')
    await th.trigger('click')
    expect(col()).toEqual(['10', '7', '2'])
    await th.trigger('click')
    expect(col()).toEqual(['10', '2', '7'])
  })

  it('selecciona todas las filas con la casilla de cabecera', async () => {
    const data = [{ id: 1 }, { id: 2 }]
    const wrapper = mount(RTable, { props: { columns: [{ key: 'id', label: 'Id' }], rows: data, selectable: true } })
    await wrapper.find('thead input[type="checkbox"]').setValue(true)
    expect(wrapper.emitted('update:selected')?.[0]).toEqual([[1, 2]])
  })

  it('muestra el estado vacío', () => {
    const wrapper = mount(RTable, { props: { columns, rows: [], emptyText: 'Nada' } })
    expect(wrapper.text()).toContain('Nada')
  })
})
