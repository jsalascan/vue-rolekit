import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import DocsSidebar from '../src/docs/DocsSidebar.vue'
import { navItems } from '../src/docs/nav-data'

async function setup(path = '/') {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/:pathMatch(.*)*', component: { template: '<div />' } }],
  })
  await router.push(path)
  const wrapper = mount(DocsSidebar, { global: { plugins: [router] } })
  return { wrapper }
}

describe('DocsSidebar', () => {
  it('muestra las categorías y un enlace por componente', async () => {
    const { wrapper } = await setup()
    const cats = wrapper.findAll('.sidebar__category').map((c) => c.text())
    expect(cats).toEqual(['Formulario', 'Datos', 'Navegación', 'Feedback', 'Utilidades'])
    expect(wrapper.findAll('.sidebar__list a')).toHaveLength(navItems.length)
  })

  it('marca con aria-current solo el enlace de la ruta actual', async () => {
    const { wrapper } = await setup('/r-select')
    const current = wrapper.findAll('[aria-current="page"]')
    expect(current).toHaveLength(1)
    expect(current[0].text()).toBe('Select')
  })

  it('señala los componentes nuevos', async () => {
    const { wrapper } = await setup()
    expect(wrapper.findAll('.sidebar__new')).toHaveLength(navItems.filter((i) => i.isNew).length)
  })
})
