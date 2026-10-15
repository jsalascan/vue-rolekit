// Genera scenes/<id>.html a partir de las definiciones de abajo.
// Cada escena: texto de la columna izquierda, plantilla Vue con componentes reales
// y un guion de acciones con hora (ver engine/director.js).
// Uso: node gen.mjs
import { mkdirSync, writeFileSync } from 'node:fs'

const CURSOR = `<div class="cursor"><div class="cursor__ring"></div><svg viewBox="0 0 26 26" width="26" height="26"><path d="M4 2.5 21 12.2l-7.4 1.6-3.7 6.9L4 2.5Z" fill="#fff" stroke="#0e0f13" stroke-width="1.6" stroke-linejoin="round"/></svg></div>`

function page(s) {
  return `<!doctype html>
<html lang="es" data-theme="${s.theme || 'dark'}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=1920, height=1080" />
  <link rel="stylesheet" href="../engine/fonts.css" />
  <link rel="stylesheet" href="../assets/vue-rolekit.css" />
  <link rel="stylesheet" href="../engine/stage.css" />
  <script src="../assets/gsap.min.js"></script>
  <script src="../assets/vue.global.prod.js"></script>
  <script src="../assets/vue-rolekit.umd.js"></script>
</head>
<body>
  <div id="root" data-composition-id="main" data-start="0" data-duration="${s.dur}" data-poster="${s.poster ?? 3}" data-width="1920" data-height="1080">
    <div class="frame">
    <div class="bg-grid"></div>
    <div class="bg-glow"></div>
    <aside class="side">
      <div class="brand"><span class="brand__mark">rk</span>rolekit<span class="brand__ver">v2.0.0</span></div>
      <p class="kicker">${s.kicker}</p>
      <h1 class="title">${s.title}</h1>
      <p class="lead">${s.lead}</p>
      <ol class="steps">
${s.steps.map((t, i) => `        <li class="step"><span class="step__dot">${i + 1}</span>${t}</li>`).join('\n')}
      </ol>
    </aside>
    <div class="stage-card"><div class="stage"${s.stage ? ` style="${s.stage}"` : ''}><div id="app"${s.app ? ` style="${s.app}"` : ''}></div></div></div>
    <div class="progress"><i></i></div>
    <div class="keys"></div>
    ${CURSOR}
    </div>
  </div>
  <script src="../engine/director.js"></script>
  <script>
    rkScene({
${s.js.trim().replace(/^/gm, '      ')}
    })
  </script>
</body>
</html>
`
}

const scenes = [
  {
    id: 'r-button', dur: 8, poster: 3,
    kicker: 'Formulario · RButton', title: 'Pulsa <span class="caja">y sigue.</span>',
    lead: 'Seis variantes, tres tamaños e iconos. Al cargar conserva el ancho: nada salta.',
    steps: ['Variantes por importancia', 'Pulsa guardar', 'Carga sin saltos', 'Hecho'],
    app: 'display:flex;flex-direction:column;align-items:center;gap:30px',
    js: `
data: () => ({ loading: false, saved: false }),
template: \`
  <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
    <RButton>Primario</RButton><RButton variant="secondary">Secundario</RButton>
    <RButton variant="outline">Contorno</RButton><RButton variant="ghost">Fantasma</RButton>
    <RButton variant="danger" icon="trash">Eliminar</RButton>
  </div>
  <div style="display:flex;gap:10px;align-items:center">
    <RButton size="sm" variant="secondary">Pequeño</RButton><RButton variant="secondary">Mediano</RButton><RButton size="lg" variant="secondary">Grande</RButton>
  </div>
  <RButton id="save" size="lg" :loading="s.loading" :icon="s.saved ? 'check' : 'upload'" @click="s.loading = true">{{ s.saved ? 'Guardado' : 'Guardar cambios' }}</RButton>\`,
script: [
  [0.6, { step: 0 }],
  [1.2, { move: '#save', dur: 0.9, step: 1 }],
  [2.3, { click: '#save', step: 2 }],
  [4.4, { set: (s) => { s.loading = false; s.saved = true }, step: 3 }],
  [5.4, { move: '.rk-btn--outline', dur: 0.7 }],
  [6.2, { hover: '.rk-btn--outline' }],
],`,
  },
  {
    id: 'r-input', dur: 9, poster: 6.5,
    kicker: 'Formulario · RInput', title: 'Escribe <span class="caja">con red.</span>',
    lead: 'Iconos, borrar con un clic, contraseña visible y errores con aria-invalid.',
    steps: ['Escribe el correo', 'Valida al vuelo', 'Contraseña', 'Muéstrala'],
    app: 'width:420px;display:flex;flex-direction:column;gap:20px',
    js: `
data: () => ({ email: '', pass: '' }),
setup: (s) => ({ err: () => (s.email && !/^\\S+@\\S+\\.\\S+$/.test(s.email) ? 'Escribe un correo válido' : '') }),
template: \`
  <RInput v-model="s.email" label="Correo" icon="mail" placeholder="tu@correo.com" clearable required :error="err()" hint="Nunca lo compartimos." />
  <RInput v-model="s.pass" label="Contraseña" type="password" icon="lock" placeholder="Mínimo 8 caracteres" />\`,
script: [
  [0.7, { move: 'input[type=email], .rk-field:nth-child(1) input', dur: 0.8, step: 0 }],
  [1.5, { click: '.rk-field:nth-child(1) input' }],
  [1.7, { type: 'ana@', into: '.rk-field:nth-child(1) input', dur: 0.6, step: 1 }],
  [2.8, { type: 'ana@equipo.dev', into: '.rk-field:nth-child(1) input', dur: 0.9 }],
  [4.1, { move: '.rk-field:nth-child(2) input', dur: 0.6, step: 2 }],
  [4.8, { click: '.rk-field:nth-child(2) input' }],
  [5.0, { type: 'lima-grafito', into: '.rk-field:nth-child(2) input', dur: 1.0 }],
  [6.3, { move: '.rk-field:nth-child(2) .rk-control__btn', dur: 0.6, step: 3 }],
  [7.0, { click: '.rk-field:nth-child(2) .rk-control__btn' }],
],`,
  },
  {
    id: 'r-switch', dur: 7, poster: 2.6,
    kicker: 'Formulario · RSwitch', title: 'Enciende, <span class="caja">apaga.</span>',
    lead: 'Pulgar elástico, descripción y modo lista con el texto a la izquierda.',
    steps: ['Activa el sonido', 'Desactiva el resumen', 'Con teclado'],
    app: 'width:440px',
    js: `
data: () => ({ a: true, b: false, c: true }),
template: \`
  <div class="rk-panel" style="position:static;padding:8px 20px;display:flex;flex-direction:column">
    <div style="padding:14px 0;border-bottom:1px solid var(--rk-rule)"><RSwitch v-model="s.a" label="Notificaciones" description="Avisos en el escritorio" label-left /></div>
    <div style="padding:14px 0;border-bottom:1px solid var(--rk-rule)"><RSwitch v-model="s.b" label="Sonido" description="Un pitido suave con cada aviso" label-left /></div>
    <div style="padding:14px 0"><RSwitch v-model="s.c" label="Resumen semanal" description="Los lunes por la mañana" label-left /></div>
  </div>\`,
script: [
  [0.7, { move: '.rk-panel > div:nth-child(2) [role=switch]', dur: 0.8, step: 0 }],
  [1.6, { click: '.rk-panel > div:nth-child(2) [role=switch]' }],
  [2.4, { move: '.rk-panel > div:nth-child(3) [role=switch]', dur: 0.6, step: 1 }],
  [3.1, { click: '.rk-panel > div:nth-child(3) [role=switch]' }],
  [4.2, { focus: '.rk-panel > div:nth-child(1) [role=switch]', step: 2 }],
  [4.5, { key: ' ', target: '.rk-panel > div:nth-child(1) [role=switch]', set: (s) => { s.a = !s.a } }],
  [5.6, { key: ' ', target: '.rk-panel > div:nth-child(1) [role=switch]', set: (s) => { s.a = !s.a } }],
],`,
  },
  {
    id: 'r-select', dur: 9, poster: 2.8,
    kicker: 'Formulario · RSelect', title: 'Elige <span class="caja">rápido.</span>',
    lead: 'Buscador, selección múltiple con chips y teclado completo.',
    steps: ['Abre el desplegable', 'Filtra escribiendo', 'Elige con el teclado', 'Añade más con el ratón'],
    stage: 'align-items: flex-start; padding-top: 70px', app: 'width: 380px',
    js: `
data: () => ({ value: ['vue'] }),
setup: () => ({
  options: [
    { value: 'vue', label: 'Vue', icon: 'sparkles', description: 'Framework progresivo' },
    { value: 'vite', label: 'Vite', icon: 'zap', description: 'Bundler instantáneo' },
    { value: 'vitest', label: 'Vitest', icon: 'check', description: 'Tests a la velocidad de Vite' },
    { value: 'pinia', label: 'Pinia', icon: 'layers', description: 'Estado global' },
    { value: 'router', label: 'Vue Router', icon: 'compass', description: 'Rutas' },
    { value: 'nuxt', label: 'Nuxt', icon: 'globe', description: 'Full-stack' },
  ],
}),
template: \`<RSelect v-model="s.value" :options="options" label="Stack" hint="Puedes elegir varios" multiple searchable clearable placeholder="Elige herramientas" />\`,
script: [
  [0.8, { move: '[role=combobox]', dur: 0.8 }],
  [1.7, { click: '[role=combobox]', step: 0 }],
  [2.4, { type: 'vit', into: 'input[role=searchbox]', dur: 0.7, step: 1 }],
  [3.6, { key: 'ArrowDown', step: 2 }],
  [4.2, { key: 'Enter' }],
  [4.9, { type: '', into: 'input[role=searchbox]', dur: 0.1 }],
  [5.3, { move: '[role=option]:nth-child(4)', dur: 0.7, step: 3 }],
  [6.1, { click: '[role=option]:nth-child(4)' }],
  [6.7, { move: '[role=option]:nth-child(6)', dur: 0.5 }],
  [7.3, { click: '[role=option]:nth-child(6)' }],
  [8.0, { key: 'Escape' }],
],`,
  },
  {
    id: 'r-segmented', dur: 7, poster: 2.2,
    kicker: 'Formulario · RSegmented', title: 'Una <span class="caja">de tres.</span>',
    lead: 'El fondo se desliza hasta la opción elegida. Las flechas también.',
    steps: ['Pulsa Mes', 'Pulsa Año', 'Vuelve con las flechas'],
    app: 'display:flex;flex-direction:column;align-items:center;gap:26px',
    js: `
data: () => ({ r: 'week', v: 'grid' }),
template: \`
  <RSegmented v-model="s.r" size="lg" aria-label="Periodo" :options="[{ value: 'day', label: 'Día' }, { value: 'week', label: 'Semana' }, { value: 'month', label: 'Mes' }, { value: 'year', label: 'Año' }]" />
  <RSegmented v-model="s.v" aria-label="Vista" :options="[{ value: 'grid', label: 'Cuadrícula', icon: 'grid' }, { value: 'list', label: 'Lista', icon: 'list' }]" />\`,
script: [
  [0.7, { move: '[role=radio]:nth-child(4)', dur: 0.8, step: 0 }],
  [1.6, { click: '[role=radio]:nth-child(4)' }],
  [2.3, { move: '[role=radio]:nth-child(5)', dur: 0.5, step: 1 }],
  [2.9, { click: '[role=radio]:nth-child(5)' }],
  [3.8, { key: 'ArrowLeft', step: 2 }],
  [4.5, { key: 'ArrowLeft' }],
  [5.4, { move: '[role=radiogroup]:last-child [role=radio]:last-child', dur: 0.6 }],
  [6.1, { click: '[role=radiogroup]:last-child [role=radio]:last-child' }],
],`,
  },
  {
    id: 'r-slider', dur: 8, poster: 2.4,
    kicker: 'Formulario · RSlider', title: 'Desliza <span class="caja">el valor.</span>',
    lead: 'Un pulgar o dos, marcas, burbuja con el valor y teclado.',
    steps: ['Arrastra el volumen', 'Ajusta el rango', 'Con las flechas'],
    app: 'width:460px;display:flex;flex-direction:column;gap:34px',
    js: `
data: () => ({ v: 30, r: [120, 640] }),
template: \`
  <RSlider v-model="s.v" label="Volumen" />
  <RSlider v-model="s.r" :min="0" :max="1000" :step="10" label="Precio" :format="(n) => n + ' €'" />\`,
script: [
  [0.6, { move: '.rk-slider:first-child [role=slider]', dur: 0.8, step: 0 }],
  [1.5, { drag: '.rk-slider:first-child .rk-slider__body', from: 0.3, to2: 0.82, dur: 1.2, press: true }],
  [1.5, { to: null, move: '.rk-slider:first-child .rk-slider__body', atX: 0.82, dur: 1.2 }],
  [3.3, { move: '.rk-slider:last-child [role=slider]:last-of-type', dur: 0.6, step: 1 }],
  [4.0, { drag: '.rk-slider:last-child .rk-slider__body', from: 0.64, to2: 0.45, dur: 1.0, press: true }],
  [4.0, { move: '.rk-slider:last-child .rk-slider__body', atX: 0.45, dur: 1.0 }],
  [5.4, { focus: '.rk-slider:first-child [role=slider]' }],
  [5.6, { key: 'ArrowRight', step: 2 }],
  [6.1, { key: 'ArrowRight' }],
  [6.6, { key: 'ArrowRight' }],
],`,
  },
  {
    id: 'r-date-picker', dur: 8, poster: 3,
    kicker: 'Formulario · RDatePicker', title: 'Una fecha, <span class="caja">sin lío.</span>',
    lead: 'Calendario propio con teclado, límites y botón «Hoy».',
    steps: ['Abre el calendario', 'Muévete con flechas', 'Elige el día'],
    stage: 'align-items: flex-start; padding-top: 60px', app: 'width: 360px',
    js: `
data: () => ({ d: '2026-12-17' }),
template: \`<RDatePicker v-model="s.d" label="Fecha de entrega" hint="Elige un día laborable." />\`,
script: [
  [0.7, { move: '.rk-datepicker__trigger', dur: 0.8 }],
  [1.6, { click: '.rk-datepicker__trigger', step: 0 }],
  [2.6, { key: 'ArrowRight', target: '.rk-datepicker__grid', step: 1 }],
  [3.1, { key: 'ArrowDown', target: '.rk-datepicker__grid' }],
  [3.6, { key: 'ArrowDown', target: '.rk-datepicker__grid' }],
  [4.4, { move: '.rk-datepicker__nav button:last-child', dur: 0.6 }],
  [5.1, { click: '.rk-datepicker__nav button:last-child' }],
  [5.6, { move: () => document.querySelectorAll('.rk-datepicker__day')[25], dur: 0.6, step: 2 }],
  [6.4, { click: () => document.querySelectorAll('.rk-datepicker__day')[25] }],
],`,
  },
  {
    id: 'r-table', dur: 9, poster: 4.2,
    kicker: 'Datos · RTable', title: 'Datos <span class="caja">en orden.</span>',
    lead: 'Ordena por columna, selecciona filas y pinta cada celda con un slot.',
    steps: ['Ordena por salario', 'Al revés', 'Selecciona filas', 'Todas a la vez'],
    app: 'width: 780px',
    js: `
data: () => ({ sort: null, sel: [] }),
setup: () => ({
  cols: [
    { key: 'name', label: 'Nombre', sortable: true },
    { key: 'team', label: 'Equipo', sortable: true },
    { key: 'status', label: 'Estado' },
    { key: 'salary', label: 'Salario', sortable: true, align: 'right' },
  ],
  rows: [
    { id: 1, name: 'Ana López', team: 'Frontend', status: 'Activo', salary: 42000 },
    { id: 2, name: 'Bruno Díaz', team: 'Backend', status: 'Pausa', salary: 46500 },
    { id: 3, name: 'Carla Méndez', team: 'Diseño', status: 'Activo', salary: 39800 },
    { id: 4, name: 'David Ruiz', team: 'DevOps', status: 'Baja', salary: 51000 },
    { id: 5, name: 'Elena Torres', team: 'Producto', status: 'Activo', salary: 55200 },
  ],
  tone: { Activo: 'success', Pausa: 'warning', Baja: 'danger' },
}),
template: \`
  <RTable :columns="cols" :rows="rows" v-model:sort="s.sort" v-model:selected="s.sel" selectable>
    <template #cell-name="{ row }"><span style="display:inline-flex;align-items:center;gap:10px;font-weight:600"><RAvatar :name="row.name" size="sm" />{{ row.name }}</span></template>
    <template #cell-status="{ row }"><RBadge :tone="tone[row.status]" dot>{{ row.status }}</RBadge></template>
    <template #cell-salary="{ row }">{{ row.salary.toLocaleString('es-ES') }} €</template>
  </RTable>\`,
script: [
  [0.7, { move: 'th:last-child .rk-table__sort', dur: 0.9, step: 0 }],
  [1.7, { click: 'th:last-child .rk-table__sort' }],
  [2.6, { click: 'th:last-child .rk-table__sort', step: 1 }],
  [3.5, { move: 'tbody tr:nth-child(2) input[type=checkbox]', dur: 0.7, step: 2 }],
  [4.3, { click: 'tbody tr:nth-child(2) input[type=checkbox]' }],
  [4.8, { move: 'tbody tr:nth-child(4) input[type=checkbox]', dur: 0.5 }],
  [5.4, { click: 'tbody tr:nth-child(4) input[type=checkbox]' }],
  [6.2, { move: 'thead input[type=checkbox]', dur: 0.7, step: 3 }],
  [7.0, { click: 'thead input[type=checkbox]' }],
],`,
  },
  {
    id: 'r-tabs', dur: 7, poster: 2.4,
    kicker: 'Navegación · RTabs', title: 'Cambia <span class="caja">de vista.</span>',
    lead: 'El indicador se desliza y cambia de ancho. Flechas, Inicio y Fin.',
    steps: ['Pulsa Incidencias', 'Pull requests', 'Vuelve con Inicio'],
    app: 'width: 620px',
    js: `
data: () => ({ t: 'code' }),
setup: () => ({ tabs: [
  { value: 'code', label: 'Código', icon: 'file' },
  { value: 'issues', label: 'Incidencias', icon: 'alert-circle', badge: 12 },
  { value: 'prs', label: 'Pull requests', icon: 'git-commit', badge: 3 },
  { value: 'settings', label: 'Ajustes', icon: 'settings' },
] }),
template: \`
  <RTabs v-model="s.t" :tabs="tabs">
    <template #code><p style="color:var(--rk-muted);margin:16px 0 0">src/ · tests/ · package.json</p></template>
    <template #issues><p style="color:var(--rk-muted);margin:16px 0 0">12 abiertas · 3 con etiqueta «bug»</p></template>
    <template #prs><p style="color:var(--rk-muted);margin:16px 0 0">3 esperando revisión</p></template>
    <template #settings><p style="color:var(--rk-muted);margin:16px 0 0">Permisos y ramas protegidas</p></template>
  </RTabs>\`,
script: [
  [0.7, { move: '[role=tab]:nth-of-type(2)', dur: 0.8, step: 0 }],
  [1.6, { click: '[role=tab]:nth-of-type(2)' }],
  [2.4, { move: '[role=tab]:nth-of-type(3)', dur: 0.5, step: 1 }],
  [3.0, { click: '[role=tab]:nth-of-type(3)' }],
  [3.9, { key: 'ArrowRight' }],
  [4.8, { key: 'Home', step: 2 }],
],`,
  },
  {
    id: 'r-menu', dur: 7, poster: 2.6,
    kicker: 'Navegación · RMenu', title: 'Más <span class="caja">acciones.</span>',
    lead: 'Iconos, atajos, grupos y opciones peligrosas. Todo con teclado.',
    steps: ['Abre el menú', 'Recórrelo con flechas', 'Elige una acción'],
    stage: 'align-items: flex-start; padding-top: 90px',
    js: `
data: () => ({ last: '' }),
setup: (s) => ({ items: [
  { heading: 'Proyecto' },
  { label: 'Editar', icon: 'edit', shortcut: '⌘E', onSelect: () => (s.last = 'Editar') },
  { label: 'Duplicar', icon: 'copy', shortcut: '⌘D', onSelect: () => (s.last = 'Duplicar') },
  { label: 'Compartir', icon: 'link', onSelect: () => (s.last = 'Compartir') },
  { separator: true },
  { label: 'Eliminar', icon: 'trash', danger: true, shortcut: '⌫' },
] }),
template: \`
  <div style="display:flex;flex-direction:column;align-items:center;gap:18px">
    <RMenu :items="items"><template #trigger="{ toggle, props }"><RButton v-bind="props" variant="secondary" icon-right="chevron-down" @click="toggle">Acciones</RButton></template></RMenu>
  </div>\`,
script: [
  [0.7, { move: '.rk-btn', dur: 0.8 }],
  [1.6, { click: '.rk-btn', step: 0 }],
  [2.5, { key: 'ArrowDown', target: '[role=menu]', step: 1 }],
  [3.0, { key: 'ArrowDown', target: '[role=menu]' }],
  [3.6, { move: () => document.querySelectorAll('[role=menuitem]')[2], dur: 0.5, step: 2 }],
  [4.4, { move: () => document.querySelectorAll('[role=menuitem]')[1], dur: 0.4 }],
  [5.0, { click: () => document.querySelectorAll('[role=menuitem]')[1] }],
],`,
  },
  {
    id: 'r-command-palette', dur: 9, poster: 3.2,
    kicker: 'Navegación · RCommandPalette', title: '<span class="caja">⌘K</span> y listo.',
    lead: 'Búsqueda aproximada: «nvp» encuentra «Nuevo proyecto». Grupos y atajos.',
    steps: ['Abre con ⌘K', 'Busca a medias', 'Elige con Enter'],
    js: `
data: () => ({ open: false, done: '' }),
setup: (s) => ({ items: [
  { id: 'new', label: 'Nuevo proyecto', group: 'Acciones', icon: 'plus', shortcut: '⌘N', onSelect: () => (s.done = 'Proyecto creado') },
  { id: 'inv', label: 'Invitar al equipo', group: 'Acciones', icon: 'users' },
  { id: 'theme', label: 'Cambiar tema', group: 'Acciones', icon: 'moon' },
  { id: 'btn', label: 'RButton', group: 'Componentes', icon: 'sparkles', description: 'Botón con variantes' },
  { id: 'tbl', label: 'RTable', group: 'Componentes', icon: 'grid', description: 'Tabla ordenable' },
  { id: 'tree', label: 'RTree', group: 'Componentes', icon: 'folder', description: 'Árbol desplegable' },
] }),
template: \`
  <div style="display:flex;flex-direction:column;align-items:center;gap:14px">
    <RButton icon="command" @click="s.open = true">Abrir paleta</RButton>
    <span style="color:var(--rk-muted)">{{ s.done || 'o pulsa ⌘K en cualquier sitio' }}</span>
    <RCommandPalette v-model="s.open" :items="items" placeholder="Busca una acción o componente…" />
  </div>\`,
script: [
  [0.8, { key: 'k', meta: true, target: 'body', label: ['⌘', 'K'], set: (s) => { s.open = true }, step: 0 }],
  [1.9, { type: 'nvp', into: '.rk-cmd__input', dur: 0.8, step: 1 }],
  [3.6, { type: '', into: '.rk-cmd__input', dur: 0.1 }],
  [3.8, { type: 'tabla', into: '.rk-cmd__input', dur: 0.7 }],
  [5.0, { type: 'nvp', into: '.rk-cmd__input', dur: 0.4 }],
  [6.0, { key: 'Enter', target: '.rk-cmd__input', step: 2 }],
],`,
  },
  {
    id: 'r-toast', dur: 8, poster: 4,
    kicker: 'Feedback · RToast', title: 'Avisa <span class="caja">sin cortar.</span>',
    lead: 'Tipos, acciones y promesas que pasan de «cargando» a éxito.',
    steps: ['Un aviso de éxito', 'Uno con acción', 'Una promesa'],
    js: `
setup: (s, RK) => {
  const t = RK.useToast()
  return { t }
},
reset: (RK) => RK.useToast().clear(),
template: \`
  <div style="display:flex;gap:10px">
    <RButton id="ok" icon="check">Guardar</RButton>
    <RButton id="undo" variant="secondary" icon="trash">Borrar</RButton>
    <RButton id="up" variant="outline" icon="cloud-upload">Publicar</RButton>
  </div>
  <RToast position="bottom-right" />\`,
script: [
  [0.7, { move: '#ok', dur: 0.8 }],
  [1.5, { click: '#ok', set: (s, RK) => RK.useToast().success('Cambios guardados', { duration: 0 }), step: 0 }],
  [2.3, { move: '#undo', dur: 0.5 }],
  [2.9, { click: '#undo', set: (s, RK) => RK.useToast().show('3 archivos borrados', { title: 'Papelera', duration: 0, action: { label: 'Deshacer', onClick: () => {} } }), step: 1 }],
  [3.9, { move: '#up', dur: 0.5 }],
  [4.5, { click: '#up', set: (s, RK) => { s.id = RK.useToast().loading('Publicando…', { duration: 0 }) }, step: 2 }],
  [6.0, { set: (s, RK) => RK.useToast().update(s.id, 'Publicado en producción', { variant: 'success', duration: 0 }) }],
],`,
  },
  {
    id: 'r-modal', dur: 8, poster: 2.8,
    kicker: 'Feedback · RModal', title: 'Confirma <span class="caja">con calma.</span>',
    lead: 'El foco entra en el diálogo y vuelve al botón al cerrar. Esc cierra.',
    steps: ['Abre el diálogo', 'Lee y decide', 'Confirma'],
    js: `
data: () => ({ open: false, gone: false }),
template: \`
  <div style="display:flex;flex-direction:column;align-items:center;gap:14px">
    <RButton id="del" variant="danger" icon="trash" @click="s.open = true">Eliminar proyecto</RButton>
    <span style="color:var(--rk-muted)">{{ s.gone ? 'Proyecto eliminado' : 'Proyecto Atlas · 128 archivos' }}</span>
    <RModal v-model="s.open" title="¿Eliminar «Atlas»?" description="Se borrarán 128 archivos. No se puede deshacer." icon="trash" size="sm">
      <template #footer="{ close }"><RButton variant="ghost" @click="close">Cancelar</RButton><RButton id="yes" variant="danger" @click="s.gone = true; close()">Eliminar</RButton></template>
    </RModal>
  </div>\`,
script: [
  [0.7, { move: '#del', dur: 0.8 }],
  [1.5, { click: '#del', step: 0 }],
  [3.0, { move: '.rk-modal__footer .rk-btn--ghost', dur: 0.7, step: 1 }],
  [4.9, { move: '#yes', dur: 0.7, step: 2 }],
  [5.8, { click: '#yes' }],
],`,
  },
  {
    id: 'r-drawer', dur: 8, poster: 3,
    kicker: 'Feedback · RDrawer', title: 'Filtra <span class="caja">al lado.</span>',
    lead: 'Panel lateral o inferior, flotando con esquinas de 22 px.',
    steps: ['Abre los filtros', 'Ajusta', 'Aplica'],
    js: `
data: () => ({ open: false, sort: 'new', stock: true }),
template: \`
  <div style="display:flex;flex-direction:column;align-items:center;gap:14px">
    <RButton id="f" icon="filter" @click="s.open = true">Filtros</RButton>
    <RDrawer v-model="s.open" title="Filtros" description="Ajusta lo que ves en la lista.">
      <div style="display:flex;flex-direction:column;gap:22px">
        <RSegmented v-model="s.sort" block aria-label="Orden" :options="[{ value: 'new', label: 'Nuevos' }, { value: 'price', label: 'Precio' }, { value: 'top', label: 'Top' }]" />
        <RSwitch v-model="s.stock" label="Solo con stock" description="Oculta lo agotado" label-left />
      </div>
      <template #footer="{ close }"><RButton variant="ghost" @click="close">Limpiar</RButton><RButton id="apply" @click="close">Aplicar</RButton></template>
    </RDrawer>
  </div>\`,
script: [
  [0.7, { move: '#f', dur: 0.8 }],
  [1.5, { click: '#f', step: 0 }],
  [2.6, { move: '.rk-drawer [role=radio]:nth-child(3)', dur: 0.7, step: 1 }],
  [3.4, { click: '.rk-drawer [role=radio]:nth-child(3)' }],
  [4.0, { move: '.rk-drawer [role=switch]', dur: 0.6 }],
  [4.7, { click: '.rk-drawer [role=switch]' }],
  [5.4, { move: '#apply', dur: 0.6, step: 2 }],
  [6.2, { click: '#apply' }],
],`,
  },
  {
    id: 'r-pin-input', dur: 7, poster: 3.6,
    kicker: 'Formulario · RPinInput', title: 'Código <span class="caja">de un tirón.</span>',
    lead: 'Avanza solo, ⌫ vuelve atrás y al pegar rellena todas las casillas.',
    steps: ['Escribe el código', 'Corrige con ⌫', 'Completo'],
    js: `
data: () => ({ pin: '', ok: false }),
template: \`<RPinInput v-model="s.pin" :length="6" :groups="[3]" label="Código de verificación" hint="Te lo enviamos por SMS" size="lg" :success="s.ok" @complete="s.ok = true" />\`,
script: [
  [0.7, { move: '.rk-pin__box', dur: 0.8 }],
  [1.4, { click: '.rk-pin__box', step: 0 }],
  [1.7, { set: (s) => { s.pin = '1' } }],
  [2.0, { set: (s) => { s.pin = '12' } }],
  [2.3, { set: (s) => { s.pin = '129' } }],
  [2.6, { set: (s) => { s.pin = '1294' } }],
  [3.2, { key: 'Backspace', step: 1, set: (s) => { s.pin = '129' } }],
  [3.6, { key: 'Backspace', set: (s) => { s.pin = '12' } }],
  [4.1, { set: (s) => { s.pin = '123' } }],
  [4.4, { set: (s) => { s.pin = '1234' } }],
  [4.7, { set: (s) => { s.pin = '12345' } }],
  [5.0, { set: (s) => { s.pin = '123456'; s.ok = true }, step: 2 }],
],`,
  },
  {
    id: 'r-color-picker', dur: 8, poster: 4.4,
    kicker: 'Formulario · RColorPicker', title: 'Tu color, <span class="caja">exacto.</span>',
    lead: 'Área de saturación, tono, hexadecimal y muestras rápidas.',
    steps: ['Elige una muestra', 'Arrastra el tono', 'Ajusta el área'],
    js: `
data: () => ({ c: '#c6f432' }),
template: \`
  <div style="display:flex;gap:36px;align-items:center">
    <RColorPicker v-model="s.c" mode="inline" label="Color de marca" />
    <div :style="{ width: '200px', height: '200px', borderRadius: '36px', background: s.c, display: 'grid', placeItems: 'center', font: '900 72px/1 var(--rk-font-display)', color: '#0e0f13', letterSpacing: '-0.05em', boxShadow: '0 30px 60px rgba(0,0,0,.35)' }">rk</div>
  </div>\`,
script: [
  [0.7, { move: '.rk-color__swatch:nth-child(7)', dur: 0.8, step: 0 }],
  [1.6, { click: '.rk-color__swatch:nth-child(7)' }],
  [2.4, { move: '.rk-color__hue', atX: 0.6, dur: 0.6, step: 1 }],
  [3.1, { drag: '.rk-color__hue', from: 0.6, to2: 0.86, dur: 1.0, press: true }],
  [3.1, { move: '.rk-color__hue', atX: 0.86, dur: 1.0 }],
  [4.6, { move: '.rk-color__area', atX: 0.5, dur: 0.6, step: 2 }],
  [5.3, { drag: '.rk-color__area', from: 0.5, to2: 0.92, dur: 1.0, press: true }],
  [5.3, { move: '.rk-color__area', atX: 0.92, dur: 1.0 }],
],`,
  },
  {
    id: 'r-file-upload', dur: 8, poster: 5,
    kicker: 'Formulario · RFileUpload', title: 'Suelta <span class="caja">y sube.</span>',
    lead: 'Valida tipo, tamaño y cantidad. Miniaturas y progreso por archivo.',
    steps: ['Suelta los archivos', 'Rechaza el que no vale', 'Progreso'],
    app: 'width: 560px',
    js: `
data: () => ({ files: [], progress: {} }),
template: \`<RFileUpload v-model="s.files" :progress="s.progress" accept="image/*,.pdf" :max-size="5000000" label="Adjuntos" />\`,
script: [
  [0.6, { move: '.rk-upload__zone', dur: 1.0, step: 0 }],
  [1.8, { set: () => {
    const z = document.querySelector('.rk-upload__zone')
    const dt = new DataTransfer()
    dt.items.add(new File([new Uint8Array(820000)], 'portada.pdf', { type: 'application/pdf' }))
    dt.items.add(new File([new Uint8Array(1300000)], 'informe-q4.pdf', { type: 'application/pdf' }))
    dt.items.add(new File([new Uint8Array(40000)], 'notas.exe', { type: 'application/x-msdownload' }))
    z.dispatchEvent(new DragEvent('dragenter', { bubbles: true, dataTransfer: dt }))
    z.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dt }))
  }, step: 1 }],
  [3.2, { set: (s) => { s.progress = { 'portada.pdf': 25, 'informe-q4.pdf': 10 } }, step: 2 }],
  [4.0, { set: (s) => { s.progress = { 'portada.pdf': 60, 'informe-q4.pdf': 35 } } }],
  [4.8, { set: (s) => { s.progress = { 'portada.pdf': 100, 'informe-q4.pdf': 70 } } }],
  [5.8, { set: (s) => { s.progress = { 'portada.pdf': 100, 'informe-q4.pdf': 100 } } }],
],`,
  },
  {
    id: 'r-tree', dur: 8, poster: 4.5,
    kicker: 'Datos · RTree', title: 'Todo <span class="caja">en su rama.</span>',
    lead: 'Despliega, selecciona en cascada y filtra. Con líneas guía.',
    steps: ['Despliega', 'Marca una carpeta', 'Mixto al desmarcar'],
    stage: 'align-items: flex-start; padding-top: 50px', app: 'width: 420px',
    js: `
data: () => ({ sel: [], exp: ['p'] }),
setup: () => ({ nodes: [
  { id: 'p', label: 'Proyectos', icon: 'folder', children: [
    { id: 'p-ver', label: 'Ver', icon: 'eye' },
    { id: 'p-edit', label: 'Editar', icon: 'edit' },
    { id: 'p-del', label: 'Borrar', icon: 'trash' },
  ] },
  { id: 't', label: 'Equipo', icon: 'users', children: [
    { id: 't-inv', label: 'Invitar', icon: 'plus' },
    { id: 't-roles', label: 'Cambiar roles', icon: 'shield' },
  ] },
  { id: 'b', label: 'Facturación', icon: 'credit-card' },
] }),
template: \`<div class="rk-panel" style="position:static;padding:8px"><RTree :nodes="nodes" v-model="s.sel" v-model:expanded="s.exp" selection="checkbox" label="Permisos" /></div>\`,
script: [
  [0.7, { move: '[data-id=t] .rk-tree__toggle', dur: 0.8, step: 0 }],
  [1.6, { click: '[data-id=t] .rk-tree__toggle' }],
  [2.4, { move: '[data-id=p] .rk-tree__check', dur: 0.6, step: 1 }],
  [3.1, { click: '[data-id=p] .rk-tree__check' }],
  [3.9, { move: '[data-id=p-del] .rk-tree__check', dur: 0.6, step: 2 }],
  [4.6, { click: '[data-id=p-del] .rk-tree__check' }],
  [5.4, { move: '[data-id=b] .rk-tree__check', dur: 0.6 }],
  [6.1, { click: '[data-id=b] .rk-tree__check' }],
],`,
  },
  {
    id: 'r-stepper', dur: 8, poster: 3.5,
    kicker: 'Navegación · RStepper', title: 'Paso <span class="caja">a paso.</span>',
    lead: 'La línea se rellena al avanzar y los pasos hechos se pueden volver a pulsar.',
    steps: ['Siguiente', 'Siguiente', 'Vuelve atrás'],
    app: 'width: 760px',
    js: `
data: () => ({ step: 0 }),
setup: () => ({ steps: [
  { title: 'Cuenta', description: 'Correo y contraseña' },
  { title: 'Plan', description: 'Elige uno' },
  { title: 'Pago', description: 'Tarjeta' },
  { title: 'Listo' },
] }),
template: \`
  <RStepper v-model="s.step" :steps="steps">
    <template #default="{ step }"><div style="padding:26px 0 6px;color:var(--rk-muted)">Paso {{ s.step + 1 }}: {{ step.title }}</div></template>
  </RStepper>
  <div style="display:flex;justify-content:flex-end;gap:10px"><RButton id="back" variant="ghost" icon="arrow-left" @click="s.step--">Atrás</RButton><RButton id="next" icon-right="arrow-right" @click="s.step++">Siguiente</RButton></div>\`,
script: [
  [0.7, { move: '#next', dur: 0.8 }],
  [1.5, { click: '#next', step: 0 }],
  [2.4, { click: '#next', step: 1 }],
  [3.3, { click: '#next' }],
  [4.3, { move: '.rk-stepper__step:nth-child(2) .rk-stepper__btn', dur: 0.8, step: 2 }],
  [5.2, { click: '.rk-stepper__step:nth-child(2) .rk-stepper__btn' }],
],`,
  },
]

mkdirSync('scenes', { recursive: true })
for (const s of scenes) writeFileSync(`scenes/${s.id}.html`, page(s))
console.log(scenes.map((s) => s.id).join(' '))
