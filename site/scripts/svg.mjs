// Помощники для векторных иллюстраций и макеты окон (терминал, чат, файл, окно программы).
export const C = {
  ink: '#1f2430', sub: '#5b6478', bg: '#f3f5fb', card: '#ffffff', line: '#d5dbe8',
  accent: '#5b5bd6', accentSoft: '#e8e8fb', warm: '#ff7a45', warmSoft: '#ffe9df',
  ok: '#1f9d55', okSoft: '#dff5e8', bad: '#d6455d', badSoft: '#fde4e8',
  term: '#14161c', termBar: '#262a35', termText: '#e6e9f2', termDim: '#7d869c', termPrompt: '#7ee787', termErr: '#ff7b72',
}
export const UI = `-apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Roboto, Arial, sans-serif`
export const MONO = `ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace`

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
export const trunc = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s)

export function wrap(text, max) {
  const out = []
  for (const para of String(text).split('\n')) {
    if (!para.trim()) { out.push(''); continue }
    let line = ''
    for (const w of para.split(/\s+/)) {
      let word = w
      while (word.length > max) {
        if (line) { out.push(line); line = '' }
        out.push(word.slice(0, max)); word = word.slice(max)
      }
      if ((line + ' ' + word).trim().length > max) { out.push(line); line = word } else line = line ? line + ' ' + word : word
    }
    out.push(line)
  }
  return out
}

export const svg = (w, h, inner, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(title)}">` +
  `<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${C.accent}"/></marker>` +
  `<marker id="arw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="${C.warm}"/></marker></defs>` +
  `<rect width="${w}" height="${h}" rx="14" fill="${C.bg}"/>${inner}</svg>`

export const t = (x, y, s, o = {}) =>
  `<text xml:space="preserve" x="${x}" y="${y}" font-family="${o.mono ? MONO : UI}" font-size="${o.size || 14}" font-weight="${o.weight || 400}" fill="${o.fill || C.ink}" text-anchor="${o.anchor || 'start'}">${esc(s)}</text>`

export const tl = (x, y, lines, o = {}, lh = 20) => lines.map((l, i) => t(x, y + i * lh, l, o)).join('')

export const box = (x, y, w, h, o = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 10}" fill="${o.fill || C.card}" stroke="${o.stroke || C.line}" stroke-width="${o.sw || 1.2}"/>`

export const chip = (x, y, w, h, label, o = {}) =>
  box(x, y, w, h, { r: o.r ?? h / 2, fill: o.fill || C.accentSoft, stroke: o.stroke || C.accent }) +
  t(x + w / 2, y + h / 2 + 5, label, { anchor: 'middle', size: o.size || 14, weight: 600, fill: o.color || C.accent, mono: o.mono })

export const arrow = (x1, y1, x2, y2, o = {}) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.warm ? C.warm : C.accent}" stroke-width="2.2" marker-end="url(#${o.warm ? 'arw' : 'ar'})"${o.dash ? ' stroke-dasharray="6 5"' : ''}/>`

export const keycap = (x, y, label, o = {}) => {
  const w = Math.max(34, 18 + label.length * 9)
  return box(x, y, w, 30, { r: 7, fill: o.fill || '#fff', stroke: o.stroke || '#9aa3b8', sw: 1.6 }) +
    t(x + w / 2, y + 20, label, { anchor: 'middle', size: 14, weight: 700, fill: o.color || C.ink })
}
export const keycapW = (label) => Math.max(34, 18 + label.length * 9)

export const numDot = (x, y, n, fill = C.accent) =>
  `<circle cx="${x}" cy="${y}" r="13" fill="${fill}"/>` + t(x, y + 5, String(n), { anchor: 'middle', size: 14, weight: 700, fill: '#fff' })

export function windowFrame(x, y, w, h, title, dark) {
  const bar = dark ? C.termBar : '#e9ecf4'
  return box(x, y, w, h, { r: 10, fill: dark ? C.term : '#ffffff', stroke: dark ? '#0b0c10' : '#c3cadb' }) +
    `<path d="M${x} ${y + 34} V${y + 10} a10 10 0 0 1 10 -10 H${x + w - 10} a10 10 0 0 1 10 10 V${y + 34} Z" fill="${bar}"/>` +
    `<circle cx="${x + 18}" cy="${y + 17}" r="6" fill="#ff5f57"/><circle cx="${x + 38}" cy="${y + 17}" r="6" fill="#febc2e"/><circle cx="${x + 58}" cy="${y + 17}" r="6" fill="#28c840"/>` +
    t(x + w / 2, y + 22, title, { anchor: 'middle', size: 13, fill: dark ? C.termDim : C.sub })
}

// ---------- Макет терминала ----------
// wins: [{ title, prompt, lines: [{k:'cmd'|'cmt'|'out'|'err', t}] }]
export function terminalMock(wins, title = 'Терминал') {
  const W = 900
  let y = 16
  let body = ''
  for (const win of wins) {
    const lines = win.lines.slice(0, 9)
    const h = 34 + 24 + lines.length * 23 + 58
    body += windowFrame(24, y, 852, h, win.title, true)
    let ly = y + 34 + 30
    let cont = false
    for (const l of lines) {
      if (l.k === 'cmd') {
        const p = cont ? '' : win.prompt
        if (p) body += t(46, ly, p, { mono: true, size: 14, fill: C.termPrompt })
        const x0 = 46 + (p ? p.length * 8.4 + 8 : 24)
        body += t(x0, ly, trunc(l.t, 104 - (p ? p.length : 3)), { mono: true, size: 14, fill: C.termText })
        cont = /\\\s*$/.test(l.t)
      } else {
        cont = false
        body += t(46, ly, trunc(l.t, 104), { mono: true, size: 14, fill: l.k === 'cmt' ? C.termDim : l.k === 'err' ? C.termErr : C.termText })
      }
      ly += 23
    }
    const by = y + h - 44
    body += t(46, by + 21, 'Вставьте команду и нажмите', { size: 14, fill: C.termDim })
    body += keycap(46 + 215, by, 'Enter ↵', { fill: C.warm, stroke: C.warm, color: '#fff' })
    body += t(46 + 215 + keycapW('Enter ↵') + 12, by + 21, '— компьютер выполнит её', { size: 14, fill: C.termDim })
    y += h + 16
  }
  return svg(W, y, body, title)
}

// ---------- Макет чата агента ----------
export function chatMock(promptText, title = 'Чат агента Grok Build') {
  const W = 900
  const lines = wrap(promptText, 98)
  const shown = lines.slice(0, 9)
  if (lines.length > 9) shown[8] = trunc(shown[8], 90) + ' …'
  const inH = 26 + shown.length * 21 + 62
  const H = 34 + 24 + 36 + 26 + inH + 70
  let b = windowFrame(24, 16, 852, H - 32, title, false)
  const y0 = 16 + 34 + 22
  // режимы
  b += t(46, y0 + 5, '1', { weight: 700, fill: C.warm })
  b += chip(64, y0 - 14, 78, 28, 'Agent', { fill: C.accent, stroke: C.accent, color: '#fff' })
  b += chip(150, y0 - 14, 64, 28, 'Plan', { fill: '#f1f2f7', stroke: C.line, color: C.sub })
  b += chip(222, y0 - 14, 56, 28, 'Ask', { fill: '#f1f2f7', stroke: C.line, color: C.sub })
  b += t(296, y0 + 5, 'выберите режим (для сложного начните с Plan)', { size: 13, fill: C.sub })
  // поле ввода
  const iy = y0 + 28
  b += box(46, iy, 808, inH - 8, { r: 12, fill: '#fafbff', stroke: C.accent, sw: 1.8 })
  b += numDot(70, iy - 4, 2, C.warm)
  shown.forEach((ln, i) => {
    const parts = ln.split(/(@[\w./\-]+)/g)
    let tx = ''
    parts.forEach((p) => {
      if (!p) return
      tx += `<tspan fill="${p.startsWith('@') ? C.accent : C.ink}" font-weight="${p.startsWith('@') ? 700 : 400}">${esc(p)}</tspan>`
    })
    b += `<text x="64" y="${iy + 28 + i * 21}" font-family="${UI}" font-size="14" xml:space="preserve">${tx}</text>`
  })
  const by = iy + inH - 8 - 40
  b += t(64, by + 20, 'Вставьте промпт и нажмите', { size: 13, fill: C.sub })
  b += keycap(64 + 190, by, 'Enter ↵', { fill: C.warm, stroke: C.warm, color: '#fff' })
  b += `<circle cx="826" cy="${by + 14}" r="16" fill="${C.accent}"/><path d="M826 ${by + 22} V${by + 7} M819 ${by + 14} L826 ${by + 7} L833 ${by + 14}" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
  b += numDot(790, by - 8, 3, C.warm)
  // ответ
  const ay = iy + inH + 6
  b += box(46, ay, 808, 44, { r: 12, fill: C.okSoft, stroke: C.ok })
  b += t(66, ay + 27, 'Агент ответит или внесёт изменения. Обязательно проверьте результат по пункту «Как проверить».', { size: 14, fill: '#14532d' })
  return svg(W, H, b, title)
}

// ---------- Макет файла в редакторе ----------
export function fileMock(name, text, hint) {
  const W = 900
  const all = text.split('\n')
  const lines = all.slice(0, 12)
  const h = 34 + 34 + lines.length * 21 + 62
  let b = windowFrame(24, 16, 852, h, 'Grok Build — редактор', false)
  b += box(24, 16 + 34, 852, 32, { r: 0, fill: '#f6f7fb', stroke: C.line })
  b += box(40, 16 + 34 + 4, Math.max(120, 28 + name.length * 8), 28, { r: 6, fill: '#fff', stroke: C.accent })
  b += t(54, 16 + 34 + 23, name, { size: 13, weight: 600, fill: C.accent })
  lines.forEach((ln, i) => {
    const y = 16 + 34 + 34 + 24 + i * 21
    const isC = /^\s*(#|\/\/|--)/.test(ln)
    b += t(66, y, String(i + 1), { mono: true, size: 13, fill: '#a3abbd', anchor: 'end' })
    b += t(82, y, trunc(ln, 100), { mono: true, size: 13, fill: isC ? '#7b8499' : C.ink })
  })
  if (all.length > 12) b += t(82, 16 + 34 + 34 + 24 + 12 * 21, '…', { mono: true, size: 13, fill: '#a3abbd' })
  const fy = 16 + h - 38
  b += t(46, fy + 21, hint || 'Вставьте или впишите текст и сохраните файл:', { size: 14, fill: C.sub })
  const hx = 46 + (hint ? hint.length : 45) * 7.2
  b += keycap(hx, fy, 'Cmd + S', {}) + t(hx + keycapW('Cmd + S') + 8, fy + 21, 'или', { size: 14, fill: C.sub }) + keycap(hx + keycapW('Cmd + S') + 42, fy, 'Ctrl + S', {})
  return svg(W, h + 32, b, `Файл ${name}`)
}

// ---------- Макет окна программы или сайта ----------
export function uiMock(rows, title = 'Окно программы или сайт') {
  const W = 900
  const items = rows.filter((r) => r.trim()).slice(0, 8)
  const h = 34 + 36 + items.length * 40 + 54
  let b = windowFrame(24, 16, 852, h, title, false)
  b += box(40, 16 + 34 + 8, 820, 26, { r: 13, fill: '#f1f2f7', stroke: C.line })
  b += t(56, 16 + 34 + 26, 'Адрес или меню программы', { size: 12, fill: C.sub })
  items.forEach((raw, i) => {
    const y = 16 + 34 + 48 + i * 40
    const txt = raw.replace(/^\s*\d+[.)]\s*/, '').replace(/^[-*]\s*/, '')
    b += numDot(60, y + 12, i + 1)
    if (txt.includes('→')) {
      let x = 90
      txt.split('→').map((s) => s.trim()).filter(Boolean).forEach((seg, k, arr) => {
        const w = Math.min(300, 22 + seg.length * 8)
        b += chip(x, y - 2, w, 28, trunc(seg, 34), { size: 13 })
        x += w
        if (k < arr.length - 1) { b += arrow(x + 4, y + 12, x + 26, y + 12); x += 32 }
      })
    } else {
      b += t(90, y + 17, trunc(txt, 92), { size: 14 })
    }
  })
  const by = 16 + h - 40
  b += t(46, by + 18, 'Выполняйте пункты по порядку сверху вниз.', { size: 14, fill: C.sub })
  return svg(W, h + 32, b, title)
}

// ---------- Карточка шага ----------
export function bannerSvg({ label, i, total, title, chips }) {
  const W = 900, H = 230
  let b = box(0, 0, W, H, { r: 14, fill: C.card, stroke: C.line })
  b += `<circle cx="78" cy="84" r="46" fill="${C.accent}"/>` + t(78, 98, String(i), { anchor: 'middle', size: 40, weight: 800, fill: '#fff' })
  b += t(150, 46, `${label} · шаг ${i} из ${total}`, { size: 14, fill: C.sub, weight: 600 })
  const tl2 = wrap(title, 44).slice(0, 2)
  b += tl(150, 84, tl2, { size: 26, weight: 800 }, 32)
  // три действия
  const cw = 250, gap = 34, x0 = 40, y0 = 128
  chips.forEach((c, k) => {
    const x = x0 + k * (cw + gap)
    b += box(x, y0, cw, 52, { r: 12, fill: C.accentSoft, stroke: C.accent })
    b += numDot(x + 26, y0 + 26, k + 1, C.accent)
    b += tl(x + 48, y0 + (c.length > 24 ? 22 : 31), wrap(c, 24).slice(0, 2), { size: 14, weight: 600, fill: C.ink }, 18)
    if (k < 2) b += arrow(x + cw + 4, y0 + 26, x + cw + gap - 4, y0 + 26)
  })
  // прогресс
  const pw = W - 80
  b += box(40, 204, pw, 8, { r: 4, fill: '#e6e9f3', stroke: '#e6e9f3', sw: 0 })
  b += box(40, 204, Math.max(14, (pw * i) / total), 8, { r: 4, fill: C.ok, stroke: C.ok, sw: 0 })
  return svg(W, H, b, title)
}

// ---------- Универсальный макет экрана (сайт, установщик, окно Grok Build) ----------
// cfg: { title, url?, sidebar?: ['текст' | '*выделенный'], blocks: [...], legend?: [...], note? }
// block: {type:'heading'|'text'|'button'|'input'|'row'|'drag'|'progress'|'check'|'space', ..., hl?:true}
// Выделенные (hl) блоки автоматически получают номера 1, 2, 3 ... по порядку (адресная строка идёт первой, если urlHl).
export function screenMock(cfg) {
  const W = 900
  const { title = '', url, urlHl, sidebar = [], blocks = [], legend = [], note } = cfg
  const sbw = sidebar.length ? 190 : 0
  const mainX = 24 + sbw
  const mainW = 852 - sbw
  const bx = mainX + 30
  const bw = mainW - 60
  let b = ''
  let n = 0
  const top = 16 + 34
  let y = top + 14
  let body = ''
  if (url) {
    body += box(40, top + 8, 820, 30, { r: 15, fill: '#f1f2f7', stroke: urlHl ? C.warm : C.line, sw: urlHl ? 2.6 : 1.2 })
    body += t(62, top + 28, url, { size: 14, fill: C.ink })
    if (urlHl) { n++; body += numDot(30, top + 23, n, C.warm) }
    y = top + 56
  }
  const startY = y
  y += 8
  const hlBox = (x0, y0, w0, h0, r = 10) => `<rect x="${x0 - 4}" y="${y0 - 4}" width="${w0 + 8}" height="${h0 + 8}" rx="${r + 3}" fill="none" stroke="${C.warm}" stroke-width="3"/>`
  const dot = (yc) => { n++; return numDot(mainX + 14, yc, n, C.warm) }
  for (const bl of blocks) {
    const hl = !!bl.hl
    if (bl.type === 'space') { y += bl.h || 14; continue }
    if (bl.type === 'heading') {
      body += t(bx, y + 28, bl.text, { size: 22, weight: 800 })
      if (bl.hl) body += dot(y + 21)
      y += 46
    } else if (bl.type === 'text') {
      const lines = wrap(bl.text, Math.floor(bw / 7.4))
      body += tl(bx, y + 16, lines, { size: 14, fill: bl.dim === false ? C.ink : C.sub }, 22)
      if (hl) body += hlBox(bx, y - 2, bw, lines.length * 22 + 2, 8) + dot(y + 10)
      y += lines.length * 22 + 12
    } else if (bl.type === 'button') {
      const w = Math.min(bw, Math.max(170, 44 + bl.label.length * 8.6))
      const fill = bl.ghost ? '#fff' : (hl ? C.accent : C.accent)
      body += box(bx, y, w, 42, { r: 10, fill, stroke: bl.ghost ? C.line : C.accent, sw: 1.6 })
      body += t(bx + w / 2, y + 27, bl.label, { anchor: 'middle', size: 15, weight: 700, fill: bl.ghost ? C.ink : '#fff' })
      if (hl) body += hlBox(bx, y, w, 42) + dot(y + 21)
      if (bl.after) body += t(bx + w + 16, y + 26, bl.after, { size: 13.5, fill: C.sub })
      y += 56
    } else if (bl.type === 'input') {
      if (bl.label) { body += t(bx, y + 12, bl.label, { size: 13, weight: 600, fill: C.sub }); y += 20 }
      body += box(bx, y, bw, 42, { r: 8, fill: '#fff', stroke: hl ? C.warm : C.line, sw: hl ? 2.6 : 1.4 })
      body += t(bx + 14, y + 27, trunc(bl.value || '', Math.floor(bw / 8.4)), { size: 14.5, fill: bl.value ? C.ink : '#a3abbd', mono: bl.mono })
      if (hl) body += dot(y + 21)
      y += 56
    } else if (bl.type === 'row') {
      const h = bl.sub ? 56 : 44
      body += box(bx, y, bw, h, { r: 10, fill: bl.hl ? '#fff7f1' : '#fff', stroke: hl ? C.warm : C.line, sw: hl ? 2.6 : 1.2 })
      body += t(bx + 16, y + (bl.sub ? 24 : 28), trunc(bl.label, Math.floor((bw - 190) / 8.6)), { size: 15, weight: 700 })
      if (bl.sub) body += t(bx + 16, y + 44, trunc(bl.sub, Math.floor((bw - 190) / 7)), { size: 12.5, fill: C.sub })
      if (bl.btn) {
        const bww = 36 + bl.btn.length * 8
        body += box(bx + bw - bww - 14, y + h / 2 - 16, bww, 32, { r: 8, fill: hl ? C.warm : C.accent, stroke: hl ? C.warm : C.accent })
        body += t(bx + bw - bww / 2 - 14, y + h / 2 + 5, bl.btn, { anchor: 'middle', size: 13.5, weight: 700, fill: '#fff' })
      }
      if (hl) body += dot(y + h / 2)
      y += h + 10
    } else if (bl.type === 'drag') {
      const cy = y + 62
      body += box(bx + 40, cy - 46, 130, 92, { r: 18, fill: C.accentSoft, stroke: C.accent, sw: 1.6 })
      body += t(bx + 105, cy + 4, bl.from || 'Grok Build', { anchor: 'middle', size: 18, weight: 800, fill: C.accent })
      body += arrow(bx + 190, cy, bx + 300, cy, { warm: true })
      body += t(bx + 245, cy - 12, 'перетащите', { anchor: 'middle', size: 13, fill: C.warm, weight: 700 })
      body += box(bx + 330, cy - 46, 170, 92, { r: 14, fill: '#e6f0ff', stroke: '#7aa7f7', sw: 1.6 })
      body += t(bx + 415, cy + 4, bl.to || 'Applications', { anchor: 'middle', size: 17, weight: 800, fill: '#2f5fb8' })
      if (hl) body += dot(cy)
      y += 130
    } else if (bl.type === 'progress') {
      const p = bl.pct ?? 60
      body += t(bx, y + 14, bl.label || 'Установка…', { size: 13.5, fill: C.sub })
      body += box(bx, y + 22, bw, 12, { r: 6, fill: '#e6e9f3', stroke: '#e6e9f3', sw: 0 })
      body += box(bx, y + 22, (bw * p) / 100, 12, { r: 6, fill: C.ok, stroke: C.ok, sw: 0 })
      y += 46
    } else if (bl.type === 'check') {
      body += box(bx, y + 2, 20, 20, { r: 5, fill: bl.on ? C.accent : '#fff', stroke: bl.on ? C.accent : '#9aa3b8', sw: 1.6 })
      if (bl.on) body += `<path d="M${bx + 4} ${y + 13} l5 5 l8 -10" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
      body += t(bx + 32, y + 18, bl.label, { size: 14.5 })
      if (hl) body += hlBox(bx - 2, y, bw, 24, 6) + dot(y + 12)
      y += 34
    }
  }
  let mainBottom = y + 10
  // боковая панель
  let sb = ''
  if (sidebar.length) {
    const sbTop = url ? top + 52 : top
    const sbBottom = Math.max(mainBottom, sbTop + 28 + sidebar.length * 38)
    sb += `<rect x="25" y="${sbTop}" width="${sbw - 1}" height="${sbBottom - sbTop}" fill="#f6f7fb"/>`
    sb += `<line x1="${24 + sbw}" y1="${sbTop}" x2="${24 + sbw}" y2="${sbBottom}" stroke="${C.line}"/>`
    sidebar.forEach((s, i) => {
      const hl = s.startsWith('*')
      const label = hl ? s.slice(1) : s
      const yy = sbTop + 14 + i * 38
      if (hl) sb += box(34, yy, sbw - 20, 32, { r: 8, fill: '#fff7f1', stroke: C.warm, sw: 2.4 })
      sb += t(46, yy + 21, trunc(label, 22), { size: 14, weight: hl ? 700 : 500, fill: hl ? C.ink : C.sub })
    })
    mainBottom = sbBottom
  }
  // легенда
  let ly = mainBottom
  let leg = ''
  if (legend.length || note) {
    leg += `<line x1="24" y1="${ly}" x2="876" y2="${ly}" stroke="${C.line}"/>`
    ly += 12
    legend.forEach((l, i) => {
      leg += numDot(48, ly + 14, i + 1, C.warm) + t(72, ly + 19, l, { size: 14.5, weight: 500 })
      ly += 34
    })
    if (note) { leg += t(46, ly + 14, note, { size: 12.5, fill: C.sub }); ly += 26 }
    ly += 4
  }
  const h = ly - 16
  b += windowFrame(24, 16, 852, h, title, false)
  b += sb + body + leg
  return svg(W, h + 32, b, title || 'Макет экрана')
}

// ---------- Макет чата, где агент просит разрешение выполнить команду ----------
export function agentRunMock(cmd, title = 'Чат агента Grok Build') {
  const W = 900
  const lines = wrap(cmd, 84).slice(0, 3)
  const cardH = 52 + lines.length * 22
  const H = 34 + 28 + 60 + cardH + 124
  let b = windowFrame(24, 16, 852, H - 32, title, false)
  const y0 = 16 + 34 + 16
  b += box(46, y0, 808, 46, { r: 12, fill: '#f1f2f7', stroke: C.line })
  b += t(66, y0 + 28, 'Агент: чтобы проверить версии программ, мне нужно выполнить команду.', { size: 14.5 })
  const cy = y0 + 60
  b += box(46, cy, 808, cardH + 36, { r: 12, fill: C.term, stroke: '#0b0c10' })
  b += t(66, cy + 24, 'Команда для терминала', { size: 12.5, fill: C.termDim })
  lines.forEach((l, i) => { b += t(66, cy + 50 + i * 22, l, { mono: true, size: 14, fill: C.termText }) })
  const by = cy + cardH + 36 - 44
  b += box(640, by, 100, 34, { r: 8, fill: '#2f3442', stroke: '#4a5166' }) + t(690, by + 22, 'Skip', { anchor: 'middle', size: 14, weight: 700, fill: C.termText })
  b += box(752, by, 90, 34, { r: 8, fill: C.warm, stroke: C.warm }) + t(797, by + 22, 'Run', { anchor: 'middle', size: 14, weight: 700, fill: '#fff' })
  b += numDot(797, by - 16, 1, C.warm)
  b += numDot(690, by - 16, 2, '#8b5cf6')
  const ly = cy + cardH + 36 + 22
  b += t(46, ly + 8, 'Run (Выполнить) — вы согласны, агент сам вставит команду. Skip (Пропустить) — не согласны, ничего не произойдёт.', { size: 13.5, fill: C.sub })
  b += t(46, ly + 30, 'Слова на кнопках в разных версиях Grok Build могут немного отличаться. Читайте команду перед тем, как нажать Run.', { size: 13.5, fill: C.sub })
  return svg(W, H, b, title)
}

// ---------- Карточка запроса участника и того, что получится в Vibe Club ----------
// cfg: { name, text, level: 'easy'|'part', easy: [...], why, later?: [...] }
export function requestMock(cfg) {
  const W = 900
  const levelMap = { easy: ['Легко сделать', C.ok, C.okSoft], part: ['Основу делаем, часть позже', C.warm, C.warmSoft] }
  const [lvlLabel, lvlColor, lvlSoft] = levelMap[cfg.level || 'easy']
  // левая часть: сообщение в чате
  const tx = wrap(cfg.text, 40)
  const leftH = 34 + 40 + 56 + tx.length * 22 + 36
  // правая часть: что получится
  const easy = (cfg.easy || []).map((s) => wrap(s, 44))
  const why = wrap(cfg.why || '', 50)
  const later = (cfg.later || []).map((s) => wrap(s, 44))
  const rightH = 66 + easy.reduce((a, l) => a + l.length * 20 + 8, 0) + 34 + why.length * 19 + (later.length ? 34 + later.reduce((a, l) => a + l.length * 20 + 6, 0) : 0) + 28
  const H = Math.max(leftH, rightH) + 40
  let b = ''
  // левая карточка
  b += windowFrame(24, 16, 380, H - 32, 'Чат клуба', false)
  const ix = 46, iy = 16 + 34 + 24
  b += `<circle cx="${ix + 18}" cy="${iy + 18}" r="18" fill="${C.accent}"/>` + t(ix + 18, iy + 24, (cfg.name || '?').trim()[0], { anchor: 'middle', size: 17, weight: 800, fill: '#fff' })
  b += t(ix + 48, iy + 14, cfg.name, { size: 15, weight: 800 }) + t(ix + 48, iy + 33, 'просит в чате', { size: 12, fill: C.sub })
  const by = iy + 50
  const bh = tx.length * 22 + 26
  b += box(ix, by, 336, bh, { r: 14, fill: '#eef0fb', stroke: '#d9ddf5' })
  b += tl(ix + 16, by + 26, tx, { size: 14.5 }, 22)
  b += t(ix, by + bh + 22, 'Запрос записан близко к тексту из чата', { size: 11.5, fill: C.sub })
  // стрелка
  b += arrow(412, H / 2, 462, H / 2, { warm: true })
  // правая карточка
  const rx = 470, rw = 406
  b += box(rx, 16, rw, H - 32, { r: 14, fill: '#fff', stroke: lvlColor, sw: 2 })
  b += chip(rx + 16, 30, 24 + lvlLabel.length * 8, 28, lvlLabel, { fill: lvlSoft, stroke: lvlColor, color: lvlColor, size: 13 })
  b += t(rx + 16 + 24 + lvlLabel.length * 8 + 12, 50, 'в Vibe Club', { size: 13, fill: C.sub })
  let y = 82
  easy.forEach((lines) => {
    b += t(rx + 18, y + 4, '✓', { size: 16, weight: 800, fill: C.ok })
    b += tl(rx + 42, y + 4, lines, { size: 14 }, 20)
    y += lines.length * 20 + 8
  })
  y += 6
  b += `<line x1="${rx + 16}" y1="${y - 6}" x2="${rx + rw - 16}" y2="${y - 6}" stroke="${C.line}"/>`
  b += t(rx + 18, y + 12, 'Почему это подходит', { size: 13, weight: 800, fill: C.accent })
  b += tl(rx + 18, y + 34, why, { size: 13, fill: C.sub }, 19)
  y += 34 + why.length * 19
  if (later.length) {
    b += t(rx + 18, y + 16, 'Следующая версия (не в минимуме)', { size: 13, weight: 800, fill: C.warm })
    y += 34
    later.forEach((lines) => {
      b += t(rx + 18, y + 2, '→', { size: 15, weight: 800, fill: C.warm })
      b += tl(rx + 42, y + 2, lines, { size: 13.5, fill: C.sub }, 20)
      y += lines.length * 20 + 6
    })
  }
  return svg(W, H, b, `Запрос: ${cfg.name}`)
}

export const renderMock = (cfg) => (cfg.kind === 'request' ? requestMock(cfg) : screenMock(cfg))
