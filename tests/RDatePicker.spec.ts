import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { RDatePicker } from '../src/lib'

async function pageFrom(modelValue: string, key: 'PageUp' | 'PageDown') {
  const w = mount(RDatePicker, { props: { modelValue } })
  await w.find('.rk-datepicker__trigger').trigger('click')
  await w.find('[role="grid"]').trigger('keydown', { key })
  return w.find('.rk-datepicker__day[tabindex="0"]').attributes('data-iso')
}

describe('RDatePicker', () => {
  it('AvPág desde un día 31 va al último día del mes siguiente, sin saltárselo', async () => {
    expect(await pageFrom('2026-01-31', 'PageDown')).toBe('2026-02-28')
    expect(await pageFrom('2028-01-31', 'PageDown')).toBe('2028-02-29')
  })

  it('RePág desde un día 31 va al último día del mes anterior', async () => {
    expect(await pageFrom('2026-03-31', 'PageUp')).toBe('2026-02-28')
  })

  it('conserva el día cuando existe en el mes de destino, también al cambiar de año', async () => {
    expect(await pageFrom('2026-12-15', 'PageDown')).toBe('2027-01-15')
    expect(await pageFrom('2026-01-31', 'PageUp')).toBe('2025-12-31')
  })
})
