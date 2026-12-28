---
module: 1
title: Скилы: инструкции и знания для помощника
goal: Понять, что такое скилы, как их установить и вызвать в терминале и в чате, какие готовые скилы уже есть, и подобрать набор под свой запрос. Скилы ставим до ТЗ: они помогают уже на следующем модуле.
---

## Шаг 1. Что такое скил и чем он отличается от правила и MCP

Скил — папка с файлом `SKILL.md`: инструкция «как делать такую-то задачу». Агент видит только название и описание каждого скила, а полный текст читает, когда задача подходит.

![Правило, скил и MCP](/img/gen/fig-skillIdea.svg)

Как выглядит скил:

```text [.cursor/skills/kp-writer/SKILL.md]
---
name: kp-writer
description: Готовит коммерческое предложение по шаблону. Применяй, когда просят написать КП, предложение или оферту клиенту.
---

# Как писать КП

1. Узнай у пользователя: клиента, продукт, цену, срок.
2. Используй структуру: проблема клиента, решение, цена, сроки, следующий шаг.
3. Не обещай того, чего нет в данных.
4. Верни КП и список вопросов, которые остались без ответа.
```

Три важные части: **имя** (совпадает с названием папки), **описание** (когда применять) и **тело** (порядок действий).

Где скилы лежат:

| Папка | Область |
|---|---|
| `.cursor/skills/` или `.agents/skills/` в проекте | только этот проект |
| `~/.cursor/skills/` или `~/.agents/skills/` | все ваши проекты |

Точные пути зависят от версии Grok Build: откройте в программе раздел настроек со скилами и посмотрите.

**Промпт:**
```text
Объясни простыми словами, чем отличаются правило (AGENTS.md), скил (SKILL.md) и MCP-сервер. Для каждого приведи по одному примеру из моего проекта по @project.md: что бы я записала правилом, что скилом, что подключила через MCP. Ничего не создавай.
```

**Как проверить:** вы можете объяснить, что записать правилом, скилом и MCP на примере своего проекта.

## Шаг 2. Как безопасно установить скил

Скил из интернета — чужие инструкции, а иногда и чужие программы, которые запустятся на вашем компьютере. Поэтому порядок такой: **найти, прочитать, проверить, установить, записать**.

### Три способа установки

::: code-group
```text [Через агента (проще всего)]
Напишите агенту, откуда взять скил. Он сам прочитает его и предложит команду установки.
Вы подтверждаете кнопкой Run.
```
```bash [Через CLI skills]
# Нужен Node.js 22.20 или новее
npx skills find                                  # поиск по каталогу
npx skills add <владелец/репозиторий> --skill <имя-скила>
npx skills list                                  # что установлено
npx skills update                                # обновить
npx skills remove <имя-скила>                    # удалить
```
```text [Вручную]
1. Откройте страницу репозитория на GitHub.
2. Скачайте папку скила (Code → Download ZIP).
3. Положите папку в .cursor/skills/ вашего проекта.
```
:::

### Чек-лист перед установкой

1. Кто автор: компания, которой вы доверяете, или частное лицо?
2. Когда обновлялся? Когда последний раз?
3. Что внутри: только текст или есть скрипты?
4. Что делают скрипты, куда ходят в интернет, что читают на компьютере?
5. Просит ли ключи без понятной причины?
6. Есть ли лицензия?

**Промпт (проверка скила перед установкой):**
```text
Прочитай папку скила <путь или ссылка> целиком (SKILL.md и все скрипты). Объясни простыми словами: что он делает, какие команды запускает, обращается ли к интернету, читает ли файлы вне проекта, просит ли ключи. Отметь всё подозрительное и скажи, ставить ли. Ничего не запускай и не устанавливай.
```

**Как проверить:** вы прочитали описание хотя бы одного скила и можете назвать, что он делает и какие у него риски.

## Шаг 3. Как пользоваться скилом: в чате и в терминале

::: tip Папка со скилами зависит от программы
В Grok Build скилы лежат в `.cursor/skills/`, в Claude Code в `.claude/skills/`, в Codex в `.agents/skills/`. Если вы работаете в Claude Code или Codex (регистрация в [модуле 0, раздел 1.6](/steps/m0/s1)), ставьте скилы в папку своей программы: в этом курсе везде написано `.cursor/skills/`.
:::

Установленный скил сам ничего не делает: агент решает, применять ли его, по **описанию** (`description`). Есть три способа вызвать скил.

| Способ | Как | Когда удобен |
|---|---|---|
| Автоматически | Просто опишите задачу, агент сам найдёт подходящий скил по описанию | повседневная работа |
| По имени | В запросе напишите: «Используй скил `имя-скила`: …» | когда нужен именно этот скил |
| Через `/` в чате | Введите `/` в поле чата и выберите скил из списка (если ваша версия Grok Build показывает скилы в этом списке) | быстро, без набора имени |

Точное поведение зависит от версии Grok Build. Если `/` не показывает скилы, пользуйтесь вторым способом: он работает всегда.

### Что делается в терминале

В терминале мы **управляем набором скилов**, а в чате **пользуемся ими**. Терминал открывается в Grok Build (меню Terminal) или отдельным окном в папке проекта.

::: code-group
```bash [macOS / Linux]
cd ~/club_course/projects/radar     # зайти в папку проекта
npx skills list                    # что установлено
npx skills find postgres           # найти скил по слову
npx skills add supabase/agent-skills --skill supabase   # поставить
npx skills update                  # обновить все
npx skills remove supabase         # удалить
```
```powershell [Windows (PowerShell)]
cd $HOME\club_course\projects\radar
npx skills list
npx skills find postgres
npx skills add supabase/agent-skills --skill supabase
npx skills update
npx skills remove supabase
```
:::

Нужен Node.js 22.20 или новее (его мы поставили в модуле 0). Если команды `npx skills` не находят папку проекта, проверьте, что вы стоите в ней: `pwd` (macOS / Linux) или `pwd` в PowerShell.

### Как понять, что скил сработал

1. Попросите: «В начале ответа назови, какой скил ты применил».
2. Или спросите заранее: «Какие скилы тебе сейчас доступны? Перечисли названия и по одной строке, что каждый делает».
3. Сравните ответ с `npx skills list`: названия должны совпасть.

**Промпт:**
```text
Перечисли скилы, которые тебе сейчас доступны в этом проекте: название и одна строка «когда применять». Потом скажи, какие из них пригодятся для задачи «<ваша задача>», и объясни почему. Ничего не запускай и не устанавливай.
```

### Если скил не срабатывает

| Что проверить | Как исправить |
|---|---|
| Имя в `SKILL.md` совпадает с названием папки | исправьте имя, только строчные буквы, цифры и дефисы |
| Описание отвечает на вопрос «когда применять» | допишите: «Применяй, когда просят …» |
| Папка лежит в нужном месте | `.cursor/skills/` проекта или `~/.cursor/skills/` |
| Окно чата открыто давно | начните новый чат: список скилов читается в начале |
| Всё равно не видно | вызовите по имени (способ 2) и скажите агенту прочитать `SKILL.md` |

**Как проверить:** `npx skills list` показывает хотя бы один скил, а агент по запросу перечисляет те же названия.

## Шаг 4. Каталог готовых скилов: оглавление

Это справочник «что уже существует». Ничего ставить сейчас не нужно: читайте названия и возвращайтесь за нужным. Какие скилы полезны в каждом модуле, написано в начале соответствующего модуля. Перед установкой любого скила проходите чек-лист из шага 2.

::: warning Списки меняются
Скилы добавляют и удаляют. Названия ниже сверены с репозиториями на момент подготовки курса. Актуальный список смотрите на странице репозитория или командой `npx skills find <слово>`.
:::

### Документы, дизайн, тесты, MCP: [anthropics/skills](https://github.com/anthropics/skills)

[`pdf`](https://github.com/anthropics/skills/tree/main/skills/pdf) · [`docx`](https://github.com/anthropics/skills/tree/main/skills/docx) · [`xlsx`](https://github.com/anthropics/skills/tree/main/skills/xlsx) · [`pptx`](https://github.com/anthropics/skills/tree/main/skills/pptx) · [`doc-coauthoring`](https://github.com/anthropics/skills/tree/main/skills/doc-coauthoring) · [`internal-comms`](https://github.com/anthropics/skills/tree/main/skills/internal-comms) · [`brand-guidelines`](https://github.com/anthropics/skills/tree/main/skills/brand-guidelines) · [`theme-factory`](https://github.com/anthropics/skills/tree/main/skills/theme-factory) · [`canvas-design`](https://github.com/anthropics/skills/tree/main/skills/canvas-design) · [`algorithmic-art`](https://github.com/anthropics/skills/tree/main/skills/algorithmic-art) · [`slack-gif-creator`](https://github.com/anthropics/skills/tree/main/skills/slack-gif-creator) · [`frontend-design`](https://github.com/anthropics/skills/tree/main/skills/frontend-design) · [`web-artifacts-builder`](https://github.com/anthropics/skills/tree/main/skills/web-artifacts-builder) · [`webapp-testing`](https://github.com/anthropics/skills/tree/main/skills/webapp-testing) · [`mcp-builder`](https://github.com/anthropics/skills/tree/main/skills/mcp-builder) · [`skill-creator`](https://github.com/anthropics/skills/tree/main/skills/skill-creator) · [`claude-api`](https://github.com/anthropics/skills/tree/main/skills/claude-api) · [`academy-guide`](https://github.com/anthropics/skills/tree/main/skills/academy-guide) · [`discernment-nudge`](https://github.com/anthropics/skills/tree/main/skills/discernment-nudge)

### Как думать и ставить задачи: Карпати, Мэтт Поккок

* [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills): [`karpathy-guidelines`](https://github.com/multica-ai/andrej-karpathy-skills/tree/main/skills/karpathy-guidelines) (меньше лишнего, точечные правки, явные допущения, проверяемые критерии успеха)
* [mattpocock/skills](https://github.com/mattpocock/skills), «Продуктивность»: `grill-me` · `grilling` · `handoff` · `teach` · `to-questionnaire` · `wait-what` · `writing-for-agents`
* [mattpocock/skills](https://github.com/mattpocock/skills), «Инженерия»: `grill-with-docs` · `to-spec` · `to-tickets` · `domain-modeling` · `codebase-design` · `improve-codebase-architecture` · `research` · `prototype` · `tdd` · `diagnosing-bugs` · `code-review` · `triage` · `implement` · `implement-spec` · `pr` · `retro` · `wayfinder` · `wizard` · `ask-matt` · `setup-matt-pocock-skills`
* [mattpocock/skills](https://github.com/mattpocock/skills), «Прочее»: `git-guardrails-claude-code` · `setup-pre-commit` · `migrate-to-shoehorn` · `scaffold-exercises`

### Методика разработки: [obra/superpowers](https://github.com/obra/superpowers)

[`brainstorming`](https://github.com/obra/superpowers/tree/main/skills/brainstorming) · [`writing-plans`](https://github.com/obra/superpowers/tree/main/skills/writing-plans) · [`executing-plans`](https://github.com/obra/superpowers/tree/main/skills/executing-plans) · [`test-driven-development`](https://github.com/obra/superpowers/tree/main/skills/test-driven-development) · [`systematic-debugging`](https://github.com/obra/superpowers/tree/main/skills/systematic-debugging) · [`verification-before-completion`](https://github.com/obra/superpowers/tree/main/skills/verification-before-completion) · [`requesting-code-review`](https://github.com/obra/superpowers/tree/main/skills/requesting-code-review) · [`receiving-code-review`](https://github.com/obra/superpowers/tree/main/skills/receiving-code-review) · [`finishing-a-development-branch`](https://github.com/obra/superpowers/tree/main/skills/finishing-a-development-branch) · [`using-git-worktrees`](https://github.com/obra/superpowers/tree/main/skills/using-git-worktrees) · [`subagent-driven-development`](https://github.com/obra/superpowers/tree/main/skills/subagent-driven-development) · [`dispatching-parallel-agents`](https://github.com/obra/superpowers/tree/main/skills/dispatching-parallel-agents) · [`writing-skills`](https://github.com/obra/superpowers/tree/main/skills/writing-skills) · [`using-superpowers`](https://github.com/obra/superpowers/tree/main/skills/using-superpowers)

### База данных: [supabase/agent-skills](https://github.com/supabase/agent-skills)

[`supabase`](https://github.com/supabase/agent-skills/tree/main/skills/supabase) · [`supabase-postgres-best-practices`](https://github.com/supabase/agent-skills/tree/main/skills/supabase-postgres-best-practices)

### Сайт и деплой: [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills)

[`web-design-guidelines`](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) · [`react-best-practices`](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices) · [`composition-patterns`](https://github.com/vercel-labs/agent-skills/tree/main/skills/composition-patterns) · [`react-view-transitions`](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-view-transitions) · [`react-native-skills`](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-native-skills) · [`deploy-to-vercel`](https://github.com/vercel-labs/agent-skills/tree/main/skills/deploy-to-vercel) · [`vercel-cli-with-tokens`](https://github.com/vercel-labs/agent-skills/tree/main/skills/vercel-cli-with-tokens) · [`vercel-optimize`](https://github.com/vercel-labs/agent-skills/tree/main/skills/vercel-optimize) · [`writing-guidelines`](https://github.com/vercel-labs/agent-skills/tree/main/skills/writing-guidelines)

### Документация и сайты на Vite, Vue, VitePress: [antfu/skills](https://github.com/antfu/skills)

[`vitepress`](https://github.com/antfu/skills/tree/main/skills/vitepress) · [`vite`](https://github.com/antfu/skills/tree/main/skills/vite) · [`vitest`](https://github.com/antfu/skills/tree/main/skills/vitest) · [`vue`](https://github.com/antfu/skills/tree/main/skills/vue) · [`nuxt`](https://github.com/antfu/skills/tree/main/skills/nuxt) · [`nitro`](https://github.com/antfu/skills/tree/main/skills/nitro) · [`pinia`](https://github.com/antfu/skills/tree/main/skills/pinia) · [`pnpm`](https://github.com/antfu/skills/tree/main/skills/pnpm) · [`unocss`](https://github.com/antfu/skills/tree/main/skills/unocss) · [`antfu`](https://github.com/antfu/skills/tree/main/skills/antfu) · [`antfu-review`](https://github.com/antfu/skills/tree/main/skills/antfu-review) · [`antfu-simplify`](https://github.com/antfu/skills/tree/main/skills/antfu-simplify) · [`antfu-create-pr`](https://github.com/antfu/skills/tree/main/skills/antfu-create-pr) · [`antfu-issue-triage`](https://github.com/antfu/skills/tree/main/skills/antfu-issue-triage) · [`antfu-query`](https://github.com/antfu/skills/tree/main/skills/antfu-query) · [`antfu-upgrade-deps`](https://github.com/antfu/skills/tree/main/skills/antfu-upgrade-deps)

### Маркетинг, SEO и GEO: [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills)

[`seo-audit`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/seo-audit) · [`ai-seo`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/ai-seo) · [`schema`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/schema) · [`programmatic-seo`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/programmatic-seo) · [`site-architecture`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/site-architecture) · [`content-strategy`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/content-strategy) · [`copywriting`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/copywriting) · [`copy-editing`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/copy-editing) · [`competitors`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/competitors) · [`competitor-profiling`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/competitor-profiling) · [`customer-research`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/customer-research) · [`marketing-plan`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/marketing-plan) · [`launch`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/launch) · [`cold-email`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/cold-email) · [`emails`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/emails) · [`social`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/social) · [`public-relations`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/public-relations) · [`link-building`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/link-building) · [`analytics`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/analytics) · [`cro`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/cro) · [`pricing`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/pricing) · [`onboarding`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/onboarding) · [`sales-enablement`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/sales-enablement) · [`prospecting`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/prospecting) и другие (всего больше 50)

Отдельные наборы по SEO и GEO: [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo) ([`seo-audit`](https://github.com/AgriciDaniel/claude-seo/tree/main/skills/seo-audit), [`seo-technical`](https://github.com/AgriciDaniel/claude-seo/tree/main/skills/seo-technical), [`seo-schema`](https://github.com/AgriciDaniel/claude-seo/tree/main/skills/seo-schema), [`seo-sitemap`](https://github.com/AgriciDaniel/claude-seo/tree/main/skills/seo-sitemap), [`seo-geo`](https://github.com/AgriciDaniel/claude-seo/tree/main/skills/seo-geo), [`seo-content`](https://github.com/AgriciDaniel/claude-seo/tree/main/skills/seo-content), [`seo-plan`](https://github.com/AgriciDaniel/claude-seo/tree/main/skills/seo-plan) и другие) и [zubair-trabzada/geo-seo-claude](https://github.com/zubair-trabzada/geo-seo-claude) ([`geo-audit`](https://github.com/zubair-trabzada/geo-seo-claude/tree/main/skills/geo-audit), [`geo-citability`](https://github.com/zubair-trabzada/geo-seo-claude/tree/main/skills/geo-citability), [`geo-crawlers`](https://github.com/zubair-trabzada/geo-seo-claude/tree/main/skills/geo-crawlers), [`geo-llmstxt`](https://github.com/zubair-trabzada/geo-seo-claude/tree/main/skills/geo-llmstxt), [`geo-schema`](https://github.com/zubair-trabzada/geo-seo-claude/tree/main/skills/geo-schema), [`geo-technical`](https://github.com/zubair-trabzada/geo-seo-claude/tree/main/skills/geo-technical), [`geo-brand-mentions`](https://github.com/zubair-trabzada/geo-seo-claude/tree/main/skills/geo-brand-mentions) и другие). Это наборы сообщества: читайте внимательно, некоторые скилы обращаются к платным сервисам.

### Видео и анимация

* [remotion-dev/skills](https://github.com/remotion-dev/skills): [`remotion-best-practices`](https://github.com/remotion-dev/skills/tree/main/skills/remotion-best-practices) · [`remotion-create`](https://github.com/remotion-dev/skills/tree/main/skills/remotion-create) · [`remotion-render`](https://github.com/remotion-dev/skills/tree/main/skills/remotion-render) · [`remotion-captions`](https://github.com/remotion-dev/skills/tree/main/skills/remotion-captions) · [`remotion-studio`](https://github.com/remotion-dev/skills/tree/main/skills/remotion-studio) · [`remotion-docs`](https://github.com/remotion-dev/skills/tree/main/skills/remotion-docs) · [`remotion-elements`](https://github.com/remotion-dev/skills/tree/main/skills/remotion-elements) · [`remotion-markup`](https://github.com/remotion-dev/skills/tree/main/skills/remotion-markup) · [`remotion-maps`](https://github.com/remotion-dev/skills/tree/main/skills/remotion-maps) · [`remotion-multimedia`](https://github.com/remotion-dev/skills/tree/main/skills/remotion-multimedia) · [`remotion-interactivity`](https://github.com/remotion-dev/skills/tree/main/skills/remotion-interactivity) · [`remotion-saas`](https://github.com/remotion-dev/skills/tree/main/skills/remotion-saas) · [`remotion-upgrade`](https://github.com/remotion-dev/skills/tree/main/skills/remotion-upgrade) · [`remotion-license`](https://github.com/remotion-dev/skills/tree/main/skills/remotion-license)
* [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes): [`hyperframes`](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes) · [`hyperframes-cli`](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes-cli) · [`hyperframes-registry`](https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes-registry) · [`media-use`](https://github.com/heygen-com/hyperframes/tree/main/skills/media-use) · [`figma`](https://github.com/heygen-com/hyperframes/tree/main/skills/figma) · [`slideshow`](https://github.com/heygen-com/hyperframes/tree/main/skills/slideshow) · [`reverse-any-video`](https://github.com/heygen-com/hyperframes/tree/main/skills/reverse-any-video) · [`style-sampling`](https://github.com/heygen-com/hyperframes/tree/main/skills/style-sampling) · [`remotion-to-hyperframes`](https://github.com/heygen-com/hyperframes/tree/main/skills/remotion-to-hyperframes)

### Материалы клуба

`write-check`: пишет программы-проверки по правилам курса (лежит в репозитории клуба на GitHub, папка `templates/skills/write-check`).

### Где искать ещё

[skills.sh](https://www.skills.sh) (каталог сообщества), [agentskills/agentskills](https://github.com/agentskills/agentskills) (описание формата), команда `npx skills find <слово>`.

**Как проверить:** вы нашли в каталоге хотя бы три скила, которые могут пригодиться вашему запросу, и записали их названия в `skills-plan.md` (устанавливать будем в следующих шагах и в нужных модулях).

## Шаг 5. Установить первый скил: `write-check`

В репозитории клуба на GitHub лежит готовый скил `write-check`: он учит агента писать **программы-проверки по правилам курса** (только чтение, понятное `OK`, код выхода, тестовая база). Установим его в проект.

**Промпт:**
```text
Скачай файл https://raw.githubusercontent.com/anastasiakomarova781-sketch/club_course/main/templates/skills/write-check/SKILL.md и сохрани его в папку .cursor/skills/write-check/SKILL.md моего проекта. Покажи команду перед выполнением. Если такая папка уже есть, не перезаписывай и скажи мне. Затем прочитай скил и объясни в трёх предложениях, что он делает. Больше ничего не меняй.
```

::::: details Вручную
::: code-group
```bash [macOS / Linux]
mkdir -p .cursor/skills/write-check
curl -L -o .cursor/skills/write-check/SKILL.md https://raw.githubusercontent.com/anastasiakomarova781-sketch/club_course/main/templates/skills/write-check/SKILL.md
```
```powershell [Windows (PowerShell)]
mkdir .cursor\skills\write-check
Invoke-WebRequest https://raw.githubusercontent.com/anastasiakomarova781-sketch/club_course/main/templates/skills/write-check/SKILL.md -OutFile .cursor\skills\write-check\SKILL.md
```
:::
:::::

**Промпт (проверить, что скил работает):**
```text
Используя скил write-check, напиши программу checks/check_hello.py, которая печатает OK, если в корне проекта есть файл project.md, и выводит сообщение об ошибке с кодом 1, если его нет. Скажи в начале ответа, какой скил ты применил.
```

**Как проверить:** агент сказал, что применил скил `write-check`, а программа `check_hello.py` печатает `OK`.

## Шаг 6. Базовые готовые скилы для любого проекта

Эти скилы пригодятся почти всем. Ставьте по одному, каждый с проверкой из шага 2 (перед установкой).

| Скил | Откуда | Что делает | Приоритет |
|---|---|---|---|
| `pdf`, `docx`, `xlsx`, `pptx` | репозиторий anthropics/skills | читают и создают PDF, Word, Excel, PowerPoint | обязательно для Azat, Анны, Веры |
| [`skill-creator`](https://github.com/anthropics/skills/tree/main/skills/skill-creator) | [anthropics/skills](https://github.com/anthropics/skills) | помогает писать собственные скилы | желательно |
| [`webapp-testing`](https://github.com/anthropics/skills/tree/main/skills/webapp-testing) | [anthropics/skills](https://github.com/anthropics/skills) | проверка сайтов в браузере | желательно (модуль 9) |
| [`mcp-builder`](https://github.com/anthropics/skills/tree/main/skills/mcp-builder) | [anthropics/skills](https://github.com/anthropics/skills) | помогает делать свои MCP-серверы | желательно (модуль 5) |
| [`supabase`](https://github.com/supabase/agent-skills/tree/main/skills/supabase), [`supabase-postgres-best-practices`](https://github.com/supabase/agent-skills/tree/main/skills/supabase-postgres-best-practices) | [supabase/agent-skills](https://github.com/supabase/agent-skills) | правильные таблицы, миграции, безопасность | обязательно (модуль 4) |
| [`web-design-guidelines`](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | проверка интерфейса по рекомендациям | желательно (модуль 7) |

Список в репозитории может меняться: перед установкой откройте страницу репозитория и сверьте названия.

::: details Готовые команды (по желанию)
```bash [Документы]
npx skills add anthropics/skills --skill pdf
npx skills add anthropics/skills --skill docx
npx skills add anthropics/skills --skill xlsx
npx skills add anthropics/skills --skill pptx
```
```bash [База и Postgres]
npx skills add supabase/agent-skills --skill supabase
npx skills add supabase/agent-skills --skill supabase-postgres-best-practices
```
```bash [Интерфейс]
npx skills add vercel-labs/agent-skills --skill web-design-guidelines
```
:::

**Промпт (установить базовый набор):**
```text
Установи в проект скилы из списка: pdf, docx, xlsx, pptx (те, что нужны моему запросу), supabase, supabase-postgres-best-practices. Источник (папки скилов на GitHub): https://github.com/anthropics/skills/tree/main/skills/pdf, https://github.com/anthropics/skills/tree/main/skills/docx, https://github.com/anthropics/skills/tree/main/skills/xlsx, https://github.com/anthropics/skills/tree/main/skills/pptx, https://github.com/supabase/agent-skills/tree/main/skills/supabase, https://github.com/supabase/agent-skills/tree/main/skills/supabase-postgres-best-practices (конец списка ссылок). Для каждого по очереди: 1) прочитай папку скила целиком (SKILL.md и все скрипты) и объясни простыми словами, что он делает, какие команды запускает, обращается ли к интернету, читает ли файлы вне проекта, просит ли ключи; 2) отметь всё подозрительное и жди моего «да»; 3) после моего «да» установи в .cursor/skills/ и скажи, как проверить, что скил виден агенту; 4) запиши результат в skills-plan.md: скил, откуда, что делает, установлен или нет. Если скила нет в источнике, скажи и пропусти. Ничего не запускай без моего согласия.
```

**Как проверить:** установлены хотя бы скилы для документов и базы данных, каждый записан в `skills-plan.md` с пометкой, что вы прочитали его содержимое.

## Шаг 7. Запрос Андрея: скилы для CRM салона красоты

Помощнику нужно знать, как в вашем салоне пишут клиентам и по какому правилу считают «давно не приходил». Это ваше знание: лучше записать в свои скилы.

### Готовые скилы

| Скил | Откуда | Что делает | Приоритет |
|---|---|---|---|
| [xlsx](https://github.com/anthropics/skills/tree/main/skills/xlsx) | [anthropics/skills](https://github.com/anthropics/skills) | читать и собирать таблицы клиентов и записи | обязательно |
| [supabase-postgres-best-practices](https://github.com/supabase/agent-skills/tree/main/skills/supabase-postgres-best-practices) | [supabase/agent-skills](https://github.com/supabase/agent-skills) | правильные таблицы клиентов и визитов | желательно |
| [web-design-guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | проверка экрана «Кого вернуть» по рекомендациям | желательно |

### Свои скилы под ваш запрос

| Свой скил | Что в нём записано | Зачем | Образец: похожий готовый скил |
|---|---|---|---|
| `salon-messages` | тон и структура сообщений клиентам: напоминание, возврат, извинение, благодарность; что нельзя писать (давление, скидки без согласования) | сообщения звучат одинаково и вежливо | [`emails`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/emails) (coreyhaines31/marketingskills) |
| `return-clients-rules` | правила: через сколько дней клиент «засыпает» и «потерян», как зависит от услуги, кого не беспокоить | агент считает по вашей формуле | [`churn-prevention`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/churn-prevention) (coreyhaines31/marketingskills) |
| `salon-glossary` | как у вас называются услуги, мастера, статусы | без путаницы в названиях | — |

### Задача: установить и создать

1. Установите готовые скилы с приоритетом «обязательно».
2. Создайте свои скилы по таблице. Начните с одного и проверьте его на примере.
3. Запишите результат в `skills-plan.md`.

**Промпт (установить готовые):**
```text
Установи в проект скилы из списка: xlsx. Источник (папки скилов на GitHub): https://github.com/anthropics/skills/tree/main/skills/xlsx (конец списка ссылок). Для каждого по очереди: 1) прочитай папку скила целиком (SKILL.md и все скрипты) и объясни простыми словами, что он делает, какие команды запускает, обращается ли к интернету, читает ли файлы вне проекта, просит ли ключи; 2) отметь всё подозрительное и жди моего «да»; 3) после моего «да» установи в .cursor/skills/ и скажи, как проверить, что скил виден агенту; 4) запиши результат в skills-plan.md: скил, откуда, что делает, установлен или нет. Если скила нет в источнике, скажи и пропусти. Ничего не запускай без моего согласия.
```

**Промпт (создать скил «salon-messages»):**
```text
Создай скил в папке .cursor/skills/salon-messages/SKILL.md. Имя в файле: salon-messages (совпадает с папкой). Нужен, чтобы писать клиентам салона красоты сообщения для возврата и напоминаний. В description явно напиши, КОГДА его применять. В теле опиши: тон (тёплый, уважительный, на «вы»), структуру (приветствие, повод, предложение, следующий шаг), 3 примера хороших сообщений и 3 запрета (давление, ложный дефицит, скидки без согласования администратором). Не больше 60 строк, скрипты не добавляй, секретов и персональных данных в тексте быть не должно. Если мне не хватает ответов, сначала задай до 5 вопросов.
```

**Промпт (создать скил «return-clients-rules»):**
```text
Создай скил в папке .cursor/skills/return-clients-rules/SKILL.md. Имя в файле: return-clients-rules (совпадает с папкой). Нужен, чтобы определять, какого клиента салона пора вернуть. В description явно напиши, КОГДА его применять. В теле опиши: правила в виде таблицы: услуга, обычная периодичность визитов, через сколько дней клиент считается «засыпающим» и «потерянным», кого не беспокоить (отказ от рассылки, недавняя жалоба). Если у меня нет таких чисел, предложи типовые и пометь «проверить». Не больше 60 строк, скрипты не добавляй, секретов и персональных данных в тексте быть не должно. Если мне не хватает ответов, сначала задай до 5 вопросов.
```

**Промпт (проверить на примере):**
```text
Используя скилы salon-messages и return-clients-rules, возьми клиентку «Анна К.», последний визит 75 дней назад, услуга «маникюр». Скажи, в какой статус она попадает по правилам, и составь сообщение для возврата. Скажи в начале, какие скилы применил.
```

**Как проверить:** агент назвал применённые скилы, определил статус клиентки по вашим правилам и написал сообщение в вашем тоне.

## Шаг 8. Запрос Юрия: скилы для продаж и CRM

Продажи держатся на скорости и однотипности ответов. Скилы помогают агенту готовить ответы, разбирать застрявшие сделки и описывать объявления.

### Готовые скилы

| Скил | Откуда | Что делает | Приоритет |
|---|---|---|---|
| [xlsx](https://github.com/anthropics/skills/tree/main/skills/xlsx) | [anthropics/skills](https://github.com/anthropics/skills) | прайсы и склад в Excel | обязательно |
| [pdf](https://github.com/anthropics/skills/tree/main/skills/pdf) | [anthropics/skills](https://github.com/anthropics/skills) | читать накладные и счета | желательно |
| [web-design-guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | проверка панели продаж | желательно |
| [supabase-postgres-best-practices](https://github.com/supabase/agent-skills/tree/main/skills/supabase-postgres-best-practices) | [supabase/agent-skills](https://github.com/supabase/agent-skills) | таблицы заявок и сделок | желательно |

### Свои скилы под ваш запрос

| Свой скил | Что в нём записано | Зачем | Образец: похожий готовый скил |
|---|---|---|---|
| `sales-reply-draft` | как писать черновик ответа покупателю: структура, тон, вопросы-уточнения, что нельзя обещать, когда передать человеку | быстрые одинаково хорошие ответы | [`sales-enablement`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/sales-enablement) (coreyhaines31/marketingskills) |
| `deal-review` | как разбирать застрявшую сделку: причины, что сделать, кого спросить | агент предлагает следующий шаг по вашей методике | [`revops`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/revops) (coreyhaines31/marketingskills) |
| `ad-writer` | как составлять объявление: заголовок, описание, фото, ключевые слова, запреты площадки | объявления одного стиля | [`ad-creative`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/ad-creative) (coreyhaines31/marketingskills) |

### Задача: установить и создать

1. Установите готовые скилы с приоритетом «обязательно».
2. Создайте свои скилы по таблице. Начните с одного и проверьте его на примере.
3. Запишите результат в `skills-plan.md`.

**Промпт (установить готовые):**
```text
Установи в проект скилы из списка: xlsx. Источник (папки скилов на GitHub): https://github.com/anthropics/skills/tree/main/skills/xlsx (конец списка ссылок). Для каждого по очереди: 1) прочитай папку скила целиком (SKILL.md и все скрипты) и объясни простыми словами, что он делает, какие команды запускает, обращается ли к интернету, читает ли файлы вне проекта, просит ли ключи; 2) отметь всё подозрительное и жди моего «да»; 3) после моего «да» установи в .cursor/skills/ и скажи, как проверить, что скил виден агенту; 4) запиши результат в skills-plan.md: скил, откуда, что делает, установлен или нет. Если скила нет в источнике, скажи и пропусти. Ничего не запускай без моего согласия.
```

**Промпт (создать скил «sales-reply-draft»):**
```text
Создай скил в папке .cursor/skills/sales-reply-draft/SKILL.md. Имя в файле: sales-reply-draft (совпадает с папкой). Нужен, чтобы готовить черновик ответа покупателю на заявку или вопрос по объявлению. В description явно напиши, КОГДА его применять. В теле опиши: структуру (приветствие, ответ на вопрос, уточнение, следующий шаг), тон, 3 примера ответов, список «нельзя обещать» (сроки и цены без проверки), условия передачи человеку (жалоба, нестандартная цена, юридический вопрос). Отправлять сообщения скил не должен, только готовить черновик. Не больше 60 строк, скрипты не добавляй, секретов и персональных данных в тексте быть не должно. Если мне не хватает ответов, сначала задай до 5 вопросов.
```

**Промпт (создать скил «deal-review»):**
```text
Создай скил в папке .cursor/skills/deal-review/SKILL.md. Имя в файле: deal-review (совпадает с папкой). Нужен, чтобы разбирать сделки, которые застряли в воронке. В description явно напиши, КОГДА его применять. В теле опиши: шаги разбора: на каком этапе, сколько дней, что было последним, чего не хватает; шаблон рекомендации следующего шага; в каких случаях закрывать сделку как проигранную. Не больше 60 строк, скрипты не добавляй, секретов и персональных данных в тексте быть не должно. Если мне не хватает ответов, сначала задай до 5 вопросов.
```

**Промпт (проверить на примере):**
```text
Используя скилы sales-reply-draft и deal-review, возьми заявку «Сколько стоит доставка в <город>? Есть ли в наличии?» и сделку, которая 14 дней на этапе «расчёт». Составь черновик ответа и рекомендацию по сделке. Скажи в начале, какие скилы применил. Ничего не отправляй.
```

**Как проверить:** агент применил оба скила, ответ содержит уточняющий вопрос и следующий шаг, а в черновике нет обещаний без проверки.

## Шаг 9. Запрос Артёма: скилы для актуальных данных

Качество проекта Артёма определяется качеством источников и свежестью данных. Скилы фиксируют правила: как оценивать источник и когда запись считается устаревшей.

### Готовые скилы

| Скил | Откуда | Что делает | Приоритет |
|---|---|---|---|
| [pdf](https://github.com/anthropics/skills/tree/main/skills/pdf) | [anthropics/skills](https://github.com/anthropics/skills) | читать PDF-источники | желательно |
| [xlsx](https://github.com/anthropics/skills/tree/main/skills/xlsx) | [anthropics/skills](https://github.com/anthropics/skills) | читать и собирать таблицы | желательно |
| [supabase-postgres-best-practices](https://github.com/supabase/agent-skills/tree/main/skills/supabase-postgres-best-practices) | [supabase/agent-skills](https://github.com/supabase/agent-skills) | правильная схема и индексы | обязательно |
| [web-design-guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | мобильный экран и читаемость | желательно |
| [webapp-testing](https://github.com/anthropics/skills/tree/main/skills/webapp-testing) | [anthropics/skills](https://github.com/anthropics/skills) | проверять сайт в браузере и на телефоне | желательно |

### Свои скилы под ваш запрос

| Свой скил | Что в нём записано | Зачем | Образец: похожий готовый скил |
|---|---|---|---|
| `source-check` | чек-лист нового источника: правила сайта, формат, частота обновления, лицензия, надёжность 1–5 | каждый источник проверен одинаково | — |
| `data-freshness` | когда запись считается свежей, устаревшей и подлежащей удалению; как отмечать | единые правила свежести | — |
| `record-normalizer` | как приводить данные к единому виду: даты, числа, названия, единицы | меньше дублей и ошибок | — |

### Задача: установить и создать

1. Установите готовые скилы с приоритетом «обязательно».
2. Создайте свои скилы по таблице. Начните с одного и проверьте его на примере.
3. Запишите результат в `skills-plan.md`.

**Промпт (установить готовые):**
```text
Установи в проект скилы из списка: supabase-postgres-best-practices. Источник (папки скилов на GitHub): https://github.com/supabase/agent-skills/tree/main/skills/supabase-postgres-best-practices (конец списка ссылок). Для каждого по очереди: 1) прочитай папку скила целиком (SKILL.md и все скрипты) и объясни простыми словами, что он делает, какие команды запускает, обращается ли к интернету, читает ли файлы вне проекта, просит ли ключи; 2) отметь всё подозрительное и жди моего «да»; 3) после моего «да» установи в .cursor/skills/ и скажи, как проверить, что скил виден агенту; 4) запиши результат в skills-plan.md: скил, откуда, что делает, установлен или нет. Если скила нет в источнике, скажи и пропусти. Ничего не запускай без моего согласия.
```

**Промпт (создать скил «source-check»):**
```text
Создай скил в папке .cursor/skills/source-check/SKILL.md. Имя в файле: source-check (совпадает с папкой). Нужен, чтобы оценивать новый источник данных перед тем, как подключать его к агенту. В description явно напиши, КОГДА его применять. В теле опиши: чек-лист: адрес, формат (API, страница, файл), правила использования и robots, частота обновления, как найти дубли, какие поля можно получить, оценка надёжности 1–5; в конце вывод «подключать / подключать с оговорками / не подключать» и причина. Не больше 60 строк, скрипты не добавляй, секретов и персональных данных в тексте быть не должно. Если мне не хватает ответов, сначала задай до 5 вопросов.
```

**Промпт (создать скил «data-freshness»):**
```text
Создай скил в папке .cursor/skills/data-freshness/SKILL.md. Имя в файле: data-freshness (совпадает с папкой). Нужен, чтобы определять, какие записи в базе устарели. В description явно напиши, КОГДА его применять. В теле опиши: правила по категориям данных: сколько дней запись считается свежей, когда помечать «устарело», когда проверять повторно, как не терять историю. Если у меня нет чисел, предложи типовые и пометь «проверить». Не больше 60 строк, скрипты не добавляй, секретов и персональных данных в тексте быть не должно. Если мне не хватает ответов, сначала задай до 5 вопросов.
```

**Промпт (проверить на примере):**
```text
Используя скилы source-check и data-freshness, оцени источник <адрес вашего источника> и предложи правила свежести для данных по теме «<ваша тема>». Скажи в начале, какие скилы применил.
```

**Как проверить:** агент применил оба скила и вынес вердикт по источнику с причинами, а правила свежести записаны в таблицу.

## Шаг 10. Запрос Веры, часть 1 из 2: готовые скилы для контент-завода

Для контента скилов самый большой выбор: дизайн, документы, видео, презентации, анимации. Ставьте по задаче и по одному.

### Документы и презентации

| Скил | Откуда | Что делает | Приоритет |
|---|---|---|---|
| [`pptx`](https://github.com/anthropics/skills/tree/main/skills/pptx) | [anthropics/skills](https://github.com/anthropics/skills) | создавать и править презентации | обязательно |
| [`docx`](https://github.com/anthropics/skills/tree/main/skills/docx) | [anthropics/skills](https://github.com/anthropics/skills) | тексты, брифы, отчёты в Word | желательно |
| [`xlsx`](https://github.com/anthropics/skills/tree/main/skills/xlsx) | [anthropics/skills](https://github.com/anthropics/skills) | контент-календарь в Excel | желательно |
| [`pdf`](https://github.com/anthropics/skills/tree/main/skills/pdf) | [anthropics/skills](https://github.com/anthropics/skills) | читать PDF-источники, собирать PDF | желательно |

### Видео и анимации

| Скил | Откуда | Что делает | Приоритет |
|---|---|---|---|
| `hyperframes`, `hyperframes-cli`, `hyperframes-registry` | репозиторий heygen-com/hyperframes | собирать ролики из HTML: заставки, титры, графики, вертикальные видео; готовые блоки переходов и субтитров | обязательно |
| [`media-use`](https://github.com/heygen-com/hyperframes/tree/main/skills/media-use) | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | найти или создать музыку, звуки, картинки, озвучку, расшифровки для ролика | желательно |
| [`figma`](https://github.com/heygen-com/hyperframes/tree/main/skills/figma) | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | взять дизайн из Figma и превратить в анимацию ролика | желательно |
| [`slideshow`](https://github.com/heygen-com/hyperframes/tree/main/skills/slideshow) | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | живые презентации с заметками докладчика | желательно |
| [`style-sampling`](https://github.com/heygen-com/hyperframes/tree/main/skills/style-sampling) | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | сделать новый выпуск ролика в проверенном стиле | желательно |
| `remotion-best-practices` и другие `remotion-*` | репозиторий remotion-dev/skills | видео кодом на React: субтитры, шаблоны, рендер (для лицензий смотрите условия Remotion) | желательно |
| `motion` | команда `npx motion-ai` (проект Motion) | анимации интерфейса и сайта | позже |

### Дизайн и бренд

| Скил | Откуда | Что делает | Приоритет |
|---|---|---|---|
| `brand-guidelines`, `canvas-design`, `theme-factory` | anthropics/skills, проверьте наличие в репозитории | придерживаться фирменного стиля, делать постеры и оформление | желательно |
| [`frontend-design`](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | [anthropics/skills](https://github.com/anthropics/skills) | красивые веб-страницы и лендинги | позже |
| [`web-design-guidelines`](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | проверка сайта по рекомендациям | позже |

::: details Готовые команды (по желанию)
```bash [Видео: HyperFrames]
npx skills add heygen-com/hyperframes
```
```bash [Видео: Remotion]
npx skills add remotion-dev/skills
```
```bash [Документы]
npx skills add anthropics/skills --skill pptx
npx skills add anthropics/skills --skill docx
```
:::

::: warning Видео-скилы: проверьте перед использованием
Скилы видео запускают программы и могут отправлять сведения об использовании в сервис автора (в описании HyperFrames сказано, что агент сообщит об этом и позволит отказаться). Читайте `SKILL.md`, лицензии (у Remotion есть условия для коммерческого использования) и тарифы сервисов.
:::

**Промпт (установить обязательные):**
```text
Установи в проект скилы из списка: pptx, hyperframes, hyperframes-cli, hyperframes-registry. Источник (папки скилов на GitHub): https://github.com/anthropics/skills/tree/main/skills/pptx, https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes, https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes-cli, https://github.com/heygen-com/hyperframes/tree/main/skills/hyperframes-registry (конец списка ссылок). Для каждого по очереди: 1) прочитай папку скила целиком (SKILL.md и все скрипты) и объясни простыми словами, что он делает, какие команды запускает, обращается ли к интернету, читает ли файлы вне проекта, просит ли ключи; 2) отметь всё подозрительное и жди моего «да»; 3) после моего «да» установи в .cursor/skills/ и скажи, как проверить, что скил виден агенту; 4) запиши результат в skills-plan.md: скил, откуда, что делает, установлен или нет. Если скила нет в источнике, скажи и пропусти. Ничего не запускай без моего согласия.
```

**Промпт (установить желательные):**
```text
Установи в проект скилы из списка: docx, xlsx, media-use, figma, slideshow, style-sampling, remotion-best-practices. Источник (папки скилов на GitHub): https://github.com/anthropics/skills/tree/main/skills/docx, https://github.com/anthropics/skills/tree/main/skills/xlsx, https://github.com/heygen-com/hyperframes/tree/main/skills/media-use, https://github.com/heygen-com/hyperframes/tree/main/skills/figma, https://github.com/heygen-com/hyperframes/tree/main/skills/slideshow, https://github.com/heygen-com/hyperframes/tree/main/skills/style-sampling, https://github.com/remotion-dev/skills/tree/main/skills/remotion-best-practices (конец списка ссылок). Для каждого по очереди: 1) прочитай папку скила целиком (SKILL.md и все скрипты) и объясни простыми словами, что он делает, какие команды запускает, обращается ли к интернету, читает ли файлы вне проекта, просит ли ключи; 2) отметь всё подозрительное и жди моего «да»; 3) после моего «да» установи в .cursor/skills/ и скажи, как проверить, что скил виден агенту; 4) запиши результат в skills-plan.md: скил, откуда, что делает, установлен или нет. Если скила нет в источнике, скажи и пропусти. Ничего не запускай без моего согласия.
```

**Промпт (тест):**
```text
Используя установленные скилы, сделай для темы «<тема из моего списка>» заготовку: 1) один слайд презентации (скил pptx) с заголовком и тремя тезисами; 2) план вертикального ролика на 15 секунд: кадры, текст на экране, озвучка (скилы hyperframes и media-use). Файлы сохрани в папку assets/. Скажи в начале, какие скилы применил. Ничего не публикуй.
```

**Как проверить:** установлены скилы для документов и видео, получены тестовый слайд и план ролика, а все скилы записаны в `skills-plan.md`.

## Шаг 11. Запрос Веры, часть 2 из 2: свои скилы контент-завода

Готовые скилы умеют делать документы и ролики, но не знают **ваш бренд**. Для контент-завода свои скилы важнее всего: от них зависит, будут ли посты звучать как вы.

### Свои скилы, которые стоит создать

| Свой скил | Что в нём записано | Зачем | Образец: похожий готовый скил |
|---|---|---|---|
| `brand-voice` | тон, запреты, примеры «хорошо» и «плохо», порядок проверки | все тексты звучат как ваш бренд | [`copywriting`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/copywriting) (coreyhaines31/marketingskills) |
| `post-writer` | структура поста для каждого канала, правила заголовков | быстрые однотипные хорошие посты | [`social`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/social) (coreyhaines31/marketingskills) |
| `content-calendar-planner` | частота, рубрики, формат плана | календарь собирается по правилам | [`content-strategy`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/content-strategy) (coreyhaines31/marketingskills) |
| `geo-question-set` | как составлять вопросы для проверки упоминаний в нейросетях | единый набор вопросов для GEO | [`ai-seo`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/ai-seo) (coreyhaines31/marketingskills) |
| `video-brief` | структура брифа ролика | быстрые брифы для видео | [`video`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/video) (coreyhaines31/marketingskills) |

Порядок: сначала `brand-voice` (остальные на него опираются), потом `post-writer`, потом остальные.

**Промпт (создать скил «brand-voice»):**
```text
Создай скил в папке .cursor/skills/brand-voice/SKILL.md. Имя в файле: brand-voice (совпадает с папкой). Нужен, чтобы писать тексты в голосе моего бренда и проверять тексты на соответствие. В description явно напиши, КОГДА его применять. В теле опиши: тон (какой, какой нет), запрещённые слова и приёмы, обязательные элементы (подпись, призыв к действию), 3 примера «хорошо» и 3 примера «плохо», порядок проверки текста по пунктам. Если мне не хватает ответов, задай до 5 вопросов. Не больше 60 строк, скрипты не добавляй, секретов и персональных данных в тексте быть не должно. Если мне не хватает ответов, сначала задай до 5 вопросов.
```

**Промпт (создать скил «post-writer»):**
```text
Создай скил в папке .cursor/skills/post-writer/SKILL.md. Имя в файле: post-writer (совпадает с папкой). Нужен, чтобы писать посты для соцсетей по теме и каналу. В description явно напиши, КОГДА его применять. В теле опиши: структуру поста для каждого канала (Telegram, Instagram, YouTube-описание, блог): длина, заголовок, абзацы, призыв; как использовать правила из скила brand-voice; как предлагать 3 варианта заголовка; что нельзя: выдуманные факты, обещания результата. Не больше 60 строк, скрипты не добавляй, секретов и персональных данных в тексте быть не должно. Если мне не хватает ответов, сначала задай до 5 вопросов.
```

**Промпт (создать скил «content-calendar-planner»):**
```text
Создай скил в папке .cursor/skills/content-calendar-planner/SKILL.md. Имя в файле: content-calendar-planner (совпадает с папкой). Нужен, чтобы составлять контент-план на неделю или месяц. В description явно напиши, КОГДА его применять. В теле опиши: правила: частота по каналам, чередование рубрик (польза, продукт, кейс, развлечение), учёт праздников и дат, формат вывода в таблицу (дата, канал, рубрика, тема, статус); пустые слоты предлагай заполнить темами из базы идей. Не больше 60 строк, скрипты не добавляй, секретов и персональных данных в тексте быть не должно. Если мне не хватает ответов, сначала задай до 5 вопросов.
```

**Промпт (создать скил «geo-question-set»):**
```text
Создай скил в папке .cursor/skills/geo-question-set/SKILL.md. Имя в файле: geo-question-set (совпадает с папкой). Нужен, чтобы составлять вопросы, по которым проверяют упоминание бренда в нейросетях (GEO). В description явно напиши, КОГДА его применять. В теле опиши: как формулировать 20–50 вопросов от лица клиента (выбор, сравнение, «как решить проблему», «что лучше»), группы вопросов по этапам решения, как не называть бренд в вопросе, как записывать ожидаемые конкуренты, формат таблицы для базы. Не больше 60 строк, скрипты не добавляй, секретов и персональных данных в тексте быть не должно. Если мне не хватает ответов, сначала задай до 5 вопросов.
```

**Промпт (создать скил «video-brief»):**
```text
Создай скил в папке .cursor/skills/video-brief/SKILL.md. Имя в файле: video-brief (совпадает с папкой). Нужен, чтобы готовить бриф для короткого ролика. В description явно напиши, КОГДА его применять. В теле опиши: структуру брифа: цель, аудитория, главная мысль, кадры по секундам, текст на экране, озвучка, музыка, призыв, технические требования (формат 9:16, длительность); проверку, что ролик читается без звука. Не больше 60 строк, скрипты не добавляй, секретов и персональных данных в тексте быть не должно. Если мне не хватает ответов, сначала задай до 5 вопросов.
```

**Промпт (проверить связку скилов):**
```text
Используя скилы brand-voice, post-writer и content-calendar-planner, предложи контент-план на 7 дней для канала «<мой канал>» и напиши один готовый пост из плана в голосе бренда. Затем проверь этот пост по правилам brand-voice и покажи, какие пункты выполнены. Скажи в начале, какие скилы применил. Ничего не публикуй.
```

**Как проверить:** созданы не меньше трёх скилов, пост из плана проходит проверку `brand-voice`, а скилы записаны в `skills-plan.md`.

## Шаг 12. Запрос Azat: скилы для B2B-продаж, КП и счетов

КП, письма и квалификация лидов повторяются из раза в раз: это идеальные кандидаты для скилов.

### Готовые скилы

| Скил | Откуда | Что делает | Приоритет |
|---|---|---|---|
| [docx](https://github.com/anthropics/skills/tree/main/skills/docx) | [anthropics/skills](https://github.com/anthropics/skills) | оформлять КП в Word | обязательно |
| [xlsx](https://github.com/anthropics/skills/tree/main/skills/xlsx) | [anthropics/skills](https://github.com/anthropics/skills) | сметы, позиции КП, счета в Excel | обязательно |
| [pdf](https://github.com/anthropics/skills/tree/main/skills/pdf) | [anthropics/skills](https://github.com/anthropics/skills) | читать и собирать PDF, договоры и счета | обязательно |
| [pptx](https://github.com/anthropics/skills/tree/main/skills/pptx) | [anthropics/skills](https://github.com/anthropics/skills) | презентации для клиентов | желательно |
| [supabase-postgres-best-practices](https://github.com/supabase/agent-skills/tree/main/skills/supabase-postgres-best-practices) | [supabase/agent-skills](https://github.com/supabase/agent-skills) | таблицы лидов, КП и счетов | желательно |

### Свои скилы под ваш запрос

| Свой скил | Что в нём записано | Зачем | Образец: похожий готовый скил |
|---|---|---|---|
| `kp-writer` | структура КП: проблема клиента, решение, цена, сроки, следующий шаг; запреты | КП одного качества и стиля | [`sales-enablement`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/sales-enablement) (coreyhaines31/marketingskills) |
| `lead-qualifier` | критерии «подходит / не подходит» и оценка 1–5; что проверить на сайте компании | агент отбирает кандидатов по вашим правилам | [`prospecting`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/prospecting) (coreyhaines31/marketingskills) |
| `followup-sequence` | как и когда напоминать: первое касание, напоминание, прощальное письмо; тон | воронка не «зависает» | [`cold-email`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/cold-email) (coreyhaines31/marketingskills) |
| `invoice-checklist` | что проверить перед выставлением счёта: реквизиты, суммы, НДС по вашему режиму, сроки | меньше ошибок в счетах | — |

### Задача: установить и создать

1. Установите готовые скилы с приоритетом «обязательно».
2. Создайте свои скилы по таблице. Начните с одного и проверьте его на примере.
3. Запишите результат в `skills-plan.md`.

**Промпт (установить готовые):**
```text
Установи в проект скилы из списка: docx, xlsx, pdf. Источник (папки скилов на GitHub): https://github.com/anthropics/skills/tree/main/skills/docx, https://github.com/anthropics/skills/tree/main/skills/xlsx, https://github.com/anthropics/skills/tree/main/skills/pdf (конец списка ссылок). Для каждого по очереди: 1) прочитай папку скила целиком (SKILL.md и все скрипты) и объясни простыми словами, что он делает, какие команды запускает, обращается ли к интернету, читает ли файлы вне проекта, просит ли ключи; 2) отметь всё подозрительное и жди моего «да»; 3) после моего «да» установи в .cursor/skills/ и скажи, как проверить, что скил виден агенту; 4) запиши результат в skills-plan.md: скил, откуда, что делает, установлен или нет. Если скила нет в источнике, скажи и пропусти. Ничего не запускай без моего согласия.
```

**Промпт (создать скил «kp-writer»):**
```text
Создай скил в папке .cursor/skills/kp-writer/SKILL.md. Имя в файле: kp-writer (совпадает с папкой). Нужен, чтобы готовить коммерческое предложение по данным о клиенте и продукте. В description явно напиши, КОГДА его применять. В теле опиши: структуру КП (проблема клиента, решение, состав, цена, сроки, гарантии, следующий шаг), тон, запреты (выдуманные кейсы, обещания без данных), список вопросов, которые нужно задать, если данных не хватает. Готовое КП всегда помечай как ЧЕРНОВИК для проверки человеком. Не больше 60 строк, скрипты не добавляй, секретов и персональных данных в тексте быть не должно. Если мне не хватает ответов, сначала задай до 5 вопросов.
```

**Промпт (создать скил «lead-qualifier»):**
```text
Создай скил в папке .cursor/skills/lead-qualifier/SKILL.md. Имя в файле: lead-qualifier (совпадает с папкой). Нужен, чтобы оценивать компанию-кандидата как потенциального клиента. В description явно напиши, КОГДА его применять. В теле опиши: критерии (отрасль, размер, география, признаки потребности, бюджет), шкалу 1–5 с примерами, что искать на сайте компании, как отметить дубли по ИНН, сайту и названию, формат вывода таблицей. Если мне не хватает критериев, задай до 5 вопросов. Не больше 60 строк, скрипты не добавляй, секретов и персональных данных в тексте быть не должно. Если мне не хватает ответов, сначала задай до 5 вопросов.
```

**Промпт (создать скил «followup-sequence»):**
```text
Создай скил в папке .cursor/skills/followup-sequence/SKILL.md. Имя в файле: followup-sequence (совпадает с папкой). Нужен, чтобы составлять серию напоминаний лиду. В description явно напиши, КОГДА его применять. В теле опиши: шаги серии (через сколько дней, какой повод), тон, как не быть навязчивым, когда остановиться, примеры коротких писем. Отправку скил не выполняет, только готовит тексты. Не больше 60 строк, скрипты не добавляй, секретов и персональных данных в тексте быть не должно. Если мне не хватает ответов, сначала задай до 5 вопросов.
```

**Промпт (проверить на примере):**
```text
Используя скилы lead-qualifier и kp-writer, оцени компанию «<название и сайт>» как кандидата по моим критериям, а если оценка 4 или выше, подготовь черновик КП для услуги «<моя услуга>». Скажи в начале, какие скилы применил. Ничего не отправляй.
```

**Как проверить:** агент оценил компанию по вашим критериям и подготовил черновик КП с пометкой «ЧЕРНОВИК» и списком вопросов, которых не хватает.

## Шаг 13. Запрос Анны: скилы для объёмов работ и документации

В документации ошибки дороги. Скилы фиксируют, **как именно** читать документы, считать объёмы и подтверждать источник каждого числа.

### Готовые скилы

| Скил | Откуда | Что делает | Приоритет |
|---|---|---|---|
| [pdf](https://github.com/anthropics/skills/tree/main/skills/pdf) | [anthropics/skills](https://github.com/anthropics/skills) | читать проектную документацию в PDF и собирать PDF | обязательно |
| [xlsx](https://github.com/anthropics/skills/tree/main/skills/xlsx) | [anthropics/skills](https://github.com/anthropics/skills) | читать и собирать ведомости объёмов в Excel | обязательно |
| [docx](https://github.com/anthropics/skills/tree/main/skills/docx) | [anthropics/skills](https://github.com/anthropics/skills) | акты и сопроводительные документы в Word | обязательно |
| [supabase-postgres-best-practices](https://github.com/supabase/agent-skills/tree/main/skills/supabase-postgres-best-practices) | [supabase/agent-skills](https://github.com/supabase/agent-skills) | таблицы разделов, листов и объёмов | желательно |
| [web-design-guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | экран «Ведомость объёмов» | желательно |

### Свои скилы под ваш запрос

| Свой скил | Что в нём записано | Зачем | Образец: похожий готовый скил |
|---|---|---|---|
| `volume-extraction` | правила извлечения объёмов: где искать (таблицы, спецификации, пояснительные записки), как записывать единицы, как указывать источник (лист, страница, пункт), когда считать самому и как помечать расчёт | каждое число с источником | — |
| `exec-docs-checklist` | чек-лист исполнительной документации по вашему виду работ: какие акты, схемы и сертификаты нужны | ничего не забыто | — |
| `discrepancy-report` | как формулировать расхождения: что в документе, что в расчёте, разница, что проверить человеку | понятные замечания | — |

### Задача: установить и создать

1. Установите готовые скилы с приоритетом «обязательно».
2. Создайте свои скилы по таблице. Начните с одного и проверьте его на примере.
3. Запишите результат в `skills-plan.md`.

**Промпт (установить готовые):**
```text
Установи в проект скилы из списка: pdf, xlsx, docx. Источник (папки скилов на GitHub): https://github.com/anthropics/skills/tree/main/skills/pdf, https://github.com/anthropics/skills/tree/main/skills/xlsx, https://github.com/anthropics/skills/tree/main/skills/docx (конец списка ссылок). Для каждого по очереди: 1) прочитай папку скила целиком (SKILL.md и все скрипты) и объясни простыми словами, что он делает, какие команды запускает, обращается ли к интернету, читает ли файлы вне проекта, просит ли ключи; 2) отметь всё подозрительное и жди моего «да»; 3) после моего «да» установи в .cursor/skills/ и скажи, как проверить, что скил виден агенту; 4) запиши результат в skills-plan.md: скил, откуда, что делает, установлен или нет. Если скила нет в источнике, скажи и пропусти. Ничего не запускай без моего согласия.
```

**Промпт (создать скил «volume-extraction»):**
```text
Создай скил в папке .cursor/skills/volume-extraction/SKILL.md. Имя в файле: volume-extraction (совпадает с папкой). Нужен, чтобы вытаскивать объёмы работ из проектной документации и подтверждать источник каждого числа. В description явно напиши, КОГДА его применять. В теле опиши: порядок: найти таблицы и спецификации, выписать позицию, единицу измерения и количество, указать источник (файл, лист, страница, пункт), пометить, прочитано число из таблицы или посчитано, оценить уверенность 0–1, отметить, что требует проверки человеком. Нельзя придумывать числа, при сомнении писать «не найдено». Не больше 60 строк, скрипты не добавляй, секретов и персональных данных в тексте быть не должно. Если мне не хватает ответов, сначала задай до 5 вопросов.
```

**Промпт (создать скил «exec-docs-checklist»):**
```text
Создай скил в папке .cursor/skills/exec-docs-checklist/SKILL.md. Имя в файле: exec-docs-checklist (совпадает с папкой). Нужен, чтобы проверять комплектность исполнительной документации. В description явно напиши, КОГДА его применять. В теле опиши: чек-лист для моего вида работ: перечень актов, исполнительных схем, документов качества, обязательные поля каждого; как отмечать «есть / нет / нужно уточнить». Если мне не хватает ответов про вид работ и нормативы, сначала задай вопросы, и помни, что окончательно проверяет специалист. Не больше 60 строк, скрипты не добавляй, секретов и персональных данных в тексте быть не должно. Если мне не хватает ответов, сначала задай до 5 вопросов.
```

**Промпт (создать скил «discrepancy-report»):**
```text
Создай скил в папке .cursor/skills/discrepancy-report/SKILL.md. Имя в файле: discrepancy-report (совпадает с папкой). Нужен, чтобы описывать расхождения между документом и расчётом. В description явно напиши, КОГДА его применять. В теле опиши: формат записи: позиция, значение в документе (со ссылкой на лист), значение в расчёте, разница, вероятная причина, что проверить человеку. Не больше 60 строк, скрипты не добавляй, секретов и персональных данных в тексте быть не должно. Если мне не хватает ответов, сначала задай до 5 вопросов.
```

**Промпт (проверить на примере):**
```text
Используя скилы volume-extraction и discrepancy-report, прочитай @data/docs/<файл> и найди 5 позиций объёмов. Для каждой укажи единицу, количество, источник (файл, лист, страница), как получено и уверенность. Если число нашлось в двух местах и они не совпали, оформи расхождение. Скажи в начале, какие скилы применил.
```

**Как проверить:** для каждой позиции указан источник и уверенность, а расхождения оформлены по формату скила.

## Шаг 14. Запрос Дмитрия, часть 1 из 2: скилы для SEO и GEO сайта

Сайт электрощитового оборудования надо усилить в поиске и в ответах нейросетей, а прототип от подрядчиков принять по проверкам. Какие шаги и проверки, вы разберёте в [модуле 13](/steps/m13/); скилы дают помощнику методику.

### Готовые скилы

| Скил | Откуда | Что делает | Приоритет |
|---|---|---|---|
| [seo-audit](https://github.com/coreyhaines31/marketingskills/tree/main/skills/seo-audit) | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | аудит технического SEO: индексация, заголовки, canonical | обязательно |
| [ai-seo](https://github.com/coreyhaines31/marketingskills/tree/main/skills/ai-seo) | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | как попасть в ответы нейросетей, формат страниц, `llms.txt` | обязательно |
| [schema](https://github.com/coreyhaines31/marketingskills/tree/main/skills/schema) | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | разметка JSON-LD для товаров и организации | обязательно |
| [site-architecture](https://github.com/coreyhaines31/marketingskills/tree/main/skills/site-architecture) | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | структура каталога, адреса, внутренние ссылки | желательно |
| [geo-crawlers](https://github.com/zubair-trabzada/geo-seo-claude/tree/main/skills/geo-crawlers) | [zubair-trabzada/geo-seo-claude](https://github.com/zubair-trabzada/geo-seo-claude) | какие роботы нейросетей пускает `robots.txt` (сообщество, читайте код) | желательно |
| [geo-citability](https://github.com/zubair-trabzada/geo-seo-claude/tree/main/skills/geo-citability) | [zubair-trabzada/geo-seo-claude](https://github.com/zubair-trabzada/geo-seo-claude) | насколько страницу легко процитировать (сообщество, читайте код) | желательно |
| [seo-drift](https://github.com/AgriciDaniel/claude-seo/tree/main/skills/seo-drift) | [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo) | снять «слепок» SEO-элементов сайта и сравнить до и после переезда | обязательно |

### Свои скилы под ваш запрос

| Свой скил | Что в нём записано | Зачем | Образец: похожий готовый скил |
|---|---|---|---|
| `site-handoff-acceptance` | чек-лист приёмки прототипа от подрядчика: адреса и редиректы, `title` и заголовки, разметка, скорость, мобильная версия, `robots.txt`, карта сайта | приёмка по проверкам, а не на глаз | [`seo-audit`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/seo-audit) (coreyhaines31/marketingskills) |
| `seo-snapshot-compare` | как сравнивать «слепок» старого и нового сайта: что считать потерей, что ухудшением, формат таблицы различий | видно, что потеряли при переезде | [`seo-drift`](https://github.com/AgriciDaniel/claude-seo/tree/main/skills/seo-drift) (AgriciDaniel/claude-seo) |
| `electrical-product-page` | как писать страницу щита или оборудования: название, назначение, характеристики таблицей, ответ в первых строках, вопросы покупателей, запреты (выдуманные сертификаты, параметры) | страницы одного качества, удобные и людям, и нейросетям | [`copywriting`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/copywriting) (coreyhaines31/marketingskills) |

### Задача: установить и создать

1. Установите готовые скилы с приоритетом «обязательно».
2. Создайте свои скилы по таблице. Начните с одного и проверьте его на примере.
3. Запишите результат в `skills-plan.md`.

**Промпт (установить готовые):**
```text
Установи в проект скилы из списка: seo-audit, ai-seo, schema, seo-drift. Источник (папки скилов на GitHub): https://github.com/coreyhaines31/marketingskills/tree/main/skills/seo-audit, https://github.com/coreyhaines31/marketingskills/tree/main/skills/ai-seo, https://github.com/coreyhaines31/marketingskills/tree/main/skills/schema, https://github.com/AgriciDaniel/claude-seo/tree/main/skills/seo-drift (конец списка ссылок). Для каждого по очереди: 1) прочитай папку скила целиком (SKILL.md и все скрипты) и объясни простыми словами, что он делает, какие команды запускает, обращается ли к интернету, читает ли файлы вне проекта, просит ли ключи; 2) отметь всё подозрительное и жди моего «да»; 3) после моего «да» установи в .cursor/skills/ и скажи, как проверить, что скил виден агенту; 4) запиши результат в skills-plan.md: скил, откуда, что делает, установлен или нет. Если скила нет в источнике, скажи и пропусти. Ничего не запускай без моего согласия.
```

**Промпт (создать скил «site-handoff-acceptance»):**
```text
Создай скил в папке .cursor/skills/site-handoff-acceptance/SKILL.md. Имя в файле: site-handoff-acceptance (совпадает с папкой). Нужен, чтобы принимать прототип сайта от подрядчика по чек-листу. В description явно напиши, КОГДА его применять. В теле опиши: чек-лист по пунктам (адреса и редиректы, `title`, `description`, `h1`, разметка, `robots.txt`, `sitemap.xml`, скорость, мобильная версия), для каждого «принято / не принято / нужно уточнить» и ссылку на доказательство; запрет принимать «на глаз». Не больше 60 строк, скрипты не добавляй, секретов и персональных данных в тексте быть не должно. Если мне не хватает ответов, сначала задай до 5 вопросов.
```

**Промпт (создать скил «electrical-product-page»):**
```text
Создай скил в папке .cursor/skills/electrical-product-page/SKILL.md. Имя в файле: electrical-product-page (совпадает с папкой). Нужен, чтобы писать страницы щитов и электрооборудования. В description явно напиши, КОГДА его применять. В теле опиши: структуру: название и назначение, ответ в первых двух строках, характеристики таблицей, комплектность, нормативы (только те, что я даю), вопросы и ответы, запреты (выдуманные сертификаты и параметры); все параметры только из моих данных. Не больше 60 строк, скрипты не добавляй, секретов и персональных данных в тексте быть не должно. Если мне не хватает ответов, сначала задай до 5 вопросов.
```

**Промпт (проверить на примере):**
```text
Используя скилы site-handoff-acceptance и seo-audit, проверь страницу <адрес прототипа> и сравни с <адрес текущего сайта>. Скажи в начале, какие скилы применил. Покажи таблицу «принято / не принято / нужно уточнить» с доказательствами. Сайты не меняй.
```

**Как проверить:** помощник выдал таблицу приёмки с доказательствами по каждому пункту.

## Шаг 15. Запрос Дмитрия, часть 2 из 2: скилы для расчёта проектов и КП

Бот читает спецификации, сопоставляет позиции с прайсом и готовит КП. Скилы фиксируют правила: что считать совпадением, когда звать человека, как оформлять КП. Подключение данных см. в [шаге 19 модуля 2](/steps/m2/s19).

### Готовые скилы

| Скил | Откуда | Что делает | Приоритет |
|---|---|---|---|
| [pdf](https://github.com/anthropics/skills/tree/main/skills/pdf) | [anthropics/skills](https://github.com/anthropics/skills) | читать спецификации и собирать PDF | обязательно |
| [xlsx](https://github.com/anthropics/skills/tree/main/skills/xlsx) | [anthropics/skills](https://github.com/anthropics/skills) | читать прайсы, собирать расчёт | обязательно |
| [docx](https://github.com/anthropics/skills/tree/main/skills/docx) | [anthropics/skills](https://github.com/anthropics/skills) | коммерческое предложение в Word | обязательно |
| [supabase-postgres-best-practices](https://github.com/supabase/agent-skills/tree/main/skills/supabase-postgres-best-practices) | [supabase/agent-skills](https://github.com/supabase/agent-skills) | таблицы позиций, прайсов и КП | желательно |

### Свои скилы под ваш запрос

| Свой скил | Что в нём записано | Зачем | Образец: похожий готовый скил |
|---|---|---|---|
| `spec-to-price-match` | как сопоставлять позицию спецификации с прайсом: точное совпадение, аналог, нет в прайсе; что сверять (артикул, номинал, исполнение); как выставлять уверенность; когда звать человека | меньше ошибок при подборе | — |
| `kp-electrical` | структура КП на оборудование: позиции, цены, сроки, условия, оговорки; пометка «ЧЕРНОВИК» | КП одного вида | [`sales-enablement`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/sales-enablement) (coreyhaines31/marketingskills) |
| `price-source-rules` | откуда брать цены (какой файл 1С, дата выгрузки), как указывать источник и как реагировать на устаревший прайс | цены не «из воздуха» | — |

### Задача: установить и создать

1. Установите готовые скилы с приоритетом «обязательно».
2. Создайте свои скилы по таблице. Начните с одного и проверьте его на примере.
3. Запишите результат в `skills-plan.md`.

**Промпт (установить готовые):**
```text
Установи в проект скилы из списка: pdf, xlsx, docx. Источник (папки скилов на GitHub): https://github.com/anthropics/skills/tree/main/skills/pdf, https://github.com/anthropics/skills/tree/main/skills/xlsx, https://github.com/anthropics/skills/tree/main/skills/docx (конец списка ссылок). Для каждого по очереди: 1) прочитай папку скила целиком (SKILL.md и все скрипты) и объясни простыми словами, что он делает, какие команды запускает, обращается ли к интернету, читает ли файлы вне проекта, просит ли ключи; 2) отметь всё подозрительное и жди моего «да»; 3) после моего «да» установи в .cursor/skills/ и скажи, как проверить, что скил виден агенту; 4) запиши результат в skills-plan.md: скил, откуда, что делает, установлен или нет. Если скила нет в источнике, скажи и пропусти. Ничего не запускай без моего согласия.
```

**Промпт (создать скил «spec-to-price-match»):**
```text
Создай скил в папке .cursor/skills/spec-to-price-match/SKILL.md. Имя в файле: spec-to-price-match (совпадает с папкой). Нужен, чтобы сопоставлять позиции спецификации с прайсом. В description явно напиши, КОГДА его применять. В теле опиши: порядок: выписать позицию (наименование, артикул, номинал, количество); найти в прайсе точное совпадение; если нет, предложить аналог и отметить его как аналог; если нет совсем, записать «нет в прайсе»; для каждой строки указать источник (файл, строка) и уверенность 0–1; всё с уверенностью ниже 0,8 отдать человеку. Нельзя придумывать цены и артикулы. Не больше 60 строк, скрипты не добавляй, секретов и персональных данных в тексте быть не должно. Если мне не хватает ответов, сначала задай до 5 вопросов.
```

**Промпт (проверить на примере):**
```text
Используя скилы spec-to-price-match и kp-electrical, возьми @data/specs/<файл> и прайс @data/prices/<файл>. Сопоставь 10 позиций, покажи таблицу (позиция, найдено в прайсе, цена, источник, уверенность). Подготовь черновик КП только по позициям с уверенностью не ниже 0,8, остальные перечисли отдельно. Скажи в начале, какие скилы применил. Ничего не отправляй.
```

**Как проверить:** у каждой цены указан файл и строка, а позиции с низкой уверенностью вынесены отдельно.

## Шаг 16. Запрос Алексея: скилы для ИИ-отдела продаж строителей

Начните с одного сценария: заявка не теряется и получает ответ вовремя. Скилы записывают ваши правила для отдела продаж. Подключение CRM и почты см. в [шаге 20 модуля 2](/steps/m2/s20).

### Готовые скилы

| Скил | Откуда | Что делает | Приоритет |
|---|---|---|---|
| [xlsx](https://github.com/anthropics/skills/tree/main/skills/xlsx) | [anthropics/skills](https://github.com/anthropics/skills) | сметы и таблицы заявок | обязательно |
| [docx](https://github.com/anthropics/skills/tree/main/skills/docx) | [anthropics/skills](https://github.com/anthropics/skills) | коммерческие предложения и договоры | желательно |
| [pdf](https://github.com/anthropics/skills/tree/main/skills/pdf) | [anthropics/skills](https://github.com/anthropics/skills) | читать сметы и КП | желательно |
| [supabase-postgres-best-practices](https://github.com/supabase/agent-skills/tree/main/skills/supabase-postgres-best-practices) | [supabase/agent-skills](https://github.com/supabase/agent-skills) | таблицы заявок и сделок | желательно |
| [web-design-guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | панель руководителя | желательно |

### Свои скилы под ваш запрос

| Свой скил | Что в нём записано | Зачем | Образец: похожий готовый скил |
|---|---|---|---|
| `lead-response-rules` | как быстро отвечать на заявку: сроки (например, час в рабочее время), что спросить первым, какой текст, когда звать человека | заявки не теряются | [`revops`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/revops) (coreyhaines31/marketingskills) |
| `pain-triage` | как собирать боли руководителей и выбирать первую: список, оценка частоты и потерь, критерии «берём в работу» | делаем сначала главное | [`customer-research`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/customer-research) (coreyhaines31/marketingskills) |
| `construction-quote-draft` | как готовить ответ на смету или запрос строителя: что уточнить (объект, сроки, объём), что нельзя обещать | ответы одного качества | [`sales-enablement`](https://github.com/coreyhaines31/marketingskills/tree/main/skills/sales-enablement) (coreyhaines31/marketingskills) |

### Задача: установить и создать

1. Установите готовые скилы с приоритетом «обязательно».
2. Создайте свои скилы по таблице. Начните с одного и проверьте его на примере.
3. Запишите результат в `skills-plan.md`.

**Промпт (установить готовые):**
```text
Установи в проект скилы из списка: xlsx, docx, pdf. Источник (папки скилов на GitHub): https://github.com/anthropics/skills/tree/main/skills/xlsx, https://github.com/anthropics/skills/tree/main/skills/docx, https://github.com/anthropics/skills/tree/main/skills/pdf (конец списка ссылок). Для каждого по очереди: 1) прочитай папку скила целиком (SKILL.md и все скрипты) и объясни простыми словами, что он делает, какие команды запускает, обращается ли к интернету, читает ли файлы вне проекта, просит ли ключи; 2) отметь всё подозрительное и жди моего «да»; 3) после моего «да» установи в .cursor/skills/ и скажи, как проверить, что скил виден агенту; 4) запиши результат в skills-plan.md: скил, откуда, что делает, установлен или нет. Если скила нет в источнике, скажи и пропусти. Ничего не запускай без моего согласия.
```

**Промпт (создать скил «lead-response-rules»):**
```text
Создай скил в папке .cursor/skills/lead-response-rules/SKILL.md. Имя в файле: lead-response-rules (совпадает с папкой). Нужен, чтобы отвечать на входящие заявки по моим правилам. В description явно напиши, КОГДА его применять. В теле опиши: сроки ответа по времени суток, что спросить первым (объект, сроки, бюджет), короткий шаблон первого ответа, когда передать человеку, как отметить заявку без ответа более часа. Отправку скил не выполняет, только готовит текст. Не больше 60 строк, скрипты не добавляй, секретов и персональных данных в тексте быть не должно. Если мне не хватает ответов, сначала задай до 5 вопросов.
```

**Промпт (проверить на примере):**
```text
Используя скилы lead-response-rules и pain-triage, разбери 5 последних заявок из @data/leads.csv: какие без ответа дольше часа, подготовь ЧЕРНОВИК первого ответа на одну из них и составь список из трёх болей руководителя с рекомендацией, какую взять в работу первой. Скажи в начале, какие скилы применил. Ничего не отправляй.
```

**Как проверить:** помощник выделил заявки без ответа, подготовил один черновик и предложил первую боль для проекта.

## Шаг 17. План скилов и программы-проверки

**Промпт (собрать skills-plan.md):**
```text
Контекст: @project.md, @tz.md и всё, что мы обсудили про скилы. Приведи skills-plan.md к одной таблице: скил, готовый или свой, откуда (репозиторий или «свой»), что делает, есть ли в нём скрипты, прочитан ли мной (да/нет), в каком модуле нужен (3, 4, 5, 6, 8). Ниже добавь разделы «Что отключено и почему» и «Открытые вопросы». Ничего не придумывай. Секретов в файле быть не должно.
```

Ориентир: **5–10 скилов** на проект. Если больше, у агента путаются описания.

**Промпт (проверка скилов):**
```text
Напиши checks/check_skills.py. Он проходит по папкам .cursor/skills/*/ и проверяет: есть файл SKILL.md; в начале файла есть поля name и description; name совпадает с названием папки; description не короче 40 символов и объясняет, когда применять скил; в тексте нет похожих на секреты значений (длинные строки из букв и цифр после слов key, token, password); файл не длиннее 120 строк (для скилов, написанных мной). Для скилов со скриптами выводит предупреждение «есть скрипты: прочитайте их». Выводит OK или список проблем, при проблемах код выхода 1. Файлы не меняй. Затем запусти проверку.
```

**Промпт (проверка плана):**
```text
Напиши checks/check_skills_plan.py. Он читает skills-plan.md и проверяет: есть таблица; у каждого скила заполнены источник, «есть ли скрипты» и «прочитан ли»; скилы из .cursor/skills есть в плане и наоборот; скилов не больше 12; нет угловых скобок-заглушек. Выводит OK или список проблем, при проблемах код выхода 1. Файлы не меняй. Затем запусти проверку.
```

**Как проверить:** оба скрипта печатают `OK`. Модуль закрыт, когда в проекте есть `write-check`, хотя бы один готовый скил для вашей задачи и хотя бы один свой скил, а `skills-plan.md` заполнен. Дальше [модуль 2: MCP](/steps/m2/).
