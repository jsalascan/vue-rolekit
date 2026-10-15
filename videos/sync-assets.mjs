// Copia a assets/ lo que cargan las escenas: Vue, GSAP y el build real de la librería.
import { cpSync, mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'

const here = dirname(new URL(import.meta.url).pathname)
const root = resolve(here, '..')
const require = createRequire(resolve(root, 'package.json'))
const out = resolve(here, 'assets')
mkdirSync(resolve(out, 'fonts'), { recursive: true })

cpSync(resolve(dirname(require.resolve('vue/package.json')), 'dist/vue.global.prod.js'), resolve(out, 'vue.global.prod.js'))
cpSync(resolve(here, 'node_modules/gsap/dist/gsap.min.js'), resolve(out, 'gsap.min.js'))
cpSync(resolve(root, 'dist/vue-rolekit.umd.cjs'), resolve(out, 'vue-rolekit.umd.js'))
cpSync(resolve(root, 'dist/vue-rolekit.css'), resolve(out, 'vue-rolekit.css'))
cpSync(resolve(root, 'dist/fonts'), resolve(out, 'fonts'), { recursive: true })
console.log('assets listos')
