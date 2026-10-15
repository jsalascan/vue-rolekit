import { describe, it, expect, beforeEach } from 'vitest'
import { DEFAULT_THEME, THEME_STORAGE_KEY, applyTheme, currentTheme, nextTheme } from '../src/docs/theme'

const root = document.documentElement

beforeEach(() => {
  delete root.dataset.theme
  localStorage.clear()
})

describe('theme', () => {
  it('la web abre en oscuro, como el portfolio', () => {
    expect(DEFAULT_THEME).toBe('dark')
    expect(currentTheme()).toBe('dark')
  })

  it('alterna entre oscuro y claro', () => {
    expect(nextTheme('dark')).toBe('light')
    expect(nextTheme('light')).toBe('dark')
  })

  it('lee el tema actual del atributo data-theme', () => {
    root.dataset.theme = 'light'
    expect(currentTheme()).toBe('light')
    root.dataset.theme = 'cualquiera'
    expect(currentTheme()).toBe('dark')
  })

  it('applyTheme pone el atributo y lo guarda', () => {
    applyTheme('light')
    expect(root.dataset.theme).toBe('light')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
    applyTheme('dark')
    expect(root.dataset.theme).toBe('dark')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
  })

  it('no lanza si el almacenamiento falla', () => {
    const broken = {
      setItem() {
        throw new Error('bloqueado')
      },
    } as unknown as Storage
    expect(() => applyTheme('light', root, broken)).not.toThrow()
    expect(root.dataset.theme).toBe('light')
    expect(() => applyTheme('dark', root, null)).not.toThrow()
  })
})
