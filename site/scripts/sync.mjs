// Собирает содержимое сайта из репозитория:
//  program/*.md      -> docs/modules/   (теория «как есть»)
//  templates/*.md    -> docs/templates/ (шаблоны «как есть»)
//  steps-src/*.md    -> docs/steps/     (мелкие шаги, по одной странице на шаг, с иллюстрациями)
//  промпты из шагов  -> встраиваются в docs/modules/practice-N.md (практика модуля)
//  рисунки           -> docs/public/img/gen/ (генерируются кодом)
//  боковое меню      -> docs/.vitepress/generated.json
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { bannerSvg, chatMock, fileMock, uiMock, screenMock, agentRunMock, renderMock } from './svg.mjs'
import { FIGURES } from './figures.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const siteDir = path.resolve(here, '..')
const repoRoot = path.resolve(siteDir, '..')
const docs = path.join(siteDir, 'docs')
const imgDir = path.join(docs, 'public', 'img', 'gen')
const shotsDir = path.join(docs, 'public', 'shots')

const rm = (p) => fs.rmSync(p, { recursive: true, force: true })
const mkdir = (p) => fs.mkdirSync(p, { recursive: true })

// Экранируем "<" вне блоков кода и вне `inline code`,
// чтобы тексты вроде <имя> не воспринимались как HTML-теги.
function escapeAngles(md) {
  let inFence = false
  return md
    .split('\n')
    .map((line) => {
      if (/^\s*(```|~~~)/.test(line)) {
        inFence = !inFence
        return line
      }
      if (inFence) return line
      return line
        .split(/(`[^`]*`)/g)
        .map((part) => {
          if (part.startsWith('`')) {
            // Vue читает {{ }} даже в inline-коде, поэтому такой код оборачиваем в <code v-pre>
            if (!part.includes('{{')) return part
            const inner = part.replace(/^`+|`+$/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            return `<code v-pre>${inner}</code>`
          }
          return part.replace(/</g, '&lt;').replace(/\{\{/g, '&#123;&#123;')
        })
        .join('')
    })
    .join('\n')
}

const h1 = (md, fallback) => (md.match(/^#\s+(.+)$/m) || [, fallback])[1].trim()
const THEORY_FIG = { 0: 'cursorWindow', 1: 'architecture', 2: 'mcpIdea', 3: 'skillIdea', 4: 'dbIdea', 5: 'projectFlow', 6: 'agentKinds', 11: 'whereProject' }
const modLabel = (n) => (n === 'a' ? 'Азбука (справочник)' : `Модуль ${n}`)

// ---------- Рисунки ----------
rm(imgDir)
mkdir(imgDir)
mkdir(shotsDir)
let imgCount = 0
const writeImg = (name, content) => {
  fs.writeFileSync(path.join(imgDir, name), content)
  imgCount++
  return `/img/gen/${name}`
}
for (const [name, fn] of Object.entries(FIGURES)) writeImg(`fig-${name}.svg`, fn())


// Блоки с текстом запроса помечаем языком «prompt»: на сайте у них появляется заметная кнопка «Скопировать промпт» (см. theme).
function markPrompts(md) {
  const lines = md.split('\n')
  let inFence = false
  let prev = ''
  return lines.map((ln) => {
    if (/^\s*```/.test(ln)) {
      if (!inFence) {
        inFence = true
        if (/^```text\s*$/.test(ln) && /^(\*\*Промпт|Пример запроса)/.test(prev)) return '```prompt'
      } else inFence = false
      return ln
    }
    if (!inFence && ln.trim()) prev = ln
    return ln
  }).join('\n')
}

// Разбор блоков кода шага
function parseFences(content) {
  const re = /^```(\S*)[ \t]*(?:\[([^\]]*)\])?[ \t]*\n([\s\S]*?)\n```/gm
  const out = []
  let m
  while ((m = re.exec(content))) out.push({ lang: m[1], label: m[2] || '', body: m[3], start: m.index, end: m.index + m[0].length })
  return out
}

const isPromptFence = (content, f) => /\*\*Промпт[^*\n]*\*\*\s*\n+$/.test(content.slice(0, f.start))
const isShell = (f) => ['bash', 'sh', 'zsh', 'shell', 'powershell', 'ps1'].includes(f.lang)
const isWin = (f) => f.lang === 'powershell' || f.lang === 'ps1' || /windows/i.test(f.label)
const looksLikeFile = (label) => /^\.?[\w\-./]+\.[\w]+$/.test(label.trim()) || /^\.[\w.\-/]+$/.test(label.trim())

function shellLines(body, win) {
  const raw = body.split('\n')
  return raw.map((l) => ({ k: /^\s*#/.test(l) ? 'cmt' : l.trim() === '' ? 'out' : 'cmd', t: l }))
}

// позиция вставки картинки: перед code-group, если блок внутри него
function insertPos(content, start) {
  const before = content.slice(0, start)
  const cg = before.lastIndexOf('::: code-group')
  const close = before.lastIndexOf('\n:::\n')
  return cg !== -1 && cg > close ? cg : start
}

// Команды терминала не показываем сразу: прячем в раскрывающийся блок, а основной путь идёт через окно и агента.
const DETAILS_TITLE = 'Команды для терминала (необязательно, их выполнит агент)'
const fenceText = (f) => '```' + f.lang + (f.label ? ` [${f.label}]` : '') + '\n' + f.body + '\n```'
function firstCmd(f) {
  const l = f.body.split('\n').filter((x) => x.trim() && !/^\s*#/.test(x))
  return l.slice(0, 3).join('\n')
}
function hideShell(content) {
  const lines = content.split('\n')
  const out = []
  let depth = 0
  let cmd = ''
  let placed = false
  const mark = () => { if (!placed) { out.push('%%AGENTRUN%%'); placed = true } }
  let i = 0
  while (i < lines.length) {
    const ln = lines[i]
    if (depth === 0 && /^::: code-group\s*$/.test(ln)) {
      let j = i + 1
      const inner = []
      while (j < lines.length && !/^:::\s*$/.test(lines[j])) inner.push(lines[j++])
      const fs_ = parseFences(inner.join('\n'))
      const sh = fs_.filter(isShell)
      if (!sh.length) { out.push(ln, ...inner, lines[j] ?? ':::'); i = j + 1; continue }
      const rest = fs_.filter((f) => !isShell(f))
      if (!cmd) cmd = firstCmd(sh.find((f) => !isWin(f)) || sh[0])
      if (rest.length) out.push('::: code-group', ...rest.map(fenceText), ':::', '')
      mark()
      out.push(`:::: details ${DETAILS_TITLE}`, '')
      if (sh.length > 1) out.push('::: code-group', ...sh.map(fenceText), ':::')
      else out.push(fenceText(sh[0]))
      out.push('', '::::', '')
      i = j + 1
      continue
    }
    const fo = ln.match(/^```(\S*)/)
    if (fo) {
      let j = i + 1
      while (j < lines.length && !/^```\s*$/.test(lines[j])) j++
      const block = lines.slice(i, j + 1)
      if (depth === 0 && ['bash', 'sh', 'zsh', 'shell', 'powershell', 'ps1'].includes(fo[1])) {
        const f = { lang: fo[1], label: '', body: lines.slice(i + 1, j).join('\n') }
        if (!cmd) cmd = firstCmd(f)
        mark()
        out.push(`::: details ${DETAILS_TITLE}`, '', ...block, '', ':::', '')
      } else out.push(...block)
      i = j + 1
      continue
    }
    if (/^:{3,}\s*\S/.test(ln)) depth++
    else if (/^:{3,}\s*$/.test(ln)) depth = Math.max(0, depth - 1)
    out.push(ln)
    i++
  }
  let text = out.join('\n')
  if (!cmd) text = text.replace('%%AGENTRUN%%', '')
  return { content: text, cmd }
}

function buildIllustrations(content, ctx) {
  let mockN = 0
  let hadMock = false
  // ```mock ... ``` с JSON-описанием экрана -> картинка
  content = content.replace(/^```mock[ \t]*\n([\s\S]*?)\n```/gm, (_, json) => {
    let cfg
    try { cfg = JSON.parse(json) } catch (e) { throw new Error(`mock JSON в ${ctx.n}/шаг ${ctx.i}: ${e.message}`) }
    mockN++
    hadMock = true
    const url = writeImg(`${ctx.n}-s${ctx.i}-m${mockN}.svg`, renderMock(cfg))
    return `![${(cfg.alt || cfg.title || 'Как выглядит экран').replace(/[\[\]]/g, '')}](${url})`
  })
  const fences = parseFences(content)
  const inserts = [] // {pos, md}
  const usedGroups = new Set()
  let promptShown = 0
  let chipsKind = hadMock ? 'ui' : null
  const mk = (suffix, svgText) => writeImg(`${ctx.n}-s${ctx.i}-${suffix}.svg`, svgText)

  fences.forEach((f, idx) => {
    const pos = insertPos(content, f.start)
    if (isPromptFence(content, f)) {
      chipsKind ??= 'chat'
      if (promptShown < 2) {
        promptShown++
        const url = mk(`chat${promptShown}`, chatMock(f.body))
        inserts.push({ pos: f.end, md: `\n\n![Так этот промпт выглядит в чате агента (скопируйте текст из блока выше)](${url})\n` })
      }
      return
    }
    if (isShell(f)) return // команды терминала не рисуем: они спрятаны в раскрывающийся блок (см. hideShell)
    if (f.lang === 'sql' || f.lang === 'json' || f.lang === 'yaml' || f.lang === 'env' || (f.lang === 'text' && looksLikeFile(f.label)) || (f.lang === '' && looksLikeFile(f.label))) {
      chipsKind ??= 'file'
      const key = `file@${pos}`
      if (usedGroups.has(key)) return
      usedGroups.add(key)
      const name = looksLikeFile(f.label) ? f.label.trim() : f.lang === 'sql' ? 'запрос.sql' : f.lang === 'json' ? 'файл.json' : f.lang === 'yaml' ? 'файл.yml' : 'файл'
      const url = mk(`file${idx}`, fileMock(name, f.body))
      inserts.push({ pos, md: `![Как выглядит файл ${name} в редакторе](${url})\n\n` })
      return
    }
    if (f.lang === 'text') {
      const rows = f.body.split('\n').filter((l) => l.trim())
      if (rows.length < 1) return
      const inGroup = pos !== f.start
      const isUi = f.body.includes('→') || /^(Через|Grok Build|File|Settings|Зайдите|Откройте)/.test(f.body.trim()) ||
        /Через|интерфейс|сайт|меню|облако|Vercel|Cloudflare|Свои файлы/i.test(f.label)
      const key = `${isUi ? 'ui' : 'file'}@${pos}`
      if (usedGroups.has(key)) return
      usedGroups.add(key)
      if (isUi) {
        chipsKind ??= 'ui'
        const url = mk(`ui${idx}`, uiMock(rows, f.label || 'Окно программы или сайт'))
        inserts.push({ pos, md: `![Что нажимать в окне или на сайте](${url})\n\n` })
      } else {
        chipsKind ??= 'file'
        const name = f.label || 'пример.txt'
        const url = mk(`file${idx}`, fileMock(name, f.body))
        inserts.push({ pos, md: `![Как выглядит пример в редакторе](${url})\n\n` })
      }
    }
  })

  let out = content
  for (const ins of inserts.sort((a, b) => b.pos - a.pos)) out = out.slice(0, ins.pos) + ins.md + out.slice(ins.pos)
  const hidden = hideShell(out)
  if (hidden.cmd) {
    const url = mk('agentrun', agentRunMock(hidden.cmd))
    hidden.content = hidden.content.replace('%%AGENTRUN%%', `![Агент просит разрешение выполнить команду: вы нажимаете Run](${url})\n\n::: tip Команды выполнит агент\nВы пишете задачу в чат, агент сам предлагает команду, а вы читаете её и нажимаете **Run**. Печатать в терминал ничего не нужно. Сами команды спрятаны ниже: они нужны, только если вы хотите разобраться, как это устроено.\n:::\n\n`)
  }
  if (hidden.cmd && !fences.some((f) => isPromptFence(content, f))) console.warn(`  ! нет промпта для агента, но есть команды: ${ctx.n} шаг ${ctx.i}`)
  return { content: markPrompts(hidden.content), kind: chipsKind || 'text' }
}

const CHIPS = {
  chat: ['Откройте чат агента', 'Вставьте промпт', 'Проверьте ответ'],
  file: ['Откройте файл', 'Вставьте текст', 'Сохраните файл'],
  ui: ['Откройте сайт или окно', 'Нажмите по пунктам', 'Сверьтесь с проверкой'],
  text: ['Прочитайте шаг', 'Сделайте по пунктам', 'Проверьте результат'],
}

// ---------- 1. Теория и шаблоны «как есть» ----------
rm(path.join(docs, 'modules'))
rm(path.join(docs, 'templates'))
mkdir(path.join(docs, 'modules'))
mkdir(path.join(docs, 'templates'))

const modules = []
const practices = []
const practiceSrc = path.join(repoRoot, 'practice')
for (const f of fs.readdirSync(path.join(repoRoot, 'program')).filter((x) => x.endsWith('.md')).sort()) {
  const src = fs.readFileSync(path.join(repoRoot, 'program', f), 'utf8')
  const title = h1(src, f)
  const num = f.match(/^module-(\d+)-/)?.[1]
  const cut = num != null ? src.search(/^## Программы-проверки/m) : -1
  if (num == null || cut < 0) {
    // общее задание и модули без раздела «Программы-проверки» остаются целиком
    fs.writeFileSync(path.join(docs, 'modules', f), escapeAngles(markPrompts(src)))
    modules.push({ file: f.replace(/\.md$/, ''), title, num })
    continue
  }
  // теория: всё до «Программы-проверки»; практика: результат + задания + проверки + артефакты + критерии
  const theory = src.slice(0, cut).trimEnd() + `\n\n---\n\n**Дальше:** [Практика модуля ${num}](/modules/practice-${num}): точное задание и результат, который должен получиться.\n`
  fs.writeFileSync(path.join(docs, 'modules', f), escapeAngles(markPrompts(theory)))
  modules.push({ file: f.replace(/\.md$/, ''), title, num })

  const rest = src.slice(cut)
  const sections = {}
  for (const part of rest.split(/^## /m).filter(Boolean)) {
    const nl = part.indexOf('\n')
    sections[part.slice(0, nl).trim()] = part.slice(nl + 1).trim()
  }
  const own = path.join(practiceSrc, `module-${num}.md`)
  const ownText = fs.existsSync(own) ? fs.readFileSync(own, 'utf8').trim() : ''
  const hasOwnTasks = /^## Задания/m.test(ownText)
  const checksKey = Object.keys(sections).find((k) => k.startsWith('Программы-проверки'))
  const out = [
    '---',
    `title: ${JSON.stringify(`Практика. ${title}`)}`,
    '---',
    `# Практика. ${title}`,
    '',
    `Теория к этому модулю: [${title}](/modules/${f.replace(/\.md$/, '')}). Сначала прочитайте теорию, потом выполняйте практику.`,
    '',
    ownText,
    '',
    ...(!hasOwnTasks && sections['Задания'] ? ['## Задания', '', sections['Задания'], ''] : []),
    ...(checksKey ? ['## Программы-проверки', '', sections[checksKey], ''] : []),
    ...(sections['Артефакты'] ? ['## Что сдаём', '', sections['Артефакты'], ''] : []),
    ...(sections['Критерии готовности'] ? ['## Критерии готовности', '', sections['Критерии готовности'], ''] : []),
  ].join('\n')
  fs.writeFileSync(path.join(docs, 'modules', `practice-${num}.md`), escapeAngles(markPrompts(out)))
  practices.push({ num, file: `practice-${num}`, title: `Практика. ${title}` })
}

const templates = []
for (const f of fs.readdirSync(path.join(repoRoot, 'templates')).filter((x) => x.endsWith('.md')).sort()) {
  const src = fs.readFileSync(path.join(repoRoot, 'templates', f), 'utf8')
  fs.writeFileSync(path.join(docs, 'templates', f), escapeAngles(src))
  templates.push({ file: f.replace(/\.md$/, ''), title: h1(src, f) })
}

// ---------- 1б. Отдельные страницы (pages-src/*.md -> docs/*.md) с поддержкой ```mock ----------
const pagesSrc = path.join(siteDir, 'pages-src')
if (fs.existsSync(pagesSrc)) {
  for (const f of fs.readdirSync(pagesSrc).filter((x) => x.endsWith('.md'))) {
    const name = f.replace(/\.md$/, '')
    let k = 0
    const raw = fs.readFileSync(path.join(pagesSrc, f), 'utf8')
    const withMocks = raw.replace(/^```mock[ \t]*\n([\s\S]*?)\n```/gm, (_, json) => {
      const cfg = JSON.parse(json)
      k++
      const url = writeImg(`page-${name}-m${k}.svg`, renderMock(cfg))
      return `![${(cfg.alt || cfg.title || '').replace(/[\[\]]/g, '')}](${url})`
    })
    fs.writeFileSync(path.join(docs, f), escapeAngles(withMocks))
  }
}

// ---------- 2. Шаги ----------
rm(path.join(docs, 'steps'))
mkdir(path.join(docs, 'steps'))

const stepsSrc = path.join(siteDir, 'steps-src')
const keyOf = (f) => f.match(/^module-(\d+|a)\.md$/)?.[1]
const stepFiles = fs.readdirSync(stepsSrc).filter((x) => keyOf(x)).sort((a, b) => {
  const ka = keyOf(a), kb = keyOf(b)
  const ord = (k) => (k === 'a' ? 1000 : parseInt(k)) // Азбука в конце как справочник, порядок: 0 Grok Build, 1 Скилы, 2 MCP, 3 ТЗ, 4 База
  const na = ord(ka), nb = ord(kb)
  return na - nb
})


// ---------- «Зачем модуль, что получите» и «Скилы для этого модуля» (site/module-info.json) ----------
const moduleInfo = fs.existsSync(path.join(siteDir, 'module-info.json')) ? JSON.parse(fs.readFileSync(path.join(siteDir, 'module-info.json'), 'utf8')) : {}
const practiceResult = (n) => {
  const f = path.join(repoRoot, 'practice', `module-${n}.md`)
  if (!fs.existsSync(f)) return ''
  return fs.readFileSync(f, 'utf8').match(/\*\*Итог:\*\*\s*([^\n]+)/)?.[1]?.trim() || ''
}
const skillCmd = (sk) => (sk.repo === 'club' ? 'из материалов клуба: `templates/skills/write-check/`, [шаг 5 модуля 1](/steps/m1/s5)' : `\`npx skills add ${sk.repo} --skill ${sk.name}\``)
const skillSrc = (sk) => (sk.repo === 'club' ? 'клуб' : `[${sk.repo}](https://github.com/${sk.repo})`)
// ссылки на папки скилов в репозиториях (site/skills-index.json: репозиторий -> имя скила -> путь)
const skillsIndex = fs.existsSync(path.join(siteDir, 'skills-index.json')) ? JSON.parse(fs.readFileSync(path.join(siteDir, 'skills-index.json'), 'utf8')) : {}
const skillName = (sk) => {
  const rel = skillsIndex[sk.repo]?.[sk.name]
  if (sk.repo === 'club') return `[\`${sk.name}\`](https://github.com/anastasiakomarova781-sketch/club_course/tree/main/templates/skills/${sk.name})`
  return rel ? `[\`${sk.name}\`](https://github.com/${sk.repo}/tree/main/${rel})` : `\`${sk.name}\``
}
function modIntro(n) {
  const info = moduleInfo[n]
  if (!info) return []
  const res = practiceResult(n)
  return [
    '## Зачем нужен модуль',
    '',
    info.why,
    '',
    ...(res ? ['## Что получите в результате', '', res, '', `Точное задание и критерии готовности: [практика модуля](/modules/practice-${n}).`, ''] : []),
  ]
}
function modSkills(n) {
  const info = moduleInfo[n]
  if (!info || !info.skills?.length) return []
  return [
    ...(info.note ? [info.note, ''] : []),
    '## Скилы, полезные в этом модуле',
    '',
    'Ставить необязательно: берите те, что нужны вашему запросу. Перед установкой прочитайте скил по [чек-листу](/steps/m1/s2), а как вызвать скил, показано в [шаге 3 модуля 1](/steps/m1/s3). Полный каталог: [шаг 4 модуля 1](/steps/m1/s4).',
    '',
    '| Скил | Что делает | Откуда | Как поставить |',
    '|---|---|---|---|',
    ...info.skills.map((sk) => `| ${skillName(sk)} | ${sk.what} | ${skillSrc(sk)} | ${skillCmd(sk)} |`),
    '',
  ]
}

const stepsSidebar = [{ text: 'Старт: что мы строим', link: '/start' }]
const promptsByModule = []
let totalSteps = 0
let shotsUsed = 0

for (const f of stepFiles) {
  const raw = fs.readFileSync(path.join(stepsSrc, f), 'utf8')
  const fm = raw.match(/^---\n([\s\S]*?)\n---\n/)
  const meta = {}
  if (fm) fm[1].split('\n').forEach((l) => { const i = l.indexOf(':'); if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim() })
  const body = fm ? raw.slice(fm[0].length) : raw
  const n = keyOf(f)
  const label = modLabel(n)
  const theory = n === 'a' ? null : modules.find((m) => m.file.startsWith(`module-${n}-`))

  // делим на шаги по заголовкам «## », но не внутри блоков кода
  const parts = []
  {
    let inFence = false
    let cur = null
    for (const line of body.split('\n')) {
      if (/^\s*```/.test(line)) inFence = !inFence
      if (!inFence && /^## /.test(line)) { cur = [line.slice(3)]; parts.push(cur); continue }
      if (cur) cur.push(line)
    }
    for (let k = 0; k < parts.length; k++) parts[k] = parts[k].join('\n')
  }
  const steps = parts.map((p, i) => {
    const nl = p.indexOf('\n')
    const title = p.slice(0, nl).trim()
    const content = p.slice(nl + 1).trim()
    return { i: i + 1, title, short: title.replace(/^Шаг\s*\d+\.\s*/, ''), content }
  })
  totalSteps += steps.length

  const dir = path.join(docs, 'steps', `m${n}`)
  mkdir(dir)

  // теория в начале модуля (шаг 0): site/theory-src/module-N.md
  let theoryStep = null
  const theoryPath = path.join(siteDir, 'theory-src', `module-${n}.md`)
  if (fs.existsSync(theoryPath)) {
    const traw = fs.readFileSync(theoryPath, 'utf8')
    const tfm = traw.match(/^---\n([\s\S]*?)\n---\n/)
    const tmeta = {}
    if (tfm) tfm[1].split('\n').forEach((l) => { const i = l.indexOf(':'); if (i > 0) tmeta[l.slice(0, i).trim()] = l.slice(i + 1).trim() })
    const tbody = tfm ? traw.slice(tfm[0].length) : traw
    const fig = THEORY_FIG[n] ? `![${tmeta.title}](/img/gen/fig-${THEORY_FIG[n]}.svg)\n\n` : ''
    theoryStep = { title: tmeta.title || 'Теория', fig, body: tbody.trim() }
    const tpage = [
      '---',
      `title: ${JSON.stringify(`${label}, теория. ${theoryStep.title}`)}`,
      '---',
      `# Теория. ${theoryStep.title}`,
      '',
      `Это вводная теория ${n === 'a' ? 'раздела' : 'модуля ' + n}. Читайте её перед шагами: она отвечает на вопросы «что это, зачем, какие бывают варианты, как выбрать и какие ограничения».`,
      '',
      fig + escapeAngles(theoryStep.body),
      '',
      '---',
      '',
      `Дальше: [шаг 1 модуля](/steps/m${n}/s1) · [все шаги модуля](/steps/m${n}/) · Не поняли слово? Откройте [Азбуку и словарь](/steps/ma/s13).`,
      '',
    ].join('\n')
    fs.writeFileSync(path.join(dir, 's0.md'), tpage)
  }

  // страница модуля: карта шагов
  const idx = [
    '---',
    `title: ${JSON.stringify(`${label}. ${meta.title}`)}`,
    '---',
    `# ${label}. ${meta.title}`,
    '',
    meta.goal ? `${meta.goal}\n` : '',
    n === 'a' ? 'Это справочник: читайте нужный шаг, когда встретите незнакомое слово. Проходить его до модуля 0 не нужно.\n' : '',
    theory ? `Теория модуля: [${theory.title}](/modules/${theory.file}) · [Практика модуля](/modules/practice-${n})\n` : '',
    ...modIntro(n),
    `Шагов в модуле: **${steps.length}**. ${n === 'a' ? 'Читайте в любом порядке.' : 'Проходите по порядку, после каждого шага проверяйте результат.'} Не поняли слово? Откройте [Азбуку и словарь](/steps/ma/s13).`,
    '',
    ...(theoryStep ? [`**Начните с теории:** [${theoryStep.title}](/steps/m${n}/s0)\n`] : []),
    ...steps.map((s) => `${s.i}. [${s.short}](/steps/m${n}/s${s.i})`),
    '',
    ...modSkills(n),
  ].join('\n')
  fs.writeFileSync(path.join(dir, 'index.md'), idx)

  const prompts = []
  for (const s of steps) {
    // промпты берём из исходного текста
    const re = /\*\*Промпт[^*\n]*\*\*\s*\n+```text\n([\s\S]*?)\n```/g
    let m
    while ((m = re.exec(s.content))) prompts.push({ step: s, text: m[1] })

    const ill = buildIllustrations(s.content, { n, i: s.i })
    if (ill.kind === 'text' && /```text\n/.test(s.content) && /\*\*Промпт/.test(s.content)) ill.kind = 'chat'
    const bannerUrl = writeImg(`${n}-s${s.i}-banner.svg`, bannerSvg({ label, i: s.i, total: steps.length, title: s.short, chips: CHIPS[ill.kind] }))

    // настоящий скриншот, если лежит в public/shots/m{n}-s{i}.png|jpg|webp
    let shot = ''
    for (const ext of ['png', 'jpg', 'jpeg', 'webp']) {
      if (fs.existsSync(path.join(shotsDir, `m${n}-s${s.i}.${ext}`))) {
        shot = `\n![Так это выглядит на самом деле](/shots/m${n}-s${s.i}.${ext})\n`
        shotsUsed++
        break
      }
    }

    const page = [
      '---',
      `title: ${JSON.stringify(`${label}, шаг ${s.i}. ${s.short}`)}`,
      '---',
      `# Шаг ${s.i}. ${s.short}`,
      '',
      `![Карточка шага ${s.i}: ${s.short}](${bannerUrl})`,
      shot,
      escapeAngles(ill.content),
      '',
      '---',
      '',
      `Не поняли слово? Откройте [Азбуку и словарь](/steps/ma/s13). `,
      theory ? `Теория: [${theory.title}](/modules/${theory.file}) · [Практика](/modules/practice-${n}) · ` : '',
      `[Все шаги модуля](/steps/m${n}/)`,
      '',
    ].join('\n')
    fs.writeFileSync(path.join(dir, `s${s.i}.md`), page)
  }
  promptsByModule.push({ n, label, title: meta.title, prompts })

  stepsSidebar.push({
    text: `${label}. ${meta.title}`,
    link: `/steps/m${n}/`,
    collapsed: n !== '0',
    items: [...(theoryStep ? [{ text: `Теория: ${theoryStep.title}`, link: `/steps/m${n}/s0` }] : []), ...steps.map((s) => ({ text: `${s.i}. ${s.short}`, link: `/steps/m${n}/s${s.i}` }))],
  })
}

// ---------- 3. Промпты в практике модулей ----------
// промпты каждого модуля встроены в страницу его практики
let promptCount = 0
for (const g of promptsByModule) {
  if (!g.prompts.length) continue
  const pf = path.join(docs, 'modules', `practice-${g.n}.md`)
  if (!fs.existsSync(pf)) continue
  const block = [
    '## Промпты для практики',
    '',
    'Скопируйте промпт кнопкой, подставьте свои названия и файлы и дайте агенту. Каждый промпт построен по схеме: цель, контекст, ограничения, критерий готовности.',
    '',
  ]
  for (const p of g.prompts) {
    promptCount++
    block.push(`### ${p.step.short}`, '', `[Шаг ${p.step.i}](/steps/m${g.n}/s${p.step.i})`, '', '```prompt', p.text, '```', '')
  }
  const text = fs.readFileSync(pf, 'utf8')
  const ins = escapeAngles(block.join('\n')) + '\n'
  const at = text.search(/^## Программы-проверки/m)
  fs.writeFileSync(pf, at >= 0 ? text.slice(0, at) + ins + text.slice(at) : text + '\n' + ins)
}
fs.rmSync(path.join(docs, 'prompts.md'), { force: true })

// ---------- 3b. Ссылка на «базу знаний» при слове Postgres ----------
// Первое упоминание Postgres в прозе (не в коде, не в заголовке, не внутри ссылки) на каждой странице
// становится ссылкой на объяснение в Азбуке.
const PG_LINK = '/steps/ma/s11'
function linkPostgres(md) {
  let done = false
  let inFence = false
  let inFront = false
  const lines = md.split('\n')
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (i === 0 && line === '---') { inFront = true; continue }
    if (inFront) { if (line === '---') inFront = false; continue }
    if (/^\s*(```|~~~)/.test(line)) { inFence = !inFence; continue }
    if (inFence || done || /^#{1,6}\s/.test(line) || /^!\[/.test(line)) continue
    // разбираем строку на куски: ссылки и код не трогаем
    const parts = line.split(/(\[[^\]]*\]\([^)]*\)|`[^`]*`|<[^>]+>)/)
    for (let k = 0; k < parts.length; k += 2) {
      const next = parts[k].replace(/\b(Postgres(?:QL)?)\b/, (m) => { done = true; return `[${m}](${PG_LINK})` })
      if (done) { parts[k] = next; break }
    }
    lines[i] = parts.join('')
  }
  return lines.join('\n')
}
function walkMd(dir, fn) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) walkMd(p, fn)
    else if (e.name.endsWith('.md')) fn(p)
  }
}
{
  let linked = 0
  const apply = (p) => {
    if (p.endsWith(path.join('steps', 'ma', 's11.md')) || p.endsWith(path.join('steps', 'ma', 'index.md'))) return
    const src = fs.readFileSync(p, 'utf8')
    const out = linkPostgres(src)
    if (out !== src) { fs.writeFileSync(p, out); linked++ }
  }
  walkMd(path.join(docs, 'steps'), apply)
  walkMd(path.join(docs, 'modules'), apply)
  const sp = path.join(docs, 'start.md')
  if (fs.existsSync(sp)) apply(sp)
  console.log(`sync: ссылок на объяснение Postgres: ${linked}`)
}

// ---------- 4. Меню ----------
const generated = {
  steps: stepsSidebar,
  modules: [
    ...modules.filter((m) => m.num == null).map((m) => ({ text: m.title, link: `/modules/${m.file}` })),
    ...modules.filter((m) => m.num != null).sort((a, b) => Number(a.num) - Number(b.num)).map((m) => ({
      text: m.title,
      collapsed: true,
      items: [
        { text: 'Теория', link: `/modules/${m.file}` },
        { text: 'Практика', link: `/modules/practice-${m.num}` },
      ],
    })),
    { text: 'Шаблоны', items: templates.map((t) => ({ text: t.title, link: `/templates/${t.file}` })) },
  ],
}
fs.writeFileSync(path.join(docs, '.vitepress', 'generated.json'), JSON.stringify(generated, null, 2))

console.log(`sync: модулей ${modules.length}, шаблонов ${templates.length}, шагов ${totalSteps}, промптов ${promptCount}, рисунков ${imgCount}, скриншотов ${shotsUsed}`)
