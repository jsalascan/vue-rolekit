import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'
import { cpSync, readdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

export default defineConfig(({ mode, command }) => {
  if (mode === 'lib') {
    return {
      plugins: [
        vue(),
        dts({
          entryRoot: 'src/lib',
          include: ['src/lib'],
          outDir: 'dist',
          insertTypesEntry: true,
        }),
        // En modo librería Vite incrusta en base64 todo recurso que pase por el bundle.
        // Las fuentes se copian tal cual a dist/ con su CSS opcional para no inflar
        // vue-rolekit.css ni meter cadenas base64 en el paquete.
        {
          name: 'copiar-fuentes',
          closeBundle() {
            cpSync(resolve(__dirname, 'src/lib/styles/fonts'), resolve(__dirname, 'dist/fonts'), {
              recursive: true,
            })
            cpSync(resolve(__dirname, 'src/lib/styles/fonts.css'), resolve(__dirname, 'dist/fonts.css'))
          },
        },
      ],
      publicDir: false,
      build: {
        // Sin minificar: el código publicado se puede revisar y la app que lo use ya minifica.
        minify: false,
        lib: {
          entry: resolve(__dirname, 'src/lib/index.ts'),
          name: 'VueRolekit',
          fileName: 'vue-rolekit',
        },
        rollupOptions: {
          external: ['vue'],
          output: {
            globals: { vue: 'Vue' },
          },
        },
      },
    }
  }

  return {
    plugins: [vue()],
    base: command === 'build' ? '/vue-rolekit/' : '/',
    build: {
      outDir: 'site',
    },
    // videos/ es un proyecto aparte (HyperFrames): el servidor de la docs no lo vigila.
    server: {
      watch: { ignored: ['**/videos/**'] },
    },
    // Un HTML por ruta (r-select.html…): GitHub Pages sirve /vue-rolekit/r-select sin #.
    ssgOptions: {
      dirStyle: 'flat',
      // sitemap.xml y robots.txt a partir de las páginas generadas.
      onFinished() {
        const site = 'https://jsalascan.github.io/vue-rolekit'
        const out = resolve(__dirname, 'site')
        const today = new Date().toISOString().slice(0, 10)
        const pages = readdirSync(out)
          .filter((f) => f.endsWith('.html') && f !== '404.html')
          .map((f) => (f === 'index.html' ? '/' : `/${f.replace(/\.html$/, '')}`))
          .sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)))
        const urls = pages
          .map((p) => `  <url><loc>${site}${p}</loc><lastmod>${today}</lastmod><priority>${p === '/' ? '1.0' : '0.8'}</priority></url>`)
          .join('\n')
        writeFileSync(
          resolve(out, 'sitemap.xml'),
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
        )
        writeFileSync(resolve(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)
      },
    },
  }
})
