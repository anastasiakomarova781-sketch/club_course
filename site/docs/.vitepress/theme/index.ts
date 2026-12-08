import DefaultTheme from 'vitepress/theme'
import { h, nextTick, onMounted, watch } from 'vue'
import { useRoute } from 'vitepress'
import '@fontsource-variable/geist/index.css'
import '@fontsource-variable/geist-mono/index.css'
import './style.css'
import MobileModules from './MobileModules.vue'
import GiscusComments from './GiscusComments.vue'

// Копирование текста: современный способ, затем запасной через скрытое поле.
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.top = '0'
    ta.style.left = '0'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.focus()
    ta.select()
    ta.setSelectionRange(0, text.length)
    let ok = false
    try { ok = document.execCommand('copy') } catch { ok = false }
    document.body.removeChild(ta)
    return ok
  }
}

// Над каждым блоком с промптом показываем заметную кнопку «Скопировать промпт».
function enhancePrompts() {
  document.querySelectorAll<HTMLElement>('div.language-prompt').forEach((block) => {
    if (block.querySelector('.prompt-bar')) return
    const code = block.querySelector('pre code')
    if (!code) return
    const bar = document.createElement('div')
    bar.className = 'prompt-bar'
    const label = document.createElement('span')
    label.className = 'prompt-label'
    label.textContent = 'Промпт для агента'
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'prompt-copy'
    btn.textContent = 'Скопировать промпт'
    btn.addEventListener('click', async () => {
      const ok = await copyText((code.textContent || '').trim())
      if (!ok) {
        // последний запасной вариант: выделяем текст промпта, остаётся нажать Cmd/Ctrl + C
        const sel = window.getSelection()
        if (sel) sel.selectAllChildren(code)
      }
      btn.textContent = ok ? 'Скопировано ✓' : 'Текст выделен: нажмите Cmd/Ctrl + C'
      btn.classList.toggle('done', ok)
      setTimeout(() => { btn.textContent = 'Скопировать промпт'; btn.classList.remove('done') }, 2500)
    })
    bar.append(label, btn)
    block.prepend(bar)
  })
}

export default {
  extends: DefaultTheme,
  // в главном бургере (узкий экран) показываем список модулей, отдельной кнопки «Меню» нет
  Layout: () => h(DefaultTheme.Layout, null, { 'nav-screen-content-after': () => h(MobileModules), 'doc-after': () => h(GiscusComments) }),
  setup() {
    const route = useRoute()
    onMounted(() => nextTick(enhancePrompts))
    watch(() => route.path, () => nextTick(() => setTimeout(enhancePrompts, 50)))
  },
}
