import { describe, it, expect } from 'vitest'
import { routes } from '../src/docs/router'
import { findNavItemForRoute, navItems } from '../src/docs/nav-data'
import * as lib from '../src/lib'

describe('nav-data', () => {
  it('cada ruta de componente tiene entrada con descripción', () => {
    const paths = routes.map((r) => r.path).filter((p) => p !== '/')
    expect(paths.length).toBe(navItems.length)
    for (const path of paths) {
      const item = findNavItemForRoute(undefined, path)
      expect(item, path).toBeDefined()
      expect(item!.description.length, path).toBeGreaterThan(10)
    }
  })

  it('documenta todos los componentes que exporta la librería', () => {
    const exported = Object.keys(lib).filter((k) => /^R[A-Z]/.test(k) && k !== 'RIcon')
    expect(navItems.map((i) => i.label).sort()).toEqual(exported.sort())
  })

  it('genera rutas en kebab-case', () => {
    const ids = Object.fromEntries(navItems.map((i) => [i.label, i.id]))
    expect(ids.RCommandPalette).toBe('r-command-palette')
    expect(ids.REmptyState).toBe('r-empty-state')
    expect(ids.RKbd).toBe('r-kbd')
  })

  it('devuelve undefined para rutas desconocidas', () => {
    expect(findNavItemForRoute(undefined, '/')).toBeUndefined()
    expect(findNavItemForRoute(undefined, '/no-existe')).toBeUndefined()
  })
})
