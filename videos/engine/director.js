/*
 * Director de escenas de vue-rolekit para HyperFrames.
 *
 * Cada vídeo monta componentes reales (el build UMD de la librería) y los maneja
 * con un guion de acciones con hora: mover el cursor, pulsar, teclear, escribir.
 * HyperFrames pide cada fotograma con el evento `hf-seek`; el director ejecuta
 * en orden las acciones cuya hora ya pasó y espera a que Vue pinte antes de
 * dejar capturar. Si un seek va hacia atrás, desmonta la app y repite el guion
 * desde cero, así el resultado depende solo del tiempo del vídeo.
 */
;(function () {
  const { createApp, reactive, nextTick } = Vue
  const RK = window.VueRolekit

  const easeOut = (x) => 1 - Math.pow(1 - x, 3)
  const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
  const clamp = (x) => Math.max(0, Math.min(1, x))
  // Solo microtareas: el render corre con tiempo virtual y un setTimeout no volvería.
  const settle = () => nextTick().then(() => Promise.resolve()).then(nextTick)

  const KEY_LABEL = {
    ArrowDown: '↓', ArrowUp: '↑', ArrowLeft: '←', ArrowRight: '→', Enter: '↵ Enter',
    Escape: 'Esc', Tab: 'Tab', ' ': 'Espacio', Home: 'Inicio', End: 'Fin', Backspace: '⌫',
  }

  function center(el) {
    const r = el.getBoundingClientRect()
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
  }

  function q(sel) {
    if (!sel) return document.activeElement || document.body
    if (typeof sel === 'function') {
      const el = sel()
      if (!el) throw new Error(`director: no encuentro ${sel}`)
      return el
    }
    if (typeof sel !== 'string') return sel
    const el = document.querySelector(sel)
    if (!el) throw new Error(`director: no encuentro ${sel}`)
    return el
  }

  function pointer(type, el, at, extra = {}) {
    const p = at || center(el)
    const init = { bubbles: true, cancelable: true, composed: true, clientX: p.x, clientY: p.y, button: 0, pointerId: 1, pointerType: 'mouse', isPrimary: true, ...extra }
    const Ctor = type.startsWith('pointer') ? PointerEvent : MouseEvent
    el.dispatchEvent(new Ctor(type, init))
  }

  function clickEl(el, at) {
    pointer('pointerover', el, at)
    pointer('pointerenter', el, at)
    pointer('mouseenter', el, at)
    pointer('pointerdown', el, at, { buttons: 1 })
    pointer('mousedown', el, at, { buttons: 1 })
    const focusable = el.closest('button, a, input, textarea, select, [tabindex]')
    if (focusable && typeof focusable.focus === 'function') focusable.focus({ preventScroll: true })
    pointer('pointerup', el, at)
    pointer('mouseup', el, at)
    pointer('click', el, at)
  }

  function keyEl(key, opts = {}) {
    const target = opts.target ? q(opts.target) : document.activeElement || document.body
    const init = { key, code: opts.code, bubbles: true, cancelable: true, ctrlKey: !!opts.ctrl, metaKey: !!opts.meta, shiftKey: !!opts.shift }
    target.dispatchEvent(new KeyboardEvent('keydown', init))
    target.dispatchEvent(new KeyboardEvent('keyup', init))
  }

  function setValue(el, value) {
    const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, value)
    el.dispatchEvent(new Event('input', { bubbles: true }))
  }

  window.rkScene = function rkScene(scene) {
    document.documentElement.dataset.theme = scene.theme || 'dark'
    const script = scene.script
      .map(([at, action], i) => ({ at, i, ...action }))
      .sort((a, b) => a.at - b.at || a.i - b.i)
    const duration = Number(document.getElementById('root').dataset.duration)

    const cursor = document.querySelector('.cursor')
    const ring = document.querySelector('.cursor__ring')
    const keys = document.querySelector('.keys')
    const steps = [...document.querySelectorAll('.step')]
    const bar = document.querySelector('.progress i')
    const home = scene.cursorStart || { x: 1770, y: 990 } // en píxeles del vídeo

    let app = null
    let state = null
    let done = 0 // acciones del guion ya ejecutadas
    let lastT = -1
    let points = new Map() // destino medido de cada movimiento, por índice

    function mount() {
      if (app) app.unmount()
      document.querySelectorAll('body > .rk-toasts, body > [data-rk-teleport]').forEach((n) => n.remove())
      state = reactive(scene.data ? scene.data() : {})
      app = createApp({
        components: RK,
        setup() {
          const extra = scene.setup ? scene.setup(state, RK) : {}
          return { s: state, ...extra }
        },
        template: scene.template,
      })
      app.mount('#app')
      done = 0
      points = new Map()
      if (scene.reset) scene.reset(RK)
    }

    function measure(a) {
      if (!points.has(a.i)) {
        let p
        if (a.to) p = a.to
        else {
          const el = q(a.move)
          const c = center(el)
          p = { x: c.x + (a.dx || 0), y: c.y + (a.dy || 0) }
          if (a.atX != null) {
            const r = el.getBoundingClientRect()
            p.x = r.left + r.width * a.atX
          }
        }
        points.set(a.i, p)
      }
      return points.get(a.i)
    }

    // Posición del cursor a la hora t: interpola entre destinos medidos.
    function cursorAt(t) {
      let from = home
      for (const a of script) {
        if (!(a.move || a.to) || a.at > t || !points.has(a.i)) continue
        const to = points.get(a.i)
        const d = a.dur ?? 0.6
        const p = easeInOut(clamp((t - a.at) / d))
        from = { x: from.x + (to.x - from.x) * p, y: from.y + (to.y - from.y) * p }
      }
      return from
    }

    function paintOverlay(t) {
      const p = { ...cursorAt(t) }
      let press = 0
      let ringP = -1
      for (const a of script) {
        if (!(a.click || a.press) || a.at > t) continue
        const dt = t - a.at
        if (dt < 0.18) press = Math.sin((dt / 0.18) * Math.PI)
        if (dt < 0.5) ringP = dt / 0.5
      }
      // Las medidas vienen en píxeles del vídeo; el cursor vive dentro del lienzo con zoom.
      const Z = document.querySelector('.frame').getBoundingClientRect().width / (scene.base || 1280) || 1
      p.x /= Z
      p.y /= Z
      const hidden = scene.hideCursor && scene.hideCursor(t)
      cursor.style.opacity = hidden ? '0' : '1'
      cursor.style.transform = `translate(${p.x - 4}px, ${p.y - 3}px) scale(${1 - 0.14 * press})`
      if (ringP >= 0) {
        ring.style.opacity = String(1 - ringP)
        ring.style.transform = `scale(${0.4 + ringP * 1.4})`
      } else ring.style.opacity = '0'

      // Teclas pulsadas: visibles 0,9 s con entrada rápida.
      const active = script.filter((a) => a.key && t >= a.at && t < a.at + 0.9)
      const last = active[active.length - 1]
      if (last) {
        const label = last.label || [last.ctrl && 'Ctrl', last.meta && '⌘', last.shift && '⇧', KEY_LABEL[last.key] || last.key.toUpperCase()].filter(Boolean)
        const parts = Array.isArray(label) ? label : [label]
        const html = parts.map((k) => `<span class="keycap">${k}</span>`).join('')
        if (keys.innerHTML !== html) keys.innerHTML = html
        const k = clamp((t - last.at) / 0.12)
        const out = clamp((last.at + 0.9 - t) / 0.15)
        keys.style.opacity = String(Math.min(k, out))
        keys.style.transform = `translateX(-50%) translateY(${(1 - easeOut(k)) * 10}px)`
      } else keys.style.opacity = '0'

      // Pasos de la columna izquierda.
      let cur = -1
      for (const a of script) if (a.step != null && a.at <= t) cur = a.step
      steps.forEach((el, i) => {
        el.classList.toggle('is-on', i === cur)
        el.classList.toggle('is-done', i < cur)
      })
      bar.style.transform = `scaleX(${clamp(t / duration)})`
    }

    async function run(a, t) {
      if (a.move || a.to) measure(a)
      if (a.click) clickEl(q(a.click), a.clickAt)
      if (a.hover) {
        const el = q(a.hover)
        pointer('pointerenter', el)
        pointer('mouseenter', el)
        el.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
      }
      if (a.focus) q(a.focus).focus({ preventScroll: true })
      if (a.key) keyEl(a.key, a)
      if (a.set) a.set(state, RK)
      if (a.drag) {
        const el = q(a.drag)
        const r = el.getBoundingClientRect()
        const at = { x: r.left + r.width * a.from, y: r.top + r.height / 2 }
        pointer('pointerdown', el, at, { buttons: 1 })
      }
      await settle()
    }

    // Acciones con duración: escribir texto y arrastrar.
    function continuous(t) {
      for (const a of script) {
        if (a.at > t) continue
        const p = clamp((t - a.at) / (a.dur ?? 0.8))
        // Lo ya terminado no se vuelve a tocar: su elemento puede haberse desmontado.
        if (a.type != null && !a._done) {
          const el = q(a.into)
          const text = a.type.slice(0, Math.round(a.type.length * p))
          if (el.value !== text && (p < 1 || !a._done)) setValue(el, text)
          if (p >= 1) a._done = true
        }
        if (a.drag && !a._done) {
          const el = q(a.drag)
          const r = el.getBoundingClientRect()
          const x = r.left + r.width * (a.from + (a.to2 - a.from) * easeInOut(p))
          const target = a.thumb ? q(a.thumb) : el
          const init = { clientX: x, clientY: r.top + r.height / 2, buttons: 1, pointerId: 1, bubbles: true }
          target.dispatchEvent(new PointerEvent('pointermove', init))
          window.dispatchEvent(new PointerEvent('pointermove', init))
          if (p >= 1) {
            target.dispatchEvent(new PointerEvent('pointerup', init))
            window.dispatchEvent(new PointerEvent('pointerup', init))
            a._done = true
          }
        }
      }
    }

    let chain = Promise.resolve()
    async function advance(t) {
      if (t < lastT - 1e-6) {
        for (const a of script) delete a._done
        mount()
        await settle()
      }
      lastT = t
      while (done < script.length && script[done].at <= t) {
        await run(script[done], t)
        done++
      }
      continuous(t)
      await settle()
      paintOverlay(t)
    }

    mount()
    window.addEventListener('hf-seek', (e) => {
      chain = chain.then(() => advance(e.detail.time)).catch((err) => console.error(err))
      e.detail.waitUntil(chain)
    })

    const tl = gsap.timeline({ paused: true })
    if (document.querySelector('.side')) tl.from('.side > *', { opacity: 0, y: 14, duration: 0.5, stagger: 0.06, ease: 'power3.out' }, 0)
    if (!scene.noIntro) tl.from('.stage-card', { opacity: 0, y: 24, scale: 0.98, duration: 0.6, ease: 'power3.out' }, 0.1)
    // Animaciones propias de la escena (títulos, contadores…), en tiempo del vídeo.
    if (scene.timeline) scene.timeline(tl, gsap)
    tl.to({}, { duration })
    window.__timelines = window.__timelines || {}
    window.__timelines.main = tl
    window.__hf = window.__hf || {}
    window.__hf.buildReady = window.__hf.buildReady || {}
    window.__hf.buildReady.fonts = document.fonts.ready
  }
})()
