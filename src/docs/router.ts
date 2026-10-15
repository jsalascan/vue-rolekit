import type { RouteRecordRaw } from 'vue-router'
import { navItems } from './nav-data'

// vite-ssg crea el router (historial web en el navegador, memoria al pre-renderizar)
// y genera un HTML por cada una de estas rutas. Cada componente tiene su página
// en pages/<Label>Page.vue.
const pages = import.meta.glob('./pages/*Page.vue')

export const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: () => import('./pages/HomePage.vue') },
  ...navItems.map((item) => {
    const loader = pages[`./pages/${item.label}Page.vue`]
    if (!loader) throw new Error(`Falta la página de ${item.label}`)
    return { path: item.path, name: item.id, component: loader }
  }),
]
