---
title: Скилы и репозитории
---

# Скилы, правила и MCP: где брать готовое

Агент работает лучше, когда у него есть готовые инструкции (скилы), правила проекта и подключённые инструменты (MCP). Ниже подборка репозиториев и каталогов, найденных при подготовке курса, и порядок, как ими пользоваться безопасно.

::: danger Сначала безопасность
Скил, правило или MCP-сервер из интернета — это чужие инструкции и иногда чужой код, который запускается у вас на компьютере. Перед подключением:

1. Откройте репозиторий и **прочитайте** `SKILL.md` и все скрипты в папке скила.
2. Проверьте автора, свежесть обновлений и лицензию.
3. Не ставьте ничего, что просит ваши ключи без понятной причины.
4. Для MCP предпочитайте серверы под официальным пространством имён вендора и режим «только чтение».
5. Ставьте в проект, а не глобально, пока не убедились, что скил полезен.
:::

## 1. Что такое скил

Скил — это папка с файлом `SKILL.md` (название, описание и инструкции) и, при желании, скриптами и справочными файлами. Агент видит названия и описания всех скилов, а полный текст читает только когда задача подходит. Формат открытый и работает в Grok Build, Claude Code, Codex и других.

```text
my-skill/
├── SKILL.md      # обязательно: имя, описание, инструкции
├── scripts/      # необязательно: код
├── references/   # необязательно: справочные документы
└── assets/       # необязательно: шаблоны
```

Где Grok Build ищет скилы (по данным сторонней документации, проверьте в своей версии Grok Build в разделе настроек со скилами):

| Папка | Область |
|---|---|
| `.cursor/skills/` или `.agents/skills/` | текущий проект |
| `~/.cursor/skills/` или `~/.agents/skills/` | все ваши проекты |

Имя в `SKILL.md` должно совпадать с названием папки (строчные буквы, цифры, дефисы).

## 2. Как установить скил

::: code-group
```bash [Через CLI skills (рекомендуем)]
# Нужен Node.js 22.20 или новее
npx skills find                       # поиск по каталогу
npx skills add <владелец/репозиторий> --skill <имя-скила>
npx skills list                       # что установлено
npx skills update                     # обновить установленные
npx skills remove <имя-скила>         # удалить
```
```bash [Вручную: скопировать папку]
git clone https://github.com/<владелец>/<репозиторий>.git /tmp/skills-src
mkdir -p .cursor/skills
cp -r /tmp/skills-src/skills/<имя-скила> .cursor/skills/
```
```powershell [Вручную (Windows)]
git clone https://github.com/<владелец>/<репозиторий>.git $env:TEMP\skills-src
mkdir .cursor\skills
Copy-Item -Recurse $env:TEMP\skills-src\skills\<имя-скила> .cursor\skills\
```
:::

**Промпт для безопасной проверки перед установкой:**

```text
Прочитай папку скила <путь> целиком (SKILL.md и все скрипты). Объясни простыми словами, что он делает, какие команды запускает, обращается ли к интернету, читает ли файлы вне проекта, просит ли ключи. Отметь всё подозрительное. Ничего не запускай и не устанавливай.
```

## 3. Каталоги и репозитории со скилами

| Источник | Что это | Зачем нам |
|---|---|---|
| [anthropics/skills](https://github.com/anthropics/skills) | примеры скилов от Anthropic, в том числе работа с документами (docx, pdf, pptx, xlsx), тестирование веб-приложений, создание MCP-серверов | образец, как писать скилы; работа с документами нужна Анне и Azat |
| [agentskills/agentskills](https://github.com/agentskills/agentskills) | описание открытого формата Agent Skills | понять формат |
| [skills.sh](https://www.skills.sh) | каталог скилов сообщества | поиск готовых скилов |
| [vercel-labs/skills](https://github.com/vercel-labs/skills) | CLI `npx skills` для установки скилов | установка и обновление |
| [supabase/agent-skills](https://github.com/supabase/agent-skills) | скилы Supabase: `supabase` и `supabase-postgres-best-practices` | модули 4, 5, 10: схема, миграции, RLS, производительность |
| [Vercel: Agent Skills](https://vercel.com/docs/agent-resources/skills) | скилы, опубликованные Vercel, по категориям | модули 7, 12: интерфейс и деплой |
| [antfu/skills](https://github.com/antfu/skills) | подборка скилов, в том числе по VitePress | если делаете документацию или сайт на VitePress |

Готовые команды для нашего курса:

::: code-group
```bash [База и Postgres (модули 4, 5, 10)]
npx skills add supabase/agent-skills --skill supabase-postgres-best-practices
npx skills add supabase/agent-skills --skill supabase
```
```bash [Интерфейс (модуль 7)]
npx skills add vercel-labs/agent-skills --skill web-design-guidelines
```
```bash [Посмотреть, что есть]
npx skills find postgres
npx skills find playwright
npx skills find security
```
:::

## 4. Правила для Grok Build (`.cursor/rules`)

Правила — постоянные инструкции для агента по языку, фреймворку или практике. Формат: файлы `.mdc` в папке `.cursor/rules/`.

| Репозиторий | Что внутри |
|---|---|
| [PatrickJS/awesome-cursorrules](https://github.com/PatrickJS/awesome-cursorrules) | крупная коллекция правил по фреймворкам, тестированию, безопасности, базам |
| [nedcodes-ok/cursorrules-collection](https://github.com/nedcodes-ok/cursorrules-collection) | около сотни правил в формате `.mdc` для языков и фреймворков (React, Next.js, Tailwind, shadcn/ui и другие) |
| [sanjeed5/awesome-cursor-rules-mdc](https://github.com/sanjeed5/awesome-cursor-rules-mdc) | генератор и набор `.mdc` правил |

::: code-group
```bash [Скачать одно правило (macOS / Linux)]
mkdir -p .cursor/rules
curl -o .cursor/rules/typescript.mdc \
  https://raw.githubusercontent.com/nedcodes-ok/cursorrules-collection/main/rules-mdc/languages/typescript.mdc
```
```powershell [Скачать одно правило (Windows)]
mkdir .cursor\rules
Invoke-WebRequest -Uri https://raw.githubusercontent.com/nedcodes-ok/cursorrules-collection/main/rules-mdc/languages/typescript.mdc -OutFile .cursor\rules\typescript.mdc
```
:::

Берите **одно-два правила под ваш стек**, а не всю коллекцию. Каждое правило занимает место в контексте агента. Содержимое читайте и подгоняйте под проект.

## 5. MCP-серверы

**MCP** — способ дать помощнику в Grok Build новые способности (открыть сайт, прочитать базу). Что это и как подключить, подробно в [модуле 2 (MCP)](/steps/m2/) (идёт сразу после модуля скилов). Где искать серверы:

| Источник | Что это |
|---|---|
| Панель Customize → MCPs в Grok Build | каталог с поиском внутри программы, кнопка «Add to Grok Build» |
| [cursor.directory](https://cursor.directory) | каталог от сообщества: серверы, правила и готовые настройки |
| [Официальный реестр MCP](https://registry.modelcontextprotocol.io) | реестр серверов; смотрите пространство имён издателя |
| [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) | референсные серверы (файлы, git, fetch, память и др.). Это примеры, не готовые решения для продакшена |
| [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) | управление браузером: проверка экранов (модули 7, 8, 9) |
| Supabase MCP (`com.supabase/mcp`) | запросы и миграции в базе Supabase; подключайте в режиме `--read-only` |
| GitHub MCP (`io.github.github/github-mcp-server`) | репозитории, PR, Actions (модуль 11) |
| Vercel MCP | деплой и проекты (модуль 12) |

Старый референсный сервер Postgres из репозитория `modelcontextprotocol/servers` перенесён в архив. Для Postgres ищите актуальный сервер в реестре или используйте вариант вендора вашей базы (Supabase, Neon и т. д.).

::: code-group
```json [.cursor/mcp.json: Playwright и Supabase (только чтение)]
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    },
    "supabase": {
      "command": "npx",
      "args": ["-y", "@supabase/mcp-server-supabase@latest", "--read-only", "--project-ref=<ref-проекта>"],
      "env": { "SUPABASE_ACCESS_TOKEN": "${env:SUPABASE_ACCESS_TOKEN}" }
    }
  }
}
```
```bash [Всё сразу от Supabase: MCP + скилы]
npx plugins add supabase-community/supabase-plugin
```
:::

**Промпт для выбора MCP:**

```text
Мне нужно <задача, например «читать и писать записи в Postgres» или «открывать страницы и снимать скриншоты»>. Найди в официальном реестре MCP и на GitHub 3 подходящих сервера. Для каждого: кто издатель (вендор или частное лицо), дата последнего обновления, лицензия, какие инструменты даёт, есть ли режим только для чтения, куда уходят данные, как подключить в Grok Build. Порекомендуй один. Ничего не устанавливай.
```

## 6. Сделать свой скил для курса

Один готовый пример лежит в репозитории: `templates/skills/write-check/SKILL.md`. Скил «write-check» учит агента писать программы-проверки по правилам курса: только чтение, понятный `OK`, код выхода, тестовая база.

::: code-group
```bash [Установить в свой проект (macOS / Linux)]
mkdir -p .cursor/skills/write-check
cp ../../templates/skills/write-check/SKILL.md .cursor/skills/write-check/SKILL.md
```
```powershell [Установить в свой проект (Windows)]
mkdir .cursor\skills\write-check
copy ..\..\templates\skills\write-check\SKILL.md .cursor\skills\write-check\SKILL.md
```
```bash [Создать шаблон новым скилом (CLI)]
npx skills init my-skill
```
:::

**Промпт для создания своего скила:**

```text
Создай скил для моего проекта в папке .cursor/skills/<имя>/SKILL.md. Он нужен, чтобы <что должен уметь>. В описании (description) явно напиши, когда его применять. В теле: правила, порядок работы и формат ответа. Не больше 60 строк. Имя в файле должно совпадать с названием папки. Скрипты не добавляй.
```

## 7. Локальные нейросети для автономных агентов

Если агенту нельзя отправлять данные в облако (прайсы 1С, спецификации, КП), «мозг» запускают на своём компьютере или сервере. Варианты (Ollama, LM Studio, llama.cpp, vLLM, роутеры OmniRoute и OpenRouter), риски кибербезопасности, рейтинг, выбор под случай и инструкции по установке: [Локальные нейросети: варианты, риски, рейтинг, установка](/local-llm).

## 8. Что подключать по модулям

| Модуль | Скил или правило | MCP |
|---|---|---|
| 0. Grok Build | правила `AGENTS.md` | — |
| 1. Скилы | [`write-check`](https://github.com/anastasiakomarova781-sketch/club_course/tree/main/templates/skills/write-check), документы ([`pdf`](https://github.com/anthropics/skills/tree/main/skills/pdf), [`docx`](https://github.com/anthropics/skills/tree/main/skills/docx), [`xlsx`](https://github.com/anthropics/skills/tree/main/skills/xlsx), [`pptx`](https://github.com/anthropics/skills/tree/main/skills/pptx)), свои скилы под запрос (в каждом шаге указан похожий готовый скил как образец) | — |
| 2. MCP | [`mcp-builder`](https://github.com/anthropics/skills/tree/main/skills/mcp-builder) (если делаете свой MCP), [`research`](https://github.com/mattpocock/skills/tree/main/skills/engineering/research) | Playwright и набор под ваш запрос |
| 3. ТЗ | [`grill-me`](https://github.com/mattpocock/skills/tree/main/skills/productivity/grill-me), [`to-spec`](https://github.com/mattpocock/skills/tree/main/skills/engineering/to-spec), свой скил «разбор ТЗ» (по желанию) | — |
| 4. База | [`supabase-postgres-best-practices`](https://github.com/supabase/agent-skills/tree/main/skills/supabase-postgres-best-practices) | Supabase (чтение) |
| 5. Статичный агент | [`supabase`](https://github.com/supabase/agent-skills/tree/main/skills/supabase), [`mcp-builder`](https://github.com/anthropics/skills/tree/main/skills/mcp-builder) | MCP источника данных, свой MCP к базе |
| 6. Динамичный агент | [`mcp-builder`](https://github.com/anthropics/skills/tree/main/skills/mcp-builder) (если делаете свой MCP для агента) | свой MCP как набор инструментов агента |
| 7. Интерфейс | [`web-design-guidelines`](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines), правила по Next.js, Tailwind | Playwright |
| 8. Мобильная версия | правила по адаптиву | Playwright |
| 9. Тесты | [`write-check`](https://github.com/anastasiakomarova781-sketch/club_course/tree/main/templates/skills/write-check), [`webapp-testing`](https://github.com/anthropics/skills/tree/main/skills/webapp-testing) | Playwright |
| 10. Безопасность | правила по безопасности из коллекций | — |
| 11. Сервер и Git | — | GitHub MCP |
| 12. Домен и деплой | [`deploy-to-vercel`](https://github.com/vercel-labs/agent-skills/tree/main/skills/deploy-to-vercel), [`vercel-cli-with-tokens`](https://github.com/vercel-labs/agent-skills/tree/main/skills/vercel-cli-with-tokens) | Vercel MCP |
