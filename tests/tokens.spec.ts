import { describe, it, expect } from 'vitest'
import css from '../src/lib/styles/tokens.css?raw'
import fontsCss from '../src/lib/styles/fonts.css?raw'

const NAMES = [
  'bg', 'surface', 'surface-2', 'surface-3', 'fg', 'muted', 'rule', 'subtle', 'accent', 'on-accent',
  'accent-ink', 'focus', 'info', 'danger', 'on-danger', 'success', 'warning', 'tooltip-bg', 'tooltip-fg',
]

function block(selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`)
  if (start === -1) throw new Error(`No se encuentra el bloque ${selector}`)
  const body = css.slice(css.indexOf('{', start) + 1, css.indexOf('}', start))
  const vars: Record<string, string> = {}
  for (const m of body.matchAll(/--rk-([a-z0-9-]+):\s*(#[0-9a-f]{6})\s*;/gi)) vars[m[1]] = m[2].toLowerCase()
  return vars
}

function rgb(hex: string): number[] {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
}
function luminance(c: number[]): number {
  const [r, g, b] = c.map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrast(a: number[], b: number[]): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
function tint(tone: number[], bg: number[]): number[] {
  return tone.map((v, i) => Math.round(v * 0.12 + bg[i] * 0.88))
}

const light = block(':where(:root)')
const dark = block(":where(:root[data-theme='dark'])")
const darkMedia = block(":where(:root:not([data-theme='light']))")

describe('tokens', () => {
  it('define todos los tokens de color en claro y en oscuro', () => {
    for (const name of NAMES) {
      expect(light[name], `claro: --rk-${name}`).toBeDefined()
      expect(dark[name], `oscuro: --rk-${name}`).toBeDefined()
    }
  })

  it('el oscuro por media query usa los mismos valores que data-theme="dark"', () => {
    expect(darkMedia).toEqual(dark)
  })

  it('los bloques de tokens no tienen especificidad para que un :root del consumidor los sobrescriba en ambos modos', () => {
    const code = css.replace(/\/\*[\s\S]*?\*\//g, '')
    const selectors = [...code.matchAll(/([^{}]+)\{[^{}]*--rk-bg:/g)].map((m) => m[1].trim())
    expect(selectors.length).toBe(3)
    for (const sel of selectors) expect(sel, sel).toMatch(/^:where\(/)
  })

  it('las fuentes van aparte y como archivos, no incrustadas en el CSS principal', () => {
    expect(css).not.toMatch(/@font-face/)
    const urls = [...fontsCss.matchAll(/url\('([^']+)'\)/g)].map((m) => m[1])
    expect(urls).toEqual([
      './fonts/red-hat-text-var.woff2',
      './fonts/red-hat-display-900.woff2',
      './fonts/ibm-plex-mono-400.woff2',
    ])
  })

  it('usa las fuentes del portfolio y no las de la versión 1', () => {
    expect(css).toMatch(/--rk-font-sans: 'Red Hat Text'/)
    expect(css).toMatch(/--rk-font-display: 'Red Hat Display'/)
    expect(css).not.toMatch(/Public Sans|Urbanist|ProFont/)
    expect(css).not.toMatch(/--rk-(paper|edge|ink):/)
  })

  it('el acento es el lima del portfolio en los dos modos', () => {
    expect(light.accent).toBe('#c6f432')
    expect(dark.accent).toBe('#c6f432')
    expect(dark.bg).toBe('#0e0f13')
  })

  for (const [mode, t] of [['claro', light], ['oscuro', dark]] as const) {
    it(`contraste AA en modo ${mode}`, () => {
      // El lima es un relleno; el texto de acento usa accent-ink.
      for (const tone of ['fg', 'muted', 'accent-ink', 'info', 'danger', 'success', 'warning']) {
        for (const surface of ['bg', 'surface', 'surface-2']) {
          expect(contrast(rgb(t[tone]), rgb(t[surface])), `${tone} sobre ${surface}`).toBeGreaterThanOrEqual(4.5)
        }
        expect(contrast(rgb(t[tone]), tint(rgb(t[tone]), rgb(t.surface))), `${tone} sobre su tinte`).toBeGreaterThanOrEqual(4.5)
      }
      expect(contrast(rgb(t['on-accent']), rgb(t.accent)), 'on-accent sobre accent').toBeGreaterThanOrEqual(4.5)
      expect(contrast(rgb(t['on-danger']), rgb(t.danger)), 'on-danger sobre danger').toBeGreaterThanOrEqual(4.5)
      expect(contrast(rgb(t['tooltip-fg']), rgb(t['tooltip-bg'])), 'tooltip').toBeGreaterThanOrEqual(4.5)
    })
  }
})
