// Концептуальные рисунки для модуля «Азбука» и общие схемы курса.
import { agentRunMock } from './svg.mjs'
import { C, svg, t, tl, box, chip, arrow, keycap, keycapW, numDot, windowFrame, wrap, MONO, UI, esc } from './svg.mjs'

const folder = (x, y, label, o = {}) =>
  `<path d="M${x} ${y + 8} a6 6 0 0 1 6 -6 h14 l6 7 h${o.w ? o.w - 26 : 94} a6 6 0 0 1 6 6 v${o.h || 30} a6 6 0 0 1 -6 6 h-${o.w ? o.w : 120} a6 6 0 0 1 -6 -6 z" fill="${o.fill || '#ffe08a'}" stroke="${o.stroke || '#d9a400'}" stroke-width="1.5"/>` +
  t(x + 38, y + 36, label, { size: 15, weight: 700, mono: true })

// 1. Как открыть терминал
export function terminalOpen() {
  let b = ''
  const cards = [
    { h: 'macOS', c: '#e8e8fb', steps: [['Нажмите', ['Cmd', '+', 'Пробел']], ['Введите', ['Terminal']], ['Нажмите', ['Enter ↵']]] },
    { h: 'Windows', c: '#e1f1ff', steps: [['Нажмите клавишу', ['Windows']], ['Введите', ['PowerShell']], ['Нажмите', ['Enter ↵']]] },
    { h: 'Прямо в Grok Build', c: '#e3f6ea', steps: [['Меню', ['Terminal']], ['Выберите', ['New Terminal']], ['Или нажмите', ['Ctrl', '+', '`']]] },
  ]
  cards.forEach((cd, k) => {
    const x = 20 + k * 292
    b += box(x, 20, 276, 270, { r: 14, fill: cd.c, stroke: C.line })
    b += t(x + 20, 52, cd.h, { size: 20, weight: 800 })
    cd.steps.forEach((s, i) => {
      const y = 86 + i * 62
      b += numDot(x + 30, y + 14, i + 1, C.accent)
      b += t(x + 54, y + 8, s[0], { size: 13, fill: C.sub })
      let kx = x + 54
      s[1].forEach((kc) => {
        if (kc === '+') { b += t(kx + 2, y + 34, '+', { size: 14, weight: 700 }); kx += 18; return }
        const label = kc.length > 13 ? kc.slice(0, 13) : kc
        b += keycap(kx, y + 14, label)
        kx += keycapW(label) + 6
      })
    })
  })
  return svg(900, 310, b, 'Три способа открыть терминал')
}

// 2. Анатомия терминала
export function terminalAnatomy() {
  let b = windowFrame(20, 20, 520, 240, 'Терминал — zsh', true)
  const pw = 'ivan@mac club_course %'.length * 9.1
  b += t(42, 110, 'ivan@mac club_course %', { mono: true, size: 15, fill: C.termPrompt })
  b += t(42 + pw + 10, 110, 'pwd', { mono: true, size: 15, fill: C.termText })
  b += t(42, 150, '/Users/ivan/club_course', { mono: true, size: 15, fill: C.termText })
  b += t(42, 200, 'ivan@mac club_course %', { mono: true, size: 15, fill: C.termPrompt })
  b += `<rect x="${42 + pw + 10}" y="185" width="9" height="19" fill="${C.termText}" opacity="0.8"/>`
  // метки на рисунке
  b += numDot(42 + pw / 2, 78, 1, C.warm)
  b += numDot(42 + pw + 28, 78, 2, C.accent)
  b += numDot(300, 144, 3, C.ok)
  b += numDot(42 + pw + 46, 195, 4, '#8b5cf6')
  // легенда
  const L = [
    [1, C.warm, 'Приглашение', 'имя компьютера и папка, в которой вы сейчас находитесь'],
    [2, C.accent, 'Команда', 'то, что печатаете вы. После неё нажимают Enter'],
    [3, C.ok, 'Ответ', 'что компьютер ответил. Здесь: путь к текущей папке'],
    [4, '#8b5cf6', 'Курсор', 'тут появится ваша следующая команда'],
  ]
  L.forEach(([n, col, h, d], i) => {
    const y = 40 + i * 62
    b += numDot(578, y + 12, n, col)
    b += t(602, y + 8, h, { size: 15, weight: 800 })
    b += tl(602, y + 28, wrap(d, 34), { size: 12.5, fill: C.sub }, 16)
  })
  return svg(900, 280, b, 'Из чего состоит окно терминала')
}

// 3. Мышкой и командой
export function mouseVsTerminal() {
  let b = box(20, 20, 860, 52, { r: 12, fill: C.accent, stroke: C.accent })
  b += t(44, 52, 'Что хочу сделать', { size: 16, weight: 800, fill: '#fff' }) + t(300, 52, 'Мышкой', { size: 16, weight: 800, fill: '#fff' }) + t(520, 52, 'Командой (macOS / Linux)', { size: 16, weight: 800, fill: '#fff' }) + t(770, 52, 'Windows', { size: 16, weight: 800, fill: '#fff' })
  const rows = [
    ['Где я сейчас?', 'смотрю на заголовок окна', 'pwd', 'cd'],
    ['Что лежит в папке?', 'открываю папку', 'ls', 'dir'],
    ['Войти в папку', 'двойной клик', 'cd projects', 'cd projects'],
    ['Выйти на уровень вверх', 'кнопка «Назад»', 'cd ..', 'cd ..'],
    ['Создать папку', 'правый клик → Новая папка', 'mkdir ivan', 'mkdir ivan'],
  ]
  rows.forEach((r, i) => {
    const y = 84 + i * 50
    b += box(20, y, 860, 44, { r: 10, fill: i % 2 ? '#fafbff' : '#fff' })
    b += t(44, y + 28, r[0], { size: 15, weight: 600 }) + t(300, y + 28, r[1], { size: 14, fill: C.sub })
    b += t(520, y + 28, r[2], { size: 15, mono: true, weight: 700, fill: C.accent }) + t(770, y + 28, r[3], { size: 15, mono: true, weight: 700, fill: C.accent })
  })
  return svg(900, 346, b, 'Мышкой и командой в терминале: что соответствует чему')
}

// 4. Дерево папок и путь
export function folderTree() {
  let b = ''
  b += folder(40, 30, 'club_course')
  b += `<path d="M58 70 V195 M58 100 H88 M58 145 H88 M58 190 H88" stroke="${C.sub}" stroke-width="1.6" fill="none"/>`
  b += folder(90, 84, 'program')
  b += folder(90, 129, 'templates')
  b += folder(90, 174, 'projects')
  b += `<path d="M108 214 V248 H138" stroke="${C.sub}" stroke-width="1.6" fill="none"/>`
  b += folder(140, 232, 'ivan', { fill: '#c9f0d4', stroke: C.ok })
  b += box(300, 224, 140, 30, { r: 15, fill: C.warm, stroke: C.warm }) + t(370, 244, '← вы здесь', { anchor: 'middle', size: 14, weight: 700, fill: '#fff' })
  b += box(500, 30, 380, 250, { r: 14, fill: C.card })
  b += t(522, 62, 'Путь — это адрес папки', { size: 17, weight: 800 })
  b += tl(522, 92, ['Читается слева направо:', 'club_course  →  projects  →  ivan'], { size: 14, fill: C.sub }, 20)
  b += t(522, 148, 'Как перейти из club_course в ivan:', { size: 14, weight: 600 })
  b += box(522, 160, 336, 38, { r: 8, fill: C.term }) + t(536, 184, 'cd projects/ivan', { mono: true, size: 15, fill: C.termText })
  b += t(522, 226, 'Вернуться на уровень выше:', { size: 14, weight: 600 })
  b += box(522, 238, 336, 30, { r: 8, fill: C.term }) + t(536, 258, 'cd ..', { mono: true, size: 15, fill: C.termText })
  return svg(900, 300, b, 'Дерево папок: club_course, projects, ivan')
}

// 5. Homebrew
export function homebrew() {
  let b = ''
  b += box(20, 30, 250, 130, { r: 14, fill: '#fff' }) + t(145, 62, 'Вы', { anchor: 'middle', size: 18, weight: 800 })
  b += box(40, 80, 210, 36, { r: 8, fill: C.term }) + t(145, 104, 'brew install node', { anchor: 'middle', mono: true, size: 14, fill: C.termText })
  b += t(145, 142, 'печатаете одну команду', { anchor: 'middle', size: 13, fill: C.sub })
  b += arrow(272, 95, 340, 95)
  b += box(344, 30, 250, 130, { r: 14, fill: '#fff4d6', stroke: '#d9a400' }) + t(469, 62, 'Homebrew', { anchor: 'middle', size: 18, weight: 800 })
  b += tl(469, 92, ['«магазин программ»', 'для терминала', '(macOS и Linux)'], { anchor: 'middle', size: 14, fill: C.sub }, 19)
  b += arrow(596, 95, 664, 95)
  b += box(668, 30, 212, 130, { r: 14, fill: C.okSoft, stroke: C.ok }) + t(774, 62, 'Готово', { anchor: 'middle', size: 18, weight: 800, fill: '#14532d' })
  b += tl(774, 92, ['Node.js скачан,', 'установлен и', 'готов к работе'], { anchor: 'middle', size: 14, fill: '#14532d' }, 19)
  b += box(20, 190, 860, 80, { r: 14, fill: '#e1f1ff', stroke: '#6aa7e6' })
  b += t(44, 222, 'Windows: Homebrew нет. Вместо него есть winget — такой же «магазин» внутри системы.', { size: 14, weight: 600 })
  b += box(44, 232, 480, 28, { r: 7, fill: C.term }) + t(58, 251, 'winget install OpenJS.NodeJS.LTS', { mono: true, size: 14, fill: C.termText })
  return svg(900, 290, b, 'Что такое Homebrew')
}

// 6. Git как сохранения в игре
export function gitSaves() {
  let b = box(20, 20, 600, 250, { r: 14, fill: '#fff' })
  b += t(40, 52, 'Git на вашем компьютере: «сохранения в игре»', { size: 16, weight: 800 })
  b += `<line x1="70" y1="130" x2="560" y2="130" stroke="${C.line}" stroke-width="4"/>`
  ;[['1', 'Настроил рабочее\nместо', 70], ['2', 'Написал ТЗ', 230], ['3', 'Подключил базу', 390], ['4', 'Сделал экран', 550]].forEach(([n, lab, x]) => {
    b += `<circle cx="${x}" cy="130" r="22" fill="${C.accent}"/>` + t(x, 137, n, { anchor: 'middle', size: 19, weight: 800, fill: '#fff' })
    b += tl(x, 176, lab.split('\n'), { anchor: 'middle', size: 13, fill: C.sub }, 17)
  })
  b += t(40, 230, 'git commit — сделать сохранение.  Любое сохранение можно открыть снова.', { size: 14, weight: 600, fill: C.accent })
  b += `<path d="M500 105 C450 60 150 60 110 105" stroke="${C.warm}" stroke-width="2.4" fill="none" marker-end="url(#arw)"/>`
  b += t(300, 68, 'вернуться назад, если что-то сломалось', { anchor: 'middle', size: 13, fill: C.warm, weight: 600 })
  // облако
  b += `<path d="M700 150 a30 30 0 0 1 8 -58 a40 40 0 0 1 78 -6 a32 32 0 0 1 42 30 a28 28 0 0 1 -8 34 z" fill="#e1f1ff" stroke="#6aa7e6" stroke-width="1.8"/>`
  b += t(768, 132, 'GitHub', { anchor: 'middle', size: 17, weight: 800 })
  b += t(768, 154, 'копия в интернете', { anchor: 'middle', size: 12, fill: C.sub })
  b += arrow(620, 140, 690, 140) + t(655, 128, 'push', { anchor: 'middle', size: 13, mono: true, weight: 700, fill: C.accent })
  b += tl(750, 220, ['Если ноутбук сломается,', 'проект останется'], { anchor: 'middle', size: 13, fill: C.sub }, 18)
  return svg(900, 290, b, 'Git: сохранения проекта и копия на GitHub')
}

// 7. Инструменты
export function tools() {
  const cards = [
    ['Grok Build', 'редактор с ИИ-агентом', 'Здесь вы пишете и общаетесь с агентом', C.accentSoft, C.accent],
    ['Python', 'запускает скрипты', 'Агент и программы-проверки', '#e1f1ff', '#3b82c4'],
    ['Node.js', 'запускает сайт', 'Интерфейс (Next.js) и MCP-серверы', C.okSoft, C.ok],
    ['Git (позже)', 'сохранения проекта', 'Нужен только в модуле 11', '#ffe9df', C.warm],
  ]
  let b = ''
  cards.forEach((c, i) => {
    const x = 20 + i * 218
    b += box(x, 24, 204, 200, { r: 14, fill: c[3], stroke: c[4] })
    b += `<circle cx="${x + 40}" cy="68" r="22" fill="${c[4]}"/>` + t(x + 40, 76, c[0][0], { anchor: 'middle', size: 22, weight: 800, fill: '#fff' })
    b += t(x + 18, 120, c[0], { size: 20, weight: 800 })
    b += tl(x + 18, 146, wrap(c[1], 20), { size: 14, weight: 600 }, 18)
    b += tl(x + 18, 184, wrap(c[2], 24), { size: 12, fill: C.sub }, 16)
  })
  return svg(900, 246, b, 'Инструменты курса')
}

// 8. .env
export function envFile() {
  let b = windowFrame(20, 20, 520, 200, 'Файл .env (секреты)', false)
  b += t(46, 92, 'DATABASE_URL=postgresql://postgres:••••@localhost/radar', { mono: true, size: 13 })
  b += t(46, 118, 'SUPABASE_ACCESS_TOKEN=••••••••••••••••', { mono: true, size: 13 })
  b += t(46, 144, 'XAI_API_KEY=••••••••••••••••••••', { mono: true, size: 13 })
  b += tl(46, 184, ['Здесь живут пароли и ключи. Это как сейф', 'с ключами от ваших сервисов.'], { size: 13, fill: C.sub }, 18)
  // замок
  b += `<rect x="610" y="90" width="64" height="52" rx="8" fill="${C.warm}"/><path d="M624 90 v-16 a18 18 0 0 1 36 0 v16" stroke="${C.warm}" stroke-width="7" fill="none"/>`
  b += `<circle cx="642" cy="116" r="6" fill="#fff"/>`
  b += t(642, 168, 'Только у вас', { anchor: 'middle', size: 15, weight: 800 })
  b += box(710, 70, 170, 110, { r: 12, fill: C.badSoft, stroke: C.bad })
  b += tl(795, 100, ['НЕ отправляем', 'в Git и не', 'показываем в чате'], { anchor: 'middle', size: 14, weight: 700, fill: '#7f1d2d' }, 20)
  b += `<path d="M770 156 l18 -0 M789 148 l-8 16 M781 148 l8 16" stroke="${C.bad}" stroke-width="0"/>`
  b += t(642, 200, 'Вместо ключа в коде', { anchor: 'middle', size: 12, fill: C.sub }) + t(642, 216, 'пишем имя переменной', { anchor: 'middle', size: 12, fill: C.sub })
  return svg(900, 240, b, 'Файл .env хранит секреты и не попадает в Git')
}

// 9. localhost
export function localhost() {
  let b = box(40, 30, 480, 210, { r: 12, fill: '#fff' })
  b += `<rect x="60" y="48" width="440" height="140" rx="8" fill="#f1f2f7" stroke="${C.line}"/>`
  b += box(70, 56, 420, 26, { r: 13, fill: '#fff', stroke: C.line }) + t(86, 74, 'http://localhost:3000', { mono: true, size: 13, weight: 700, fill: C.accent })
  b += tl(280, 126, ['Ваш сайт', 'открыт у вас на компьютере'], { anchor: 'middle', size: 16, weight: 700 }, 24)
  b += `<path d="M20 240 H540 L520 224 H60 Z" fill="#c3cadb"/>`
  b += t(280, 262, 'ваш компьютер', { anchor: 'middle', size: 13, fill: C.sub })
  // телефон
  b += box(640, 40, 90, 170, { r: 16, fill: '#fff', stroke: '#9aa3b8' }) + t(685, 130, 'Чужой', { anchor: 'middle', size: 13 }) + t(685, 148, 'телефон', { anchor: 'middle', size: 13 })
  b += `<line x1="610" y1="125" x2="560" y2="125" stroke="${C.bad}" stroke-width="3" stroke-dasharray="6 5"/>`
  b += `<circle cx="585" cy="125" r="15" fill="${C.bad}"/><path d="M579 119 l12 12 M591 119 l-12 12" stroke="#fff" stroke-width="3"/>`
  b += tl(780, 70, ['localhost —', '«этот самый', 'компьютер».', '', '3000 — номер', '«двери» (порт).'], { size: 14, fill: C.sub }, 20)
  return svg(900, 276, b, 'localhost: сайт виден только на вашем компьютере')
}

// 10. Режимы агента
export function agentModes() {
  const cards = [
    ['Ask', 'Спросить', 'Агент отвечает и ничего не меняет.', 'Когда: «объясни, как это работает».', '#e1f1ff', '#3b82c4'],
    ['Plan', 'План', 'Агент составляет план. Вы читаете и правите.', 'Когда: задача сложная.', C.warmSoft, C.warm],
    ['Agent', 'Действует', 'Агент меняет файлы и запускает команды.', 'Когда: план вас устроил.', C.okSoft, C.ok],
  ]
  let b = ''
  cards.forEach((c, i) => {
    const x = 20 + i * 292
    b += box(x, 24, 276, 200, { r: 14, fill: c[4], stroke: c[5] })
    b += chip(x + 20, 44, 90, 30, c[0], { fill: c[5], stroke: c[5], color: '#fff' })
    b += t(x + 124, 65, c[1], { size: 16, weight: 800 })
    b += tl(x + 20, 112, wrap(c[2], 30), { size: 14 }, 20)
    b += tl(x + 20, 176, wrap(c[3], 30), { size: 13, fill: C.sub, weight: 600 }, 18)
  })
  b += arrow(298, 124, 312, 124) + arrow(590, 124, 604, 124)
  return svg(900, 246, b, 'Три режима агента: Ask, Plan, Agent')
}

// 11. Схема проекта
export function projectFlow() {
  const items = [['Источники', 'чаты, сайты,\nфайлы'], ['Агент', 'собирает\nи читает'], ['Проверка', 'отсеивает\nмусор'], ['База данных', 'хранит\nкарточки'], ['Экран', 'красивая\nвизуализация']]
  let b = ''
  items.forEach((it, i) => {
    const x = 20 + i * 176
    b += box(x, 50, 148, 130, { r: 14, fill: i === 3 ? C.accentSoft : '#fff', stroke: i === 3 ? C.accent : C.line })
    b += numDot(x + 24, 74, i + 1)
    b += t(x + 74, 118, it[0], { anchor: 'middle', size: 16, weight: 800 })
    b += tl(x + 74, 144, it[1].split('\n'), { anchor: 'middle', size: 13, fill: C.sub }, 17)
    if (i < 4) b += arrow(x + 150, 115, x + 174, 115)
  })
  b += t(450, 220, 'Весь курс — это построение этой цепочки по шагам', { anchor: 'middle', size: 15, weight: 700, fill: C.accent })
  return svg(900, 246, b, 'Схема проекта: источники, агент, проверка, база, экран')
}

// 12. Как читать ошибку
export function readError() {
  let b = windowFrame(20, 20, 560, 270, 'Терминал', true)
  const L = [
    ['~/club_course/web %  npm run dev', C.termText],
    ['', ''],
    ['> web@0.1.0 dev', C.termDim],
    ['> next dev', C.termDim],
    ['', ''],
    ['Error: Cannot find module \'next\'', C.termErr],
    ['Require stack:', C.termDim],
    ['  - /Users/ivan/club_course/web/package.json', C.termDim],
  ]
  L.forEach(([s, f], i) => { if (s) b += t(42, 80 + i * 24, s, { mono: true, size: 14, fill: f }) })
  b += `<rect x="34" y="188" width="522" height="30" rx="6" fill="none" stroke="${C.warm}" stroke-width="2.4" stroke-dasharray="6 4"/>`
  b += numDot(600, 203, 1, C.warm) + tl(622, 196, ['Найдите строку', 'со словом Error'], { size: 14, weight: 700 }, 18)
  b += numDot(600, 160, 2, C.accent) + tl(622, 153, ['Скопируйте её', 'и пару строк рядом'], { size: 14, weight: 700 }, 18)
  b += numDot(600, 117, 3, C.ok) + tl(622, 110, ['Вставьте агенту и', 'попросите объяснить'], { size: 14, weight: 700 }, 18)
  b += box(590, 232, 290, 58, { r: 10, fill: C.okSoft, stroke: C.ok })
  b += tl(604, 254, ['Ошибка — это подсказка, а не', 'поломка. Так бывает у всех.'], { size: 13, fill: '#14532d' }, 18)
  return svg(900, 310, b, 'Что делать, когда в терминале появилась ошибка')
}

// 13. Карта модулей
export function courseMap() {
  const mods = ['Grok Build', 'Скилы', 'MCP', 'ТЗ', 'База', 'Сборщик', 'Динам. агент', 'Экран', 'Мобайл', 'Тесты', 'Защита', 'Сервер', 'Домен', 'SEO·GEO']
  let b = `<line x1="50" y1="100" x2="850" y2="100" stroke="${C.line}" stroke-width="4"/>`
  mods.forEach((m, i) => {
    const x = 50 + i * 60.5
    b += `<circle cx="${x}" cy="100" r="22" fill="${i === 0 ? C.accent : '#fff'}" stroke="${C.accent}" stroke-width="2.4"/>` + t(x, 107, String(i), { anchor: 'middle', size: 18, weight: 800, fill: i === 0 ? '#fff' : C.accent })
    b += t(x, 150, m, { anchor: 'middle', size: 13, weight: 600 })
  })
  b += t(60, 50, 'Старт: Азбука', { size: 14, weight: 700, fill: C.warm })
  b += t(840, 50, 'Финиш: проект на домене и в ответах нейросетей', { size: 14, weight: 700, fill: C.ok, anchor: 'end' })
  return svg(900, 180, b, 'Карта курса: модули 0–13')
}

// 14. Два способа работать: агент и терминал
export function twoWays() {
  let b = ''
  const cols = [
    { x: 20, head: 'Через агента', tag: 'основной способ', fill: '#e3f6ea', stroke: C.ok, steps: ['Пишете в чат обычными словами: «Создай папку projects/ivan»', 'Агент сам придумывает команду и показывает её', 'Вы читаете и нажимаете Run', 'Готово. Результат виден в списке файлов слева'] },
    { x: 460, head: 'Через терминал', tag: 'для любопытных', fill: '#f1f2f7', stroke: '#9aa3b8', steps: ['Находите и открываете окно терминала', 'Вспоминаете или ищете нужную команду', 'Печатаете её без ошибок: mkdir -p projects/ivan', 'Нажимаете Enter и проверяете результат сами'] },
  ]
  cols.forEach((c) => {
    b += box(c.x, 20, 420, 330, { r: 14, fill: c.fill, stroke: c.stroke, sw: 1.8 })
    b += t(c.x + 22, 56, c.head, { size: 22, weight: 800 })
    b += chip(c.x + 40 + (c.head.length * 12.6), 36, 24 + c.tag.length * 8, 28, c.tag, { fill: c === cols[0] ? C.ok : '#fff', stroke: c === cols[0] ? C.ok : '#9aa3b8', color: c === cols[0] ? '#fff' : C.sub, size: 12.5 })
    c.steps.forEach((s, i) => {
      const y = 92 + i * 62
      b += numDot(c.x + 36, y + 14, i + 1, c === cols[0] ? C.ok : '#8b94a8')
      b += tl(c.x + 62, y + 10, wrap(s, 42).slice(0, 2), { size: 14.5 }, 20)
    })
  })
  b += t(450, 372, 'В этом курсе мы почти всегда идём левой дорогой. Правая нужна, только если вам интересно.', { anchor: 'middle', size: 14, fill: C.sub })
  return svg(900, 392, b, 'Два способа работать: через агента или через терминал')
}

// 15. Где живёт проект
export function whereProject() {
  let b = ''
  const items = [
    ['Домашняя папка', 'ivan', 'ваша личная папка'],
    ['club_course', 'папка курса', 'создаёте один раз'],
    ['projects', 'папка проектов', 'внутри club_course'],
    ['ivan', 'ВАШ ПРОЕКТ', 'сюда открываем Grok Build'],
  ]
  items.forEach((it, i) => {
    const x = 24 + i * 222
    const last = i === items.length - 1
    b += box(x, 30, 190, 110, { r: 14, fill: last ? C.okSoft : '#fff7dc', stroke: last ? C.ok : '#d9a400', sw: last ? 2.6 : 1.6 })
    b += `<path d="M${x + 18} ${46} h22 l6 8 h40 v28 h-68 z" fill="${last ? '#8fdcae' : '#ffe08a'}" stroke="${last ? C.ok : '#d9a400'}" stroke-width="1.4"/>`
    b += t(x + 95, 104, it[0], { anchor: 'middle', size: 16, weight: 800, mono: true })
    b += t(x + 95, 124, it[1], { anchor: 'middle', size: 12.5, fill: C.sub })
    if (i < items.length - 1) b += arrow(x + 194, 85, x + 218, 85)
  })
  b += box(24, 170, 852, 58, { r: 12, fill: '#fff', stroke: C.line })
  b += t(44, 194, 'macOS', { size: 13, weight: 800, fill: C.accent }) + t(120, 194, '/Users/ivan/club_course/projects/ivan', { mono: true, size: 15 })
  b += t(44, 218, 'Windows', { size: 13, weight: 800, fill: C.accent }) + t(120, 218, 'C:\\Users\\ivan\\club_course\\projects\\ivan', { mono: true, size: 15 })
  b += t(24, 262, 'Куда НЕ надо класть проект', { size: 15, weight: 800, fill: C.bad })
  const bad = ['Загрузки и Рабочий стол', 'Папки облака (iCloud, OneDrive)', 'Пробелы и кириллица в имени папки']
  bad.forEach((s, i) => {
    const x = 24 + i * 290
    b += box(x, 276, 272, 48, { r: 12, fill: C.badSoft, stroke: C.bad })
    b += t(x + 14, 305, '✕', { size: 17, weight: 800, fill: C.bad }) + tl(x + 38, 296, wrap(s, 28).slice(0, 2), { size: 13, fill: '#7a1f2e' }, 16)
  })
  return svg(900, 344, b, 'Где на компьютере живёт проект')
}

// 16. Окно Grok Build
export function cursorWindow() {
  let b = windowFrame(20, 16, 860, 390, 'club_course/projects/ivan — Grok Build', false)
  const top = 50
  // файлы
  b += `<rect x="21" y="${top}" width="190" height="260" fill="#f6f7fb"/><line x1="211" y1="${top}" x2="211" y2="${top + 260}" stroke="${C.line}"/>`
  b += t(34, top + 24, 'ФАЙЛЫ ПРОЕКТА', { size: 11.5, weight: 800, fill: C.sub })
  ;['AGENTS.md', '.gitignore', 'checks/', 'projects/', 'README.md'].forEach((f, i) => { b += t(40, top + 54 + i * 28, f, { mono: true, size: 13.5, fill: i === 0 ? C.accent : C.ink }) })
  // редактор
  b += t(228, top + 24, 'AGENTS.md', { size: 13, weight: 700, fill: C.accent })
  ;['# О проекте', 'Салон красоты: база клиентов', '', '# Стек', 'Postgres, Next.js'].forEach((l, i) => { b += t(236, top + 60 + i * 24, l, { mono: true, size: 13.5, fill: l.startsWith('#') ? C.ink : C.sub, weight: l.startsWith('#') ? 700 : 400 }) })
  // чат
  b += `<rect x="560" y="${top}" width="320" height="260" fill="#fbfaff"/><line x1="560" y1="${top}" x2="560" y2="${top + 260}" stroke="${C.accent}" stroke-width="2"/>`
  b += t(576, top + 24, 'ЧАТ С АГЕНТОМ', { size: 11.5, weight: 800, fill: C.accent })
  b += box(576, top + 40, 288, 62, { r: 10, fill: '#fff', stroke: C.line }) + tl(588, top + 64, ['Создай файл hello.py,', 'который печатает «Привет»'], { size: 13 }, 18)
  b += box(576, top + 112, 288, 54, { r: 10, fill: C.okSoft, stroke: C.ok }) + tl(588, top + 136, ['Готово: файл создан.', 'Запустить его?'], { size: 13, fill: '#14532d' }, 18)
  b += box(576, top + 206, 288, 40, { r: 10, fill: '#fff', stroke: C.accent, sw: 1.8 }) + t(590, top + 231, 'Напишите задачу здесь…', { size: 13, fill: '#a3abbd' })
  // терминал
  b += `<rect x="21" y="${top + 260}" width="858" height="94" fill="${C.term}"/>`
  b += t(34, top + 284, 'ТЕРМИНАЛ', { size: 11.5, weight: 800, fill: C.termDim })
  b += t(34, top + 312, 'ivan@mac ivan % ', { mono: true, size: 13.5, fill: C.termPrompt }) + t(34, top + 338, 'Сюда агент сам вставляет команды. Вам печатать здесь не нужно.', { size: 13, fill: C.termDim })
  b += numDot(190, top + 20, 1, C.warm) + numDot(520, top + 20, 2, C.warm) + numDot(862, top + 20, 3, C.warm) + numDot(850, top + 282, 4, '#8b5cf6')
  const L = ['Файлы: все файлы папки проекта', 'Редактор: открытый файл', 'Чат: здесь вы пишете агенту, это главное окно', 'Терминал: необязательно, им пользуется агент']
  L.forEach((s, i) => { b += numDot(46 + (i % 2) * 430, 428 + Math.floor(i / 2) * 30, i + 1, i === 3 ? '#8b5cf6' : C.warm) + t(70 + (i % 2) * 430, 433 + Math.floor(i / 2) * 30, s, { size: 13.5 }) })
  return svg(900, 492, b, 'Окно Grok Build: файлы, редактор, чат и терминал')
}

export const agentRun = () => agentRunMock('git --version\nnode --version\npython3 --version')


// 17. Что будет в конце
export function outcome() {
  const tiles = [
    ['1', 'База данных', 'аккуратные таблицы вашей сферы, 50+ записей'],
    ['2', 'Агент', 'сам собирает и проверяет данные по расписанию'],
    ['3', 'Сайт', 'список, карточка записи, график'],
    ['4', 'Телефон', 'удобная версия для мобильного'],
    ['5', 'Проверки и защита', 'тесты, нет утечек паролей'],
    ['6', 'Ваш домен', 'https://ваш-домен.ru, можно показать другим'],
  ]
  let b = ''
  tiles.forEach((tl_, i) => {
    const x = 20 + (i % 3) * 290
    const y = 20 + Math.floor(i / 3) * 140
    const last = i === 5
    b += box(x, y, 276, 124, { r: 14, fill: last ? C.okSoft : '#fff', stroke: last ? C.ok : C.line, sw: last ? 2.2 : 1.4 })
    b += numDot(x + 30, y + 32, tl_[0], last ? C.ok : C.accent)
    b += t(x + 54, y + 38, tl_[1], { size: 18, weight: 800 })
    b += tl(x + 20, y + 72, wrap(tl_[2], 32).slice(0, 3), { size: 13.5, fill: C.sub }, 19)
  })
  return svg(900, 300, b, 'Из чего состоит проект: база, агент, сайт, телефон, проверки, домен')
}

// 14. Архитектура проекта: что где работает и через какие API части общаются
export function architecture() {
  const node = (x, y, w, h, title, sub, o = {}) =>
    box(x, y, w, h, { r: 12, fill: o.fill || '#fff', stroke: o.stroke || C.line, sw: o.sw || 1.4 }) +
    t(x + w / 2, y + 28, title, { anchor: 'middle', size: 15, weight: 800 }) +
    tl(x + w / 2, y + 48, sub, { anchor: 'middle', size: 12, fill: C.sub }, 15)
  let b = ''
  // Зона 1: ваш компьютер
  b += box(20, 14, 860, 112, { r: 14, fill: '#fff', stroke: C.line })
  b += t(40, 40, '1. Ваш компьютер: здесь вы СТРОИТЕ проект', { size: 16, weight: 800 })
  b += node(40, 54, 120, 56, 'Вы', [], { fill: C.warmSoft, stroke: C.warm })
  b += arrow(162, 84, 218, 84)
  b += node(220, 54, 260, 56, 'Помощник в Grok Build', ['пишет код; в готовом проекте его нет'], { fill: C.accentSoft, stroke: C.accent })
  b += arrow(482, 84, 538, 84)
  b += node(540, 54, 190, 56, 'Папка проекта', ['код, ТЗ, настройки'], { fill: '#fff8dc', stroke: '#d9a400' })
  b += t(745, 78, 'модули 11–12:', { size: 12, weight: 700, fill: C.warm })
  b += t(745, 94, 'папка уезжает', { size: 12, weight: 700, fill: C.warm })
  b += t(745, 110, 'на сервер ↓', { size: 12, weight: 700, fill: C.warm })
  b += arrow(640, 112, 640, 156, { warm: true })
  // Зона 2: сервер и облако
  b += box(20, 150, 860, 372, { r: 14, fill: '#f7f9ff', stroke: C.accent, sw: 1.6 })
  b += t(40, 178, '2. Сервер и облако: здесь проект РАБОТАЕТ сам, без вас и без Grok Build', { size: 16, weight: 800, fill: C.accent })
  // строка 1
  b += node(40, 198, 140, 76, 'Источники', ['сайты, чаты,', 'файлы, API'])
  b += node(250, 198, 180, 76, 'Агент-сборщик', ['ваша программа,', 'запуск по расписанию'], { fill: C.accentSoft, stroke: C.accent, sw: 2 })
  b += node(500, 198, 140, 76, 'Черновики', ['таблица staging'])
  b += node(710, 198, 150, 76, 'Валидатор', ['проверяет данные'])
  b += arrow(182, 236, 248, 236) + numDot(215, 224, 1)
  b += arrow(432, 236, 498, 236) + numDot(465, 224, 3)
  b += arrow(642, 236, 708, 236) + numDot(675, 224, 4)
  // модель
  b += box(250, 304, 180, 54, { r: 12, fill: C.warmSoft, stroke: C.warm, sw: 1.6 })
  b += t(340, 327, 'Модель (LLM) по API', { anchor: 'middle', size: 14, weight: 800 }) + t(340, 346, 'api.x.ai или другая', { anchor: 'middle', size: 12, fill: C.sub })
  b += arrow(322, 276, 322, 302, { warm: true }) + arrow(358, 302, 358, 276, { warm: true }) + numDot(300, 289, 2, C.warm)
  // строка 2
  b += node(710, 400, 150, 76, 'База данных', ['Postgres', 'главная таблица'], { fill: C.okSoft, stroke: C.ok, sw: 2 })
  b += node(500, 400, 140, 76, 'Сайт', ['серверная часть', '(Next.js)'])
  b += node(250, 400, 180, 76, 'Браузер и телефон', ['то, что видит', 'пользователь'])
  b += arrow(785, 276, 785, 398) + numDot(803, 337, 5)
  b += arrow(708, 438, 642, 438) + numDot(675, 426, 6)
  b += arrow(498, 438, 432, 438) + numDot(465, 426, 7)
  // MCP: заметка слева внизу, узкая колонка
  b += t(40, 316, 'Помощник Grok Build', { size: 12, weight: 700, fill: C.sub })
  b += tl(40, 332, ['при разработке может заглянуть', 'в базу через MCP (только чтение).', 'Агент на сервере вне Grok Build', 'может ходить в базу через свой MCP.'], { size: 12, fill: C.sub }, 15)
  b += t(40, 506, 'Цифры на стрелках: какое подключение и какой ключ, смотрите в таблице под схемой.', { size: 12, fill: C.sub })
  return svg(900, 540, b, 'Архитектура проекта: источники, агент, модель, база, сайт и где что работает')
}

// 15. Проект: сначала папка на компьютере, потом на сервере
export function projectLife() {
  const items = [
    ['1', 'Папка на вашем компьютере', ['Сейчас. Модули 0–10.', 'Вы и агент меняете файлы,', 'всё проверяете у себя.'], '#fff8dc', '#d9a400'],
    ['2', 'Копия папки на сервере', ['Модуль 11. Сервер — компьютер', 'в интернете, который не', 'выключается. Проект «крутится».'], C.accentSoft, C.accent],
    ['3', 'Адрес в интернете', ['Модуль 12. Домен: проект', 'открывается по ссылке', 'у вас, у коллег и клиентов.'], C.okSoft, C.ok],
  ]
  let b = ''
  items.forEach((it, i) => {
    const x = 20 + i * 296
    b += box(x, 24, 268, 190, { r: 14, fill: it[3], stroke: it[4], sw: 1.8 })
    b += numDot(x + 30, 54, it[0], it[4])
    b += tl(x + 54, 59, wrap(it[1], 22), { size: 16, weight: 800 }, 20)
    b += tl(x + 22, 132, it[2], { size: 13, fill: C.sub }, 19)
    if (i < 2) b += arrow(x + 270, 119, x + 294, 119, { warm: true })
  })
  b += t(450, 248, 'Проект — всегда одна и та же папка. Меняется только место, где она лежит.', { anchor: 'middle', size: 15, weight: 700, fill: C.accent })
  return svg(900, 272, b, 'Проект сначала лежит папкой на компьютере, потом на сервере, потом доступен по домену')
}

// 16. Что такое MCP
export function mcpIdea() {
  let b = ''
  b += box(20, 30, 250, 200, { r: 14, fill: C.accentSoft, stroke: C.accent })
  b += t(145, 62, 'Агент в Grok Build', { anchor: 'middle', size: 16, weight: 800 })
  b += tl(145, 92, ['Сам умеет:', 'читать и писать файлы,', 'отвечать текстом.', '', 'Не умеет: открыть сайт,', 'заглянуть в вашу базу'], { anchor: 'middle', size: 13, fill: C.sub }, 18)
  b += box(330, 90, 150, 80, { r: 12, fill: C.warmSoft, stroke: C.warm, sw: 2 })
  b += t(405, 124, 'MCP', { anchor: 'middle', size: 22, weight: 800, fill: C.warm })
  b += t(405, 148, 'переходник-розетка', { anchor: 'middle', size: 12, fill: C.sub })
  b += arrow(272, 130, 328, 130) + arrow(482, 130, 568, 52) + arrow(482, 130, 568, 112) + arrow(482, 130, 568, 172) + arrow(482, 130, 568, 232)
  const svc = [['Браузер', 'Playwright', 30], ['База данных', 'Supabase, Postgres', 90], ['Код и проекты', 'GitHub', 150], ['Заметки и документы', 'Notion, Drive', 210]]
  svc.forEach(([h, s, y]) => {
    b += box(570, y, 310, 44, { r: 10, fill: '#fff', stroke: C.line })
    b += t(588, y + 20, h, { size: 14, weight: 800 }) + t(588, y + 37, s, { size: 12, fill: C.sub })
  })
  b += t(450, 306, 'MCP-сервер — это маленькая программа, которая даёт агенту одну «способность» из списка справа.', { anchor: 'middle', size: 14, weight: 700, fill: C.accent })
  return svg(900, 330, b, 'MCP: переходник между агентом и внешними сервисами')
}

// База данных и Postgres
export function dbIdea() {
  let b = ''
  // таблица-«лист»
  b += box(20, 30, 330, 210, { r: 12, fill: '#fff', stroke: C.line })
  b += t(185, 56, 'Таблица «Клиенты»', { anchor: 'middle', size: 15, weight: 800 })
  const cols = [['Имя', 30], ['Телефон', 120], ['Был', 240]]
  b += box(30, 70, 310, 28, { r: 6, fill: C.accentSoft, stroke: C.accentSoft })
  cols.forEach(([h, x]) => { b += t(x + 6, 89, h, { size: 12, weight: 800, fill: C.accent }) })
  const rows = [['Анна', '+7 900 …', '12 окт'], ['Иван', '+7 901 …', '3 ноя'], ['Мария', '+7 902 …', '20 ноя'], ['Олег', '+7 903 …', '1 дек']]
  rows.forEach((r, i) => {
    const y = 106 + i * 30
    b += box(30, y, 310, 26, { r: 4, fill: i % 2 ? '#f7f8fc' : '#fff', stroke: C.line })
    r.forEach((c, j) => { b += t(cols[j][1] + 6, y + 18, c, { size: 12 }) })
  })
  b += t(185, 232, 'строка = одна запись (карточка)', { anchor: 'middle', size: 12, fill: C.sub })
  // Postgres
  b += box(400, 70, 190, 130, { r: 14, fill: C.warmSoft, stroke: C.warm, sw: 2 })
  b += t(495, 110, 'Postgres', { anchor: 'middle', size: 22, weight: 800, fill: C.warm })
  b += tl(495, 136, ['программа-хранитель:', 'держит таблицы, ищет,', 'не даёт потерять'], { anchor: 'middle', size: 12, fill: C.sub }, 17)
  b += arrow(352, 135, 398, 135)
  // кто подключается
  b += box(650, 30, 230, 70, { r: 12, fill: C.accentSoft, stroke: C.accent })
  b += t(765, 58, 'Агент-сборщик', { anchor: 'middle', size: 14, weight: 800 }) + t(765, 80, 'записывает новое', { anchor: 'middle', size: 12, fill: C.sub })
  b += box(650, 170, 230, 70, { r: 12, fill: C.okSoft, stroke: C.ok })
  b += t(765, 198, 'Сайт', { anchor: 'middle', size: 14, weight: 800 }) + t(765, 220, 'читает и показывает', { anchor: 'middle', size: 12, fill: C.sub })
  b += arrow(648, 65, 592, 110) + arrow(592, 160, 648, 205)
  b += t(450, 280, 'База данных — это набор таких таблиц. Postgres — самая популярная бесплатная программа, которая их хранит.', { anchor: 'middle', size: 14, weight: 700, fill: C.accent })
  return svg(900, 300, b, 'База данных: таблица, Postgres, агент и сайт')
}

// Объект и его признаки
export function entityCard() {
  let b = ''
  b += box(20, 20, 300, 270, { r: 14, fill: '#fff', stroke: C.accent, sw: 2 })
  b += t(170, 50, 'Объект: Клиент', { anchor: 'middle', size: 17, weight: 800, fill: C.accent })
  const fl = [['Имя', 'Анна К.'], ['Телефон', '+7 900 …'], ['Дата последнего визита', '12 окт'], ['Любимая услуга', 'маникюр'], ['Статус', 'давно не была'], ['Источник', 'чат Telegram']]
  fl.forEach(([k, v], i) => {
    const y = 70 + i * 36
    b += box(34, y, 272, 30, { r: 6, fill: '#f7f8fc', stroke: C.line })
    b += t(44, y + 20, k, { size: 12, fill: C.sub }) + t(296, y + 20, v, { anchor: 'end', size: 12, weight: 700 })
  })
  b += arrow(322, 150, 378, 150)
  b += box(380, 20, 500, 120, { r: 12, fill: C.okSoft, stroke: C.ok })
  b += t(396, 46, 'Признаки (поля): что мы знаем об объекте', { size: 14, weight: 800, fill: C.ok })
  b += tl(396, 70, ['Название признака + его тип: текст, число, дата, список.', 'Примеры: «дата последнего визита» — дата,', '«статус» — один из списка (новый, в работе, закрыт).'], { size: 12, fill: C.ink }, 18)
  b += box(380, 156, 500, 134, { r: 12, fill: C.warmSoft, stroke: C.warm })
  b += t(396, 182, 'Для каждого признака спросите четыре раза', { size: 14, weight: 800, fill: C.warm })
  b += tl(396, 206, ['1. Откуда он возьмётся (источник)?', '2. Что на экране от него зависит?', '3. Обязателен ли он?', '4. Как проверить, что значение верное?'], { size: 12, fill: C.ink }, 18)
  return svg(900, 310, b, 'Объект и признаки на примере клиента')
}

// Правило, скил и MCP
export function skillIdea() {
  let b = ''
  const cols = [
    [20, 'Правило', 'AGENTS.md, .cursor/rules', 'всегда перед глазами', ['«Что нельзя»,', '«как у нас принято».', 'Короткое, действует', 'в каждом запросе'], C.accentSoft, C.accent],
    [320, 'Скил', 'папка со SKILL.md', 'подгружается по задаче', ['Пошаговый «рецепт»:', 'как делать КП, как', 'читать смету, как писать', 'пост в голосе бренда'], C.okSoft, C.ok],
    [620, 'MCP', 'сервер с инструментами', 'даёт новые способности', ['Открыть сайт, прочитать', 'базу, найти сделку в CRM,', 'создать дизайн в Canva'], C.warmSoft, C.warm],
  ]
  cols.forEach(([x, h, sub, when, lines, fill, stroke]) => {
    b += box(x, 20, 260, 230, { r: 14, fill, stroke, sw: 2 })
    b += t(x + 130, 54, h, { anchor: 'middle', size: 22, weight: 800, fill: stroke })
    b += t(x + 130, 78, sub, { anchor: 'middle', size: 12, fill: C.sub, mono: true })
    b += tl(x + 130, 118, lines, { anchor: 'middle', size: 13, fill: C.ink }, 20)
    b += box(x + 20, 206, 220, 28, { r: 14, fill: '#fff', stroke })
    b += t(x + 130, 225, when, { anchor: 'middle', size: 12, weight: 700, fill: stroke })
  })
  b += t(450, 282, 'Правило говорит, КАК себя вести. Скил учит, КАК делать задачу. MCP даёт ЧЕМ делать.', { anchor: 'middle', size: 14, weight: 700, fill: C.accent })
  return svg(900, 300, b, 'Правило, скил и MCP: чем отличаются')
}

// Статичный и динамичный агент
export function agentKinds() {
  let b = ''
  // левая панель
  b += box(15, 15, 430, 335, { r: 14, fill: '#fff', stroke: C.accent, sw: 2 })
  b += t(230, 44, 'Статичный агент', { anchor: 'middle', size: 18, weight: 800, fill: C.accent })
  b += t(230, 64, 'порядок действий задан заранее', { anchor: 'middle', size: 12, fill: C.sub })
  const st = [['Запуск', 'по часам или по событию'], ['Забрать', 'источник, API'], ['Разобрать', 'модель только здесь'], ['Проверить', 'валидатор'], ['Записать', 'в базу + журнал']]
  st.forEach(([h, s2], i) => {
    const y = 78 + i * 46
    b += box(40, y, 380, 38, { r: 8, fill: i === 2 ? C.warmSoft : C.accentSoft, stroke: i === 2 ? C.warm : C.accent })
    b += t(54, y + 24, h, { size: 14, weight: 800 }) + t(406, y + 24, s2, { anchor: 'end', size: 12, fill: C.sub })
    if (i < 4) b += arrow(230, y + 38, 230, y + 46)
  })
  b += t(230, 336, 'Предсказуемо, дёшево, легко проверить', { anchor: 'middle', size: 13, weight: 700, fill: C.ok })
  // правая панель
  b += box(455, 15, 430, 335, { r: 14, fill: '#fff', stroke: C.warm, sw: 2 })
  b += t(670, 44, 'Динамичный агент', { anchor: 'middle', size: 18, weight: 800, fill: C.warm })
  b += t(670, 64, 'модель сама выбирает следующий шаг', { anchor: 'middle', size: 12, fill: C.sub })
  b += box(480, 90, 120, 60, { r: 10, fill: C.okSoft, stroke: C.ok })
  b += t(540, 116, 'Вы или событие', { anchor: 'middle', size: 13, weight: 800 }) + t(540, 136, 'вопрос, задача', { anchor: 'middle', size: 12, fill: C.sub })
  b += box(650, 90, 130, 60, { r: 12, fill: C.warmSoft, stroke: C.warm, sw: 2.2 })
  b += t(715, 116, 'Модель', { anchor: 'middle', size: 16, weight: 800, fill: C.warm }) + t(715, 136, 'думает, решает', { anchor: 'middle', size: 12, fill: C.sub })
  b += arrow(602, 120, 648, 120)
  const tools = [['Читать базу', 'только чтение'], ['Искать в интернете', 'источники'], ['Готовить черновик', 'письмо, пост, КП']]
  tools.forEach(([h, s2], i) => {
    const y = 175 + i * 40
    b += box(650, y, 130, 34, { r: 8, fill: C.accentSoft, stroke: C.accent })
    b += t(660, y + 15, h, { size: 12, weight: 800 }) + t(660, y + 29, s2, { size: 10, fill: C.sub })
  })
  b += arrow(715, 152, 715, 174, { warm: true })
  b += tl(480, 190, ['Цикл: подумать →', 'вызвать инструмент →', 'посмотреть результат →', 'подумать снова'], { size: 12, fill: C.ink }, 18)
  b += box(480, 298, 380, 28, { r: 8, fill: C.badSoft, stroke: C.bad })
  b += t(670, 317, 'Рамки: права, лимит шагов и денег, подтверждение человеком', { anchor: 'middle', size: 12, weight: 700, fill: C.bad })
  b += t(670, 340, 'Гибко, но дороже и менее предсказуемо', { anchor: 'middle', size: 13, weight: 700, fill: C.warm })
  return svg(900, 365, b, 'Статичный и динамичный агент')
}

// Режимы нон-стоп
export function nonStop() {
  let b = ''
  const rows = [
    ['Расписание', 'запуск раз в N минут или часов, работа, выход', C.accent, C.accentSoft],
    ['События', 'пришла заявка или вебхук: запуск сразу', C.ok, C.okSoft],
    ['Постоянный процесс', 'работает всегда, при сбое поднимается сам', C.warm, C.warmSoft],
  ]
  rows.forEach(([h, d, col, soft], i) => {
    const y = 20 + i * 86
    b += box(15, y, 870, 74, { r: 12, fill: '#fff', stroke: col, sw: 2 })
    b += box(15, y, 190, 74, { r: 12, fill: soft, stroke: col, sw: 2 })
    b += t(110, y + 34, h, { anchor: 'middle', size: 15, weight: 800, fill: col }) + t(110, y + 54, ['по часам', 'по сигналу', 'без остановки'][i], { anchor: 'middle', size: 11, fill: C.sub })
    b += t(225, y + 30, d, { size: 13, weight: 700 })
    // дорожка времени
    const x0 = 225, x1 = 860
    b += `<line x1="${x0}" y1="${y + 56}" x2="${x1}" y2="${y + 56}" stroke="${C.line}" stroke-width="3"/>`
    if (i === 0) for (let k = 0; k < 6; k++) b += box(x0 + 20 + k * 110, y + 48, 30, 16, { r: 4, fill: col, stroke: col })
    if (i === 1) [60, 180, 215, 400, 560].forEach((dx) => { b += box(x0 + dx, y + 48, 18, 16, { r: 4, fill: col, stroke: col }) })
    if (i === 2) b += box(x0 + 10, y + 49, 480, 14, { r: 7, fill: col, stroke: col }) + t(x0 + 505, y + 61, '↻ автоперезапуск', { size: 11, fill: C.sub })
  })
  b += t(450, 296, 'Для любого режима: журнал запусков, лимиты, оповещение о сбое, ключи только в секретах.', { anchor: 'middle', size: 14, weight: 700, fill: C.accent })
  return svg(900, 316, b, 'Три режима работы агента без остановки')
}

export const FIGURES = { outcome, agentRun, twoWays, whereProject, cursorWindow, terminalOpen, terminalAnatomy, mouseVsTerminal, folderTree, homebrew, gitSaves, tools, envFile, localhost, agentModes, projectFlow, readError, courseMap, architecture, projectLife, mcpIdea, dbIdea, entityCard, skillIdea, agentKinds, nonStop }
