// Resaltado mínimo para los ejemplos (plantillas Vue y TypeScript). Sin
// dependencias: una sola expresión regular reparte el texto en piezas.
const TOKEN =
  /(<!--[\s\S]*?-->|\/\/[^\n]*)|('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`)|(<\/?)([A-Za-z][\w.-]*)|([:@#]?[\w.-]+:?[\w.-]*)(?==)|\b(import|from|export|default|const|let|function|return|async|await|new|type|interface|if|else|true|false|null|undefined)\b|\b(\d+(?:\.\d+)?)\b/g

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function highlight(code: string): string {
  let out = ''
  let last = 0
  for (const m of code.matchAll(TOKEN)) {
    out += esc(code.slice(last, m.index))
    const [all, comment, str, open, tag, attr, kw, num] = m
    if (comment) out += `<span class="tk-c">${esc(comment)}</span>`
    else if (str) out += `<span class="tk-s">${esc(str)}</span>`
    else if (open) out += `<span class="tk-p">${esc(open)}</span><span class="tk-t">${esc(tag)}</span>`
    else if (attr) out += `<span class="tk-a">${esc(attr)}</span>`
    else if (kw) out += `<span class="tk-k">${esc(kw)}</span>`
    else if (num) out += `<span class="tk-n">${esc(num)}</span>`
    else out += esc(all)
    last = m.index! + all.length
  }
  return out + esc(code.slice(last))
}
