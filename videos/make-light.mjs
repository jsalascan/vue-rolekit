// Genera scenes/hero-reel-light.html a partir de la escena oscura del hero:
// mismo guion, tema claro de la librería y escenario en papel.
import { readFileSync, writeFileSync } from 'node:fs'

const LIGHT_CSS = `
    /* Variante clara (generada por make-light.mjs). */
    body { background: #f4f5ef; color: #0e0f13; }
    .bg-grid { background-image: radial-gradient(circle at 1px 1px, rgb(14 15 19 / 0.12) 1px, transparent 0); }
    .bg-glow { background: radial-gradient(circle, rgb(198 244 50 / 0.35), transparent 65%); }
    .brand__ver { background: #ecede6; color: #575c69; }
    .count { color: #575c69; }
    .count b { color: #0e0f13; }
    .segs i { background: #dfe1d8; }
    .segs i::after { background: #0e0f13; }
    .stage-card { background: #ffffff; border-color: rgb(14 15 19 / 0.08); box-shadow: 0 30px 70px -40px rgb(14 15 19 / 0.35); }
    .stage-card::before { background-image: radial-gradient(circle at 1px 1px, rgb(14 15 19 / 0.08) 1px, transparent 0); }
    .t__kicker { color: #575c69; }
    .keycap { background: #ffffff; color: #0e0f13; border-color: rgb(14 15 19 / 0.14); box-shadow: 0 12px 30px rgb(14 15 19 / 0.18); }
    body > .rk-cmd-overlay { background: rgb(244 245 239 / 0.55) !important; }
  </style>`

let s = readFileSync('scenes/hero-reel.html', 'utf8')
s = s.replace('data-theme="dark"', 'data-theme="light"')
s = s.replace('</style>', LIGHT_CSS)
s = s.replace('rkScene({\n', "rkScene({\n      theme: 'light',\n")
writeFileSync('scenes/hero-reel-light.html', s)
console.log('scenes/hero-reel-light.html')
