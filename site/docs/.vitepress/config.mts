import { defineConfig } from 'vitepress'
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const here = path.dirname(fileURLToPath(import.meta.url))
const genPath = path.join(here, 'generated.json')
const generated = existsSync(genPath)
  ? JSON.parse(readFileSync(genPath, 'utf8'))
  : { steps: [], modules: [] }

export default defineConfig({
  lang: 'ru-RU',
  // для GitHub Pages адрес сайта: https://логин.github.io/имя-репозитория/ (BASE_PATH задаёт workflow)
  base: process.env.BASE_PATH || '/',
  title: 'Vibe Club',
  description: 'Живая база данных, которую наполняют ИИ-агенты: пошаговая программа',
  cleanUrls: true,
  appearance: 'force-dark',
  lastUpdated: false,
  markdown: {
    // свой «язык» для промптов: нужен, чтобы пометить такие блоки и добавить кнопку «Скопировать промпт»
    languages: [{ name: 'prompt', scopeName: 'source.prompt', patterns: [] } as any],
  },
  themeConfig: {
    logo: { light: '/vibe-club-dark.svg', dark: '/vibe-club-light.svg', alt: 'Vibe Club' },
    siteTitle: false,
    nav: [
      { text: 'Модули', link: '/modules/module-0-cursor-setup' },
      { text: 'Справочник', link: '/steps/ma/' },
      { text: 'Скилы', link: '/resources' },
    ],
    sidebar: {
      '/start': generated.steps,
      '/steps/': generated.steps,
      '/modules/': generated.modules,
      '/templates/': generated.modules,
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Поиск', buttonAriaLabel: 'Поиск' },
          modal: {
            noResultsText: 'Ничего не найдено',
            resetButtonTitle: 'Сбросить',
            footer: { selectText: 'выбрать', navigateText: 'перейти', closeText: 'закрыть' },
          },
        },
      },
    },
    outline: { label: 'На этой странице', level: [2, 3] },
    docFooter: { prev: 'Назад', next: 'Дальше' },
    darkModeSwitchLabel: 'Тема',
    sidebarMenuLabel: 'Меню',
    returnToTopLabel: 'Наверх',
    lightModeSwitchTitle: 'Светлая тема',
    darkModeSwitchTitle: 'Тёмная тема',
  },
})
